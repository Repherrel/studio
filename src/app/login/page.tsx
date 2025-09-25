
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/hooks/use-auth';
import { Bot, Linkedin, Mail, Loader2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useState }from 'react';
import { useToast } from '@/hooks/use-toast';
import { signInWithPopup, GoogleAuthProvider, OAuthProvider } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import type { User } from '@/types';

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
        <rect width="10" height="10" x="12" y="12" rx="1"/>
    </svg>
)

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

type LoginFormValues = z.infer<typeof loginSchema>;


export default function LoginPage() {
  const { login, register } = useAuth();
  const router = useRouter();
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  const loginForm = useForm<LoginFormValues>({
      resolver: zodResolver(loginSchema),
      defaultValues: {
          email: '',
          password: '',
      }
  });

  const handleOAuthLogin = async (provider: 'google' | 'microsoft' | 'linkedin') => {
      setIsLoading(true);
      let authProvider;
      switch (provider) {
        case 'google':
            authProvider = new GoogleAuthProvider();
            break;
        case 'microsoft':
            authProvider = new OAuthProvider('microsoft.com');
            break;
        case 'linkedin':
             authProvider = new OAuthProvider('oidc.linkedin');
            break;
        default:
            setIsLoading(false);
            return;
      }
      
      try {
          const result = await signInWithPopup(auth, authProvider);
          const firebaseUser = result.user;

          const userDocRef = doc(db, 'users', firebaseUser.uid);
          const userDoc = await getDoc(userDocRef);

          if (!userDoc.exists()) {
              // New user, create a document in Firestore
              const newUser: User = {
                  id: firebaseUser.uid,
                  name: firebaseUser.displayName || 'New User',
                  email: firebaseUser.email || `${firebaseUser.uid}@repherrel.com`, // Fallback email
                  role: 'referrer', // Assume OAuth logins are referrers
                  isVerified: false,
                  isSubscribed: false,
                  avatarUrl: firebaseUser.photoURL || `https://i.pravatar.cc/150?u=${firebaseUser.uid}`,
              };
              await setDoc(userDocRef, newUser);
          }
          
          toast({
              title: "Login Successful",
              description: `Welcome back, ${firebaseUser.displayName}!`
          });

          router.push('/');

      } catch (error: any) {
          console.error("OAuth login error:", error);
          toast({
              title: "Login Failed",
              description: error.message,
              variant: "destructive"
          });
      } finally {
        setIsLoading(false);
      }
  };

  const onRegisterSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true);
    try {
        // Note: The `register` function in useAuth is already configured to set the role to 'seeker'
        await register(data.name, data.email, data.password);
        setIsLoading(false);
        setIsRegisterOpen(false);
        toast({
            title: "Registration Successful!",
            description: `Welcome, ${data.name}!`
        })
        router.push('/my-profile/edit');
    } catch(error: any) {
        console.error("Registration error:", error);
        toast({
            title: "Registration Failed",
            description: error.message,
            variant: "destructive"
        });
        setIsLoading(false);
    }
  };

  const onLoginSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    try {
        await login(data.email, data.password);
        setIsLoading(false);
        setIsLoginOpen(false);
        toast({
            title: "Login Successful!",
        })
        router.push('/');
    } catch(error: any) {
        console.error("Login error:", error);
        toast({
            title: "Login Failed",
            description: "Invalid email or password.",
            variant: "destructive"
        });
        setIsLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Dialog open={isRegisterOpen} onOpenChange={setIsRegisterOpen}>
        <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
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
                          <Button className="w-full" onClick={() => handleOAuthLogin('linkedin')} disabled={isLoading}>
                              {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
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
                          <DialogTrigger asChild>
                              <Button variant="outline" className="w-full" onClick={() => setIsRegisterOpen(true)}>
                                  <Mail className="mr-2 h-5 w-5" />
                                  Sign up with Email
                              </Button>
                          </DialogTrigger>
                      </div>
                      <p className="text-xs text-muted-foreground mt-3 text-center">Showcase your profile and get referred by industry professionals.</p>
                  </div>
                  
                  <Separator />

                  <div>
                      <h3 className="font-semibold text-lg mb-4 text-center">For Referrers & Finders</h3>
                      <div className="grid gap-2">
                          <Button variant="outline" className="w-full" onClick={() => handleOAuthLogin('google')} disabled={isLoading}>
                              {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                              <GoogleIcon className="mr-2 h-5 w-5"/>
                              Sign in with Google
                          </Button>
                          <Button variant="outline" className="w-full" onClick={() => handleOAuthLogin('microsoft')} disabled={isLoading}>
                              {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                              <MicrosoftIcon className="mr-2 h-5 w-5"/>
                              Sign in with Microsoft
                          </Button>
                          <DialogTrigger asChild>
                              <Button variant="outline" className="w-full" onClick={() => setIsLoginOpen(true)}>
                                  Sign in with Work Email
                              </Button>
                          </DialogTrigger>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2 text-center">Only work emails are accepted. No personal email providers (Gmail, Yahoo, etc.).</p>
                  </div>

              </CardContent>
          </Card>

          {/* Register Dialog Content */}
          <DialogContent onOpenChange={setIsRegisterOpen}>
              <DialogHeader>
              <DialogTitle>Create a Job Seeker Account</DialogTitle>
              <DialogDescription>
                  Fill out the form below to get started.
              </DialogDescription>
              </DialogHeader>
              <Form {...registerForm}>
                  <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-4">
                      <FormField
                          control={registerForm.control}
                          name="name"
                          render={({ field }) => (
                              <FormItem>
                                  <FormLabel>Full Name</FormLabel>
                                  <FormControl>
                                      <Input placeholder="John Doe" {...field} />
                                  </FormControl>
                                  <FormMessage />
                              </FormItem>
                          )}
                      />
                      <FormField
                          control={registerForm.control}
                          name="email"
                          render={({ field }) => (
                              <FormItem>
                                  <FormLabel>Email</FormLabel>
                                  <FormControl>
                                      <Input placeholder="john.doe@example.com" {...field} />
                                  </FormControl>
                                  <FormMessage />
                              </FormItem>
                          )}
                      />
                      <FormField
                          control={registerForm.control}
                          name="password"
                          render={({ field }) => (
                              <FormItem>
                                  <FormLabel>Password</FormLabel>
                                  <FormControl>
                                      <Input type="password" {...field} />
                                  </FormControl>
                                  <FormMessage />
                              </FormItem>
                          )}
                      />
                      <DialogFooter>
                          <DialogClose asChild>
                              <Button type="button" variant="ghost">Cancel</Button>
                          </DialogClose>
                          <Button type="submit" disabled={isLoading}>
                              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                              Create Account
                          </Button>
                      </DialogFooter>
                  </form>
              </Form>
          </DialogContent>

          {/* Login Dialog Content */}
          <DialogContent onOpenChange={setIsLoginOpen}>
              <DialogHeader>
              <DialogTitle>Sign in with Work Email</DialogTitle>
              <DialogDescription>
                  Enter your credentials to access your account.
              </DialogDescription>
              </DialogHeader>
              <Form {...loginForm}>
                  <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-4">
                      <FormField
                          control={loginForm.control}
                          name="email"
                          render={({ field }) => (
                              <FormItem>
                                  <FormLabel>Email</FormLabel>
                                  <FormControl>
                                      <Input placeholder="john.doe@company.com" {...field} />
                                  </FormControl>
                                  <FormMessage />
                              </FormItem>
                          )}
                      />
                      <FormField
                          control={loginForm.control}
                          name="password"
                          render={({ field }) => (
                              <FormItem>
                                  <FormLabel>Password</FormLabel>
                                  <FormControl>
                                      <Input type="password" {...field} />
                                  </FormControl>
                                  <FormMessage />
                              </FormItem>
                          )}
                      />
                      <DialogFooter>
                          <DialogClose asChild>
                              <Button type="button" variant="ghost">Cancel</Button>
                          </DialogClose>
                          <Button type="submit" disabled={isLoading}>
                              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                              Sign In
                          </Button>
                      </DialogFooter>
                  </form>
              </Form>
          </DialogContent>
        </Dialog>
      </Dialog>
    </div>
  );
}

    