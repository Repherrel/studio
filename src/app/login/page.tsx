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
import { Bot } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = (userId: number) => {
    login(userId);
    const user = mockUsers.find(u => u.id === userId);
    if (user?.role === 'seeker') {
      router.push('/my-profile');
    } else {
      router.push('/');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
            <div className="flex justify-center items-center mb-4">
                <Bot className="h-10 w-10 text-primary" />
            </div>
          <CardTitle className="text-2xl font-headline">Welcome to Repherrel</CardTitle>
          <CardDescription>
            This is a demo. Select a user to log in.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          {mockUsers.map((user) => (
            <Button
              key={user.id}
              onClick={() => handleLogin(user.id)}
              variant="outline"
              className="w-full justify-start gap-4"
            >
                <div className="text-left">
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.role}</p>
                </div>
            </Button>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
