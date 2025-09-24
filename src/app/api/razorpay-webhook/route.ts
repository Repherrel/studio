
import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { db } from '@/lib/firebase';
import { doc, updateDoc } from 'firebase/firestore';

// This is a new file to handle Razorpay webhooks.

export async function POST(req: NextRequest) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

  if (!secret) {
    console.error('RAZORPAY_WEBHOOK_SECRET is not set');
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }

  try {
    const text = await req.text();
    const signature = req.headers.get('x-razorpay-signature');

    if (!signature) {
       return NextResponse.json({ error: 'No signature found' }, { status: 400 });
    }

    // 1. Verify the signature
    const hmac = crypto.createHmac('sha256', secret);
    hmac.update(text);
    const generated_signature = hmac.digest('hex');

    if (generated_signature !== signature) {
      console.warn('Invalid Razorpay webhook signature');
      return NextResponse.json({ error: 'Invalid signature' }, { status: 403 });
    }

    const event = JSON.parse(text);

    // 2. Handle the 'subscription.charged' event
    if (event.event === 'subscription.charged') {
      const subscription = event.payload.subscription.entity;
      const userId = subscription.notes?.firebase_user_id;

      if (!userId) {
        console.error('No firebase_user_id found in subscription notes');
        // Acknowledge receipt, but log error
        return NextResponse.json({ status: 'ok, but no user id' });
      }

      // 3. Update the user's subscription status in Firestore
      const userDocRef = doc(db, 'users', userId);
      await updateDoc(userDocRef, {
        isSubscribed: true,
      });

      const profileDocRef = doc(db, 'profiles', userId);
        await updateDoc(profileDocRef, {
        'visibility.isSubscribed': true
      });

      console.log(`Successfully updated subscription status for user: ${userId}`);
    }

    return NextResponse.json({ status: 'ok' });
  } catch (error) {
    console.error('Error processing Razorpay webhook:', error);
    if (error instanceof Error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ error: 'An unknown error occurred' }, { status: 500 });
  }
}
