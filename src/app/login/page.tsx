
'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useAuth } from '@/hooks/use-auth';
import { mockUsers } from '@/lib/auth';
import { Bot, Linkedin, Mail } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
        <path d="M12 15a6 6 0 0 0 6-6H6a6 6 0 0 0 6 6z"/>
        <path d="M12 15v5a5 5 0 0 0 5-5h-5z"/>
        <path d="M12 9V4a5 5 0 0 0-5 5h5z"/>
        <path d="M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0z"/>
    </svg>
)

const MicrosoftIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect width="10" height="10" x="2" y="2" rx="1"/>
        <rect width="10" height="10" x="12" y="2" rx="1"/>
        <rect width="10" height="10" x="2" y="12" rx="1"/>
        <rect width-="10" height="10" x="12" y="12" rx="1"/>
    </svg>
)

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = (role: 'seeker' | 'referrer' | 'admin') => {
    // For demo purposes, we log in as the first user with that role.
    const userToLogin = mockUsers.find(u => u.role === role);
    if (userToLogin) {
      login(userToLogin.id);
      if (userToLogin.role === 'seeker') {
        router.push('/my-profile');
      } else {
        router.push('/');
      }
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
            <div className="flex justify-center items-center mb-4">
                <Bot className="h-10 w-10 text-primary" />
            </div>
          <CardTitle className="text-2xl font-headline">Welcome to Repherrel</CardTitle>
          <CardDescription>
            Sign in to connect with referrers or find top talent.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
            <div>
                <h3 className="font-semibold text-lg mb-4 text-center">For Job Seekers</h3>
                <div className="grid gap-2">
                    <Button className="w-full" onClick={() => handleLogin('seeker')}>
                        <Linkedin className="mr-2 h-5 w-5" />
                        Sign in with LinkedIn
                    </Button>

                    <div className="relative my-2">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-card px-2 text-muted-foreground">
                            Or
                            </span>
                        </div>
                    </div>

                    <Button variant="outline" className="w-full" onClick={() => handleLogin('seeker')}>
                        <Mail className="mr-2 h-5 w-5" />
                        Sign up with Email
                    </Button>
                </div>
                 <p className="text-xs text-muted-foreground mt-3 text-center">Showcase your profile and get referred by industry professionals.</p>
            </div>
            
            <Separator />

            <div>
                 <h3 className="font-semibold text-lg mb-4 text-center">For Referrers & Finders</h3>
                 <div className="grid gap-2">
                    <Button variant="outline" className="w-full" onClick={() => handleLogin('referrer')}>
                        <GoogleIcon className="mr-2 h-5 w-5"/>
                        Sign in with Google
                    </Button>
                    <Button variant="outline" className="w-full" onClick={() => handleLogin('referrer')}>
                        <MicrosoftIcon className="mr-2 h-5 w-5"/>
                        Sign in with Microsoft
                    </Button>
                     <Button variant="outline" className="w-full" onClick={() => handleLogin('referrer')}>
                        Sign in with Work Email
                    </Button>
                 </div>
                <p className="text-xs text-muted-foreground mt-2 text-center">Only work emails are accepted. No personal email providers (Gmail, Yahoo, etc.).</p>
            </div>

        </CardContent>
      </Card>
    </div>
  );
}
