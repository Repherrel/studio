'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { mockUsers as initialUsers, User } from '@/lib/auth';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

export default function AdminPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState<User[]>(initialUsers);
  const { toast } = useToast();

  const handleVerificationToggle = (userId: number) => {
    setUsers(users.map(u => 
      u.id === userId && u.role === 'referrer'
        ? { ...u, isVerified: !u.isVerified }
        : u
    ));
    const updatedUser = users.find(u => u.id === userId);
    if (updatedUser) {
        toast({
            title: "User Updated",
            description: `${updatedUser.name}'s verification status changed.`
        })
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="flex h-full items-center justify-center">
        <Card className="m-4 text-center">
          <CardHeader>
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>
              You do not have permission to view this page.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
                <Link href="/">Go to Dashboard</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold font-headline tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">Manage users and platform features.</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>User Management</CardTitle>
          <CardDescription>
            View and manage all users on the Repherrel platform.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Verified (Referrers)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((u) => (
                <TableRow key={u.id}>
                  <TableCell className="font-medium">{u.name}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>
                    <Badge variant={u.role === 'admin' ? 'destructive' : 'secondary'}>{u.role}</Badge>
                  </TableCell>
                  <TableCell>
                    {u.role === 'referrer' ? (
                      <Switch
                        checked={u.isVerified}
                        onCheckedChange={() => handleVerificationToggle(u.id)}
                        aria-label="Toggle verification"
                      />
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
