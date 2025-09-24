'use client';

import Link from 'next/link';
import { ArrowUpRight, Briefcase, GraduationCap } from 'lucide-react';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/use-auth';
import type { Profile } from '@/types';
import BlurredPii from './blurred-pii';

interface ProfileCardProps {
  profile: Profile;
  view: 'grid' | 'list';
}

export default function ProfileCard({ profile, view }: ProfileCardProps) {
  const { user } = useAuth();
  const isVerifiedReferrer = user?.role === 'referrer' && user.isVerified;

  const cardContent = (
    <>
      <div className="flex w-full flex-col sm:flex-row items-start gap-4">
        <Avatar className="h-20 w-20">
          <AvatarImage src={profile.avatarUrl} alt={profile.name} data-ai-hint="person photo" />
          <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <BlurredPii isBlurred={!isVerifiedReferrer} displayType="icon">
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
        </div>
        <div className="absolute top-4 right-4 p-2 bg-background/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <ArrowUpRight className="h-5 w-5 text-foreground" />
        </div>
      </div>

      <div className="hidden group-hover:block transition-all duration-300 mt-4 pt-4 border-t w-full">
         <div className="mb-4">
            <BlurredPii isBlurred={!isVerifiedReferrer} displayType="icon" className="flex items-center gap-4">
                  <span className="text-sm">{profile.email}</span>
                  <span className="text-sm">{profile.phone}</span>
            </BlurredPii>
        </div>

        <div className="mb-4">
          <h4 className="font-semibold mb-2 text-sm">Summary</h4>
          <p className="text-sm text-muted-foreground line-clamp-3">{profile.summary}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
             <div>
                <h4 className="font-semibold mb-2 text-sm flex items-center gap-2"><Briefcase className="w-4 h-4 text-primary" /> Experience</h4>
                <div className="space-y-2">
                {profile.experience.slice(0, 2).map((exp, index) => (
                    <div key={index}>
                        <p className="font-semibold text-xs">{exp.title}</p>
                        <p className="text-xs text-muted-foreground">{exp.company}</p>
                    </div>
                ))}
                </div>
            </div>
             <div>
                <h4 className="font-semibold mb-2 text-sm flex items-center gap-2"><GraduationCap className="w-4 h-4 text-primary" /> Education</h4>
                 <div className="space-y-2">
                {profile.education.slice(0, 2).map((edu, index) => (
                    <div key={index}>
                        <p className="font-semibold text-xs">{edu.school}</p>
                        <p className="text-xs text-muted-foreground">{edu.degree}</p>
                    </div>
                ))}
                </div>
            </div>
        </div>

      </div>

    </>
  );

  const gridContent = (
    <div className="group relative overflow-hidden rounded-lg shadow-lg transition-transform duration-300 ease-in-out hover:-translate-y-2">
      <Link href={`/profile/${profile.id}`}>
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
          <BlurredPii isBlurred={!isVerifiedReferrer} displayType="icon" className="!bg-transparent">
            <h3 className="text-lg font-bold font-headline">{profile.name}</h3>
          </BlurredPii>
          <p className="text-sm">{profile.headline}</p>
        </div>
        <div className="absolute top-4 right-4 p-2 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <ArrowUpRight className="h-5 w-5 text-white" />
        </div>
      </Link>
    </div>
  );
  
  if (view === 'list') {
    return (
      <Link href={`/profile/${profile.id}`} className="block w-full">
        <Card className="relative flex flex-col items-start p-4 transition-all hover:shadow-md group w-full">
          {cardContent}
        </Card>
      </Link>
    );
  }

  return gridContent;
}
