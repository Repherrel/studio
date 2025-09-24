'use client';

import Link from 'next/link';
import { ArrowUpRight, ChevronDown, FileText, Briefcase, GraduationCap } from 'lucide-react';
import { Card, CardDescription, CardTitle, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/use-auth';
import type { Profile } from '@/types';
import BlurredPii from './blurred-pii';
import Image from 'next/image';
import { Button } from './ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { useState } from 'react';
import { ScrollArea } from './ui/scroll-area';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { Separator } from './ui/separator';

interface ProfileCardProps {
  profile: Profile;
  view: 'grid' | 'list';
}

export default function ProfileCard({ profile, view }: ProfileCardProps) {
  const { user } = useAuth();
  const isVerifiedReferrer = user?.role === 'referrer' && user.isVerified;
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);


  const listContent = (
     <Collapsible open={isExpanded} onOpenChange={setIsExpanded} asChild>
        <Card 
            className="relative flex flex-col items-start p-4 transition-all hover:shadow-md w-full"
            onMouseEnter={() => setIsExpanded(true)}
            onMouseLeave={() => setIsExpanded(false)}
        >
            <div className="flex w-full flex-col sm:flex-row items-start gap-4">
                <Link href={`/profile/${profile.id}`} className="flex items-start gap-4 flex-1">
                <Avatar className="h-20 w-20">
                    <AvatarImage src={profile.avatarUrl} alt={profile.name} data-ai-hint="person photo" />
                    <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <BlurredPii isBlurred={!isVerifiedReferrer} displayType='icon'>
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
                </Link>
                <div className="flex items-center gap-2">
                    <Popover open={isResumeOpen} onOpenChange={setIsResumeOpen}>
                        <PopoverTrigger asChild>
                            <div 
                            onMouseEnter={() => setIsResumeOpen(true)} 
                            onMouseLeave={() => setIsResumeOpen(false)}
                            >
                            <Button variant="outline" size="sm">
                                <FileText className="mr-2 h-4 w-4" />
                                Resume
                            </Button>
                            </div>
                        </PopoverTrigger>
                        <PopoverContent 
                        onMouseEnter={() => setIsResumeOpen(true)} 
                        onMouseLeave={() => setIsResumeOpen(false)}
                        className="w-auto p-0" 
                        align="end"
                        >
                            <ScrollArea className="h-[400px] w-[300px] md:h-[500px] md:w-[400px] rounded-md">
                                <div className="relative w-full">
                                    <Image 
                                        src={profile.resumeUrl}
                                        alt={`${profile.name}'s resume`}
                                        width={400}
                                        height={565}
                                        className="w-full h-auto"
                                        data-ai-hint="resume document"
                                    />
                                    { !isVerifiedReferrer && (
                                        <div className="absolute inset-x-0 top-0 h-1/4 bg-background/50 backdrop-blur-sm" />
                                    )}
                                </div>
                            </ScrollArea>
                        </PopoverContent>
                    </Popover>
                    <Link
                        href={`/profile/${profile.id}`}
                        className=" "
                    >
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ArrowUpRight className="h-5 w-5 text-foreground" />
                        </Button>
                    </Link>
                </div>
            </div>
            
            <CollapsibleContent className="w-full pt-4 mt-4 border-t">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                         <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><Briefcase /> Experience</h4>
                         <div className="space-y-3 text-sm">
                            {profile.experience.slice(0,2).map((exp, index) => (
                                <div key={index}>
                                    <p className="font-semibold">{exp.title}</p>
                                    <p className="text-xs text-muted-foreground">{exp.company} &middot; {exp.duration}</p>
                                </div>
                            ))}
                         </div>
                    </div>
                     <div>
                         <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><GraduationCap /> Education</h4>
                         <div className="space-y-3 text-sm">
                            {profile.education.slice(0,1).map((edu, index) => (
                                <div key={index}>
                                    <p className="font-semibold">{edu.school}</p>
                                    <p className="text-xs text-muted-foreground">{edu.degree}</p>
                                </div>
                            ))}
                         </div>
                    </div>
                </div>
            </CollapsibleContent>

             <div className="absolute bottom-1 left-1/2 -translate-x-1/2">
                <ChevronDown className={`h-5 w-5 text-muted-foreground transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
            </div>
        </Card>
    </Collapsible>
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
          <BlurredPii isBlurred={!isVerifiedReferrer} displayType="none" className="!bg-transparent">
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
    return listContent;
  }

  return gridContent;
}
