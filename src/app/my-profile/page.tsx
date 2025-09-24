
'use client';

import { useAuth } from '@/hooks/use-auth';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Briefcase, Eye, EyeOff, GraduationCap, Pencil, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { doc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Profile, User } from '@/types';

export default function MyProfilePage() {
  const { user, isLoaded } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Redirect non-seekers to the main dashboard
  useEffect(() => {
    if (isLoaded) {
      if (!user) {
        router.push('/login');
      } else if (user.role !== 'seeker') {
        router.push('/');
      } else {
        const fetchProfile = async () => {
          setIsLoading(true);
          const profileDocRef = doc(db, 'profiles', user.id);
          const profileDoc = await getDoc(profileDocRef);
          if (profileDoc.exists()) {
            setProfile({ id: profileDoc.id, ...profileDoc.data() } as Profile);
          } else {
            // If no profile, maybe redirect to edit page to create one
            router.push('/my-profile/edit');
          }
          setIsLoading(false);
        };
        fetchProfile();
      }
    }
  }, [user, isLoaded, router]);

  if (isLoading || !isLoaded || !profile) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin" />
      </div>
    );
  }
  
  const isSubscribed = profile.visibility?.isSubscribed ?? false;

  return (
    <div className="container mx-auto max-w-5xl p-4 md:p-6">
        <Card className="mb-6">
            <CardHeader>
                <CardTitle>Your Profile Dashboard</CardTitle>
                <CardDescription>Manage your profile and track your referrals.</CardDescription>
            </CardHeader>
            <CardContent>
                <p>Welcome back, {user?.name}! Here's how your profile looks to referrers.</p>
            </CardContent>
            <CardFooter className="gap-2">
                <Button asChild>
                    <Link href="/my-profile/edit">
                        <Pencil className="mr-2 h-4 w-4" /> Edit Profile
                    </Link>
                </Button>
                {isSubscribed ? (
                    <Button variant="outline" className="text-green-500 border-green-500 hover:text-green-600 hover:border-green-600" disabled>
                        <Eye className="mr-2 h-4 w-4" /> Profile Listed
                    </Button>
                ) : (
                    <Button variant="destructive" disabled>
                        <EyeOff className="mr-2 h-4 w-4" /> Profile not listed
                    </Button>
                )}
                {!isSubscribed && (
                    <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                        <Link href="/my-profile/payment">
                            <Briefcase className="mr-2 h-4 w-4" /> List my Profile in Classifieds
                        </Link>
                    </Button>
                )}
            </CardFooter>
        </Card>
      
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-start gap-4">
              <Avatar className="h-20 w-20 border-2 border-primary">
                <AvatarImage src={user?.avatarUrl} alt={profile.name} data-ai-hint="person photo" />
                <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-3xl font-headline">{profile.name}</CardTitle>
                <CardDescription className="text-base">{profile.headline}</CardDescription>
                <p className="text-sm text-muted-foreground mt-1">{profile.location}</p>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <h3 className="text-lg font-semibold font-headline mb-2">Summary</h3>
                <p className="text-muted-foreground">{profile.summary}</p>
              </div>
              <Separator className="my-6" />
              <div>
                <h3 className="text-lg font-semibold font-headline mb-4">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Briefcase className="text-primary"/> Experience
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {profile.experience.map((exp, index) => (
                        <div key={index}>
                            <p className="font-semibold">{exp.title}</p>
                            <p className="text-sm">{exp.company}</p>
                            <p className="text-xs text-muted-foreground">{exp.duration}</p>
                        </div>
                    ))}
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <GraduationCap className="text-primary"/> Education
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {profile.education.map((edu, index) => (
                        <div key={index}>
                            <p className="font-semibold">{edu.school}</p>
                            <p className="text-sm">{edu.degree}</p>
                            <p className="text-xs text-muted-foreground">{edu.duration}</p>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Referral History</CardTitle>
          <CardDescription>A record of all referrals submitted for you.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center text-muted-foreground py-8">
            <p>No referrals submitted yet.</p>
            <p className="text-sm">Once a referrer submits you for a role, it will appear here.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
