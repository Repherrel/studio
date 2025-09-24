'use client';

import Link from 'next/link';
import { Mail, MessageCircle, Phone, ArrowUpRight } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import type { Profile } from '@/types';
import { cn } from '@/lib/utils';
import BlurredPii from './blurred-pii';

interface ProfileCardProps {
  profile: Profile;
  view: 'grid' | 'list';
}

export default function ProfileCard({ profile, view }: ProfileCardProps) {
  const { user } = useAuth();
  const isVerifiedReferrer = user?.role === 'referrer' && user.isVerified;

  const content = (
    <>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
      <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 space-y-2">
        <h3 className="font-bold font-headline">{profile.name}</h3>
        <div className="flex gap-2">
            <Button size="icon" variant="ghost" className="h-8 w-8 hover:bg-white/20"><Phone className="h-4 w-4" /></Button>
            <Button size="icon" variant="ghost" className="h-8 w-8 hover:bg-white/20"><MessageCircle className="h-4 w-4" /></Button>
            <Button size="icon" variant="ghost" className="h-8 w-8 hover:bg-white/20"><Mail className="h-4 w-4" /></Button>
        </div>
      </div>
      <Link href={`/profile/${profile.id}`} className="absolute top-4 right-4 p-2 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <ArrowUpRight className="h-5 w-5 text-white" />
      </Link>
    </>
  );

  if (view === 'list') {
    return (
      <Card className="flex flex-col sm:flex-row items-start gap-4 p-4 transition-all hover:shadow-md group">
        <Avatar className="h-20 w-20">
          <AvatarImage src={profile.avatarUrl} alt={profile.name} data-ai-hint="person photo" />
          <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <BlurredPii isBlurred={!isVerifiedReferrer}>
            <CardTitle className="font-headline text-xl">{profile.name}</CardTitle>
          </BlurredPii>
          <CardDescription>{profile.headline}</CardDescription>
          <p className="text-sm text-muted-foreground mt-1">{profile.location}</p>
          <div className="flex flex-wrap gap-1 mt-2">
            {profile.skills.slice(0, 5).map((skill) => (
              <Badge key={skill} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>
           <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2">
             <BlurredPii isBlurred={!isVerifiedReferrer} text="sign in with work email to unlimited view profiles freely">
                <div className="text-sm text-muted-foreground space-x-4">
                    <span>{profile.email}</span>
                    <span>{profile.phone}</span>
                </div>
             </BlurredPii>
           </div>
        </div>
        <Button asChild variant="outline">
            <Link href={`/profile/${profile.id}`}>View Profile</Link>
        </Button>
      </Card>
    );
  }

  return (
    <div className="group relative overflow-hidden rounded-lg shadow-lg transition-transform duration-300 ease-in-out hover:-translate-y-2">
      <img
        src={profile.avatarUrl}
        alt={profile.name}
        data-ai-hint="person photo"
        width={400}
        height={500}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 p-4 text-white">
        <BlurredPii isBlurred={!isVerifiedReferrer} className="!bg-transparent">
          <h3 className="text-lg font-bold font-headline">{profile.name}</h3>
        </BlurredPii>
        <p className="text-sm">{profile.headline}</p>
      </div>

      {/* Glimpse View */}
      {isVerifiedReferrer && content}
    </div>
  );
}
