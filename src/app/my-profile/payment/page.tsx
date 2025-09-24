
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import Link from 'next/link';

const StripeIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M24 0C10.745 0 0 10.745 0 24C0 37.255 10.745 48 24 48C37.255 48 48 37.255 48 24C48 10.745 37.255 0 24 0Z" fill="#635BFF"/>
        <path d="M36.197 12.33C36.197 11.47 35.507 10.78 34.647 10.78H23.517C22.657 10.78 21.967 11.47 21.967 12.33V13.88C21.967 14.74 22.657 15.43 23.517 15.43H33.097C33.097 18.06 30.937 20.21 28.307 20.21H16.637C15.777 20.21 15.087 20.9 15.087 21.76V32.89C15.087 33.75 15.777 34.44 16.637 34.44H27.767C28.627 34.44 29.317 33.75 29.317 32.89V31.34C29.317 30.48 28.627 29.79 27.767 29.79H18.187C18.187 27.16 20.347 25.01 22.977 25.01H34.647C35.507 25.01 36.197 24.32 36.197 23.46V12.33Z" fill="white"/>
    </svg>
)

const RazorpayIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M24 0C10.745 0 0 10.745 0 24C0 37.255 10.745 48 24 48C37.255 48 48 37.255 48 24C48 10.745 37.255 0 24 0Z" fill="#0D2B82"/>
        <path d="M33.6,21.6L24,12L14.4,21.6H33.6Z" fill="white"/>
        <path d="M24,36L14.4,26.4H33.6L24,36Z" fill="#528FF0"/>
    </svg>
)

export default function PaymentPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Complete Your Subscription</CardTitle>
          <CardDescription>
            Unlock full access to Repherrel by publishing your profile.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-between items-center rounded-lg border p-4">
            <div>
              <p className="font-semibold">Repherrel Pro</p>
              <p className="text-sm text-muted-foreground">Billed monthly</p>
            </div>
            <p className="text-2xl font-bold">$10</p>
          </div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" />
              Publish your profile to all referrers.
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" />
              Be seen by top companies.
            </li>
             <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" />
              Cancel anytime.
            </li>
          </ul>
          <div>
            <h3 className="mb-4 text-center font-semibold">
              Choose your payment method
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                <StripeIcon />
                Pay with Stripe
                <span className="text-xs text-muted-foreground">(Global)</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                <RazorpayIcon />
                Pay with Razorpay
                 <span className="text-xs text-muted-foreground">(India)</span>
              </Button>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex-col items-start text-xs text-muted-foreground gap-2">
            <p>By clicking "Pay", you agree to our Terms of Service and Privacy Policy.</p>
            <p>This is a placeholder page. No actual payment will be processed.</p>
            <Button asChild className="w-full mt-2">
                <Link href="/my-profile">
                    Go Back
                </Link>
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
