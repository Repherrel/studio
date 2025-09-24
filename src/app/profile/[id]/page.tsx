
'use client';

import { useParams, useRouter } from 'next/navigation';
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
import { Briefcase, Download, GraduationCap, Send, Loader2 } from 'lucide-react';
import BlurredPii from '@/components/blurred-pii';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Profile } from '@/types';


export default function ProfileDetailPage() {
  const params = useParams();
  const { user, isLoaded } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const id = params.id as string;
  
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isVerifiedReferrer = user?.role === 'referrer' && user.isVerified;

  useEffect(() => {
    if (id) {
        const fetchProfile = async () => {
            setIsLoading(true);
            const profileDocRef = doc(db, 'profiles', id);
            const profileDoc = await getDoc(profileDocRef);

            if (profileDoc.exists()) {
                setProfile({ id: profileDoc.id, ...profileDoc.data() } as Profile);
            } else {
                toast({ title: "Not Found", description: "This profile does not exist.", variant: "destructive" });
                router.push('/');
            }
            setIsLoading(false);
        };
        fetchProfile();
    }
  }, [id, toast, router]);

  const handleDownload = () => {
    if (!isVerifiedReferrer || !profile?.resumeUrl) return;
    window.open(profile.resumeUrl, '_blank');
    toast({
      title: "Resume Downloaded",
      description: `The resume for ${profile?.name} has been downloaded.`,
    });
  }

  const handleRefer = () => {
    toast({
        title: "Referral Submitted!",
        description: `${profile?.name} has been referred successfully.`
    })
  }
  
  if (isLoading || !isLoaded) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex h-full items-center justify-center">
        <p>Profile not found.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-5xl p-4 md:p-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-col sm:flex-row items-start gap-4">
              <BlurredPii isBlurred={!isVerifiedReferrer} displayType='none'>
                <Avatar className="h-24 w-24 border-2 border-primary">
                  <AvatarImage src={profile.avatarUrl} alt={profile.name} data-ai-hint="person photo" />
                  <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
                </Avatar>
              </BlurredPii>
              <div className="flex-1">
                <BlurredPii isBlurred={!isVerifiedReferrer} displayType="icon">
                  <CardTitle className="text-3xl font-headline">{profile.name}</CardTitle>
                </BlurredPii>
                <CardDescription className="text-base">{profile.headline}</CardDescription>
                <p className="text-sm text-muted-foreground mt-1">{profile.location}</p>
                 <BlurredPii isBlurred={!isVerifiedReferrer} displayType="icon">
                    <div className="text-sm text-muted-foreground mt-2 space-x-4">
                        <a href={`mailto:${profile.email}`} className="hover:text-primary">{profile.email}</a>
                        <a href={`tel:${profile.phone}`} className="hover:text-primary">{profile.phone}</a>
                    </div>
                 </BlurredPii>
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
            <CardFooter>
                 <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button disabled={!isVerifiedReferrer}>
                        <Send className="mr-2 h-4 w-4" /> Refer Candidate
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Refer {profile.name}?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This will create a referral record. You can add notes for the hiring team. This action cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleRefer}>Confirm Referral</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
                <BlurredPii isBlurred={!isVerifiedReferrer} displayType="icon">
                  <Button variant="outline" className="ml-2" onClick={handleDownload} disabled={!isVerifiedReferrer || !profile.resumeUrl}>
                      <Download className="mr-2 h-4 w-4" /> Download Resume
                  </Button>
                </BlurredPii>
            </CardFooter>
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
                            <p className="text-sm mt-1 text-muted-foreground">{exp.description}</p>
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
                             <p className="text-sm text-muted-foreground">{edu.field}</p>
                            <p className="text-xs text-muted-foreground">{edu.duration}</p>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
