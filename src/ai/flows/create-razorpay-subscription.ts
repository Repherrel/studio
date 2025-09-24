
'use server';

/**
 * @fileOverview Creates a Razorpay subscription.
 *
 * - createRazorpaySubscription - A function that handles the subscription creation process.
 * - CreateRazorpaySubscriptionInput - The input type for the createRazorpaySubscription function.
 * - CreateRazorpaySubscriptionOutput - The return type for the createRazorpaySubscription function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import Razorpay from 'razorpay';

const CreateRazorpaySubscriptionInputSchema = z.object({
  plan: z.object({
      period: z.string().describe('The frequency of the subscription plan (e.g., "monthly").'),
      interval: z.number().describe('The interval of the plan period (e.g., 1 for every month).'),
      item: z.object({
          name: z.string().describe('The name of the plan.'),
          amount: z.number().describe('The amount for the plan in the smallest currency unit (e.g., paise for INR).'),
          currency: z.string().describe('The currency of the plan (e.g., "INR").'),
      })
  }),
  total_count: z.number().describe('The total number of billing cycles for the subscription.'),
  userId: z.string().describe('The ID of the user creating the subscription.'),
});
export type CreateRazorpaySubscriptionInput = z.infer<typeof CreateRazorpaySubscriptionInputSchema>;

const CreateRazorpaySubscriptionOutputSchema = z.object({
  id: z.string(),
  short_url: z.string(),
});
export type CreateRazorpaySubscriptionOutput = z.infer<typeof CreateRazorpaySubscriptionOutputSchema>;

export async function createRazorpaySubscription(
  input: CreateRazorpaySubscriptionInput
): Promise<CreateRazorpaySubscriptionOutput> {
  return createRazorpaySubscriptionFlow(input);
}

const createRazorpaySubscriptionFlow = ai.defineFlow(
  {
    name: 'createRazorpaySubscriptionFlow',
    inputSchema: CreateRazorpaySubscriptionInputSchema,
    outputSchema: CreateRazorpaySubscriptionOutputSchema,
  },
  async (input) => {
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });

    try {
      // 1. Create a Plan
      const plan = await razorpay.plans.create(input.plan);
      
      // 2. Create a Subscription
      const subscription = await razorpay.subscriptions.create({
          plan_id: plan.id,
          total_count: input.total_count,
          customer_notify: 1,
          notes: {
            firebase_user_id: input.userId,
          }
      });

      return {
        id: subscription.id,
        short_url: subscription.short_url,
      };
    } catch (error) {
      console.error('Razorpay subscription creation failed:', error);
      throw new Error('Failed to create Razorpay subscription.');
    }
  }
);
