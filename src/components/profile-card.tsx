'use client';

import Link from 'next/link';
import { ArrowUpRight, ChevronDown, FileText, Briefcase, GraduationCap, Phone, Mail, MessageCircle } from 'lucide-react';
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
import { cn } from '@/lib/utils';

interface ProfileCardProps {
  profile: Profile;
  view: 'focus' | 'list';
}

const WhatsappIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M22 12A10 10 0 1 1 12 2a10 10 0 0 1 10 10z"/>
        <path d="M16 10a4 4 0 0 0-8 0c0 4 8 10 8 10s8-6 8-10a4 4 0 0 0-8 0z"/>
        <path d="M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>
    </svg>
)

export default function ProfileCard({ profile, view }: ProfileCardProps) {
  const { user } = useAuth();
  const isVerifiedReferrer = user?.role === 'referrer' && user.isVerified;
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);


  const listContent = (
     <Collapsible open={isExpanded} onOpenChange={setIsExpanded} asChild>
        <Card 
            className="relative flex flex-col items-start p-4 transition-all hover:shadow-md w-full"
        >
          <div className='w-full pb-10'>
            <div className="flex w-full flex-col sm:flex-row items-start gap-4">
                <Link href={`/profile/${profile.id}`} className="flex items-start gap-4 flex-1">
                <BlurredPii isBlurred={!isVerifiedReferrer} displayType='none'>
                  <Avatar className="h-20 w-20">
                      <AvatarImage src={profile.avatarUrl} alt={profile.name} data-ai-hint="person photo" />
                      <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </BlurredPii>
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
                            <Button variant="outline" size="sm">
                                <FileText className="mr-2 h-4 w-4" />
                                Resume
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent 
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
            </div>

            <CollapsibleTrigger asChild>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
                    <Button variant="ghost" size="sm" className="h-auto px-2 py-1 text-xs">
                        Show More
                        <ChevronDown className={cn('ml-1 h-4 w-4 transition-transform', isExpanded && 'rotate-180')} />
                    </Button>
                </div>
            </CollapsibleTrigger>
        </Card>
    </Collapsible>
  );

  const focusContent = (
    <Card className="w-full max-w-4xl mx-auto">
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
                    <div className="flex items-center gap-4 text-muted-foreground mt-2">
                        <Phone className="h-4 w-4" />
                        <WhatsappIcon className="h-5 w-5" />
                        <Mail className="h-4 w-4" />
                    </div>
                 </BlurredPii>
            </div>
             <Link href={!isVerifiedReferrer ? '/login' : `/profile/${profile.id}`}>
                <Button>
                    {isVerifiedReferrer ? "View Full Profile" : "Sign in with work email to Contact"}
                    <ArrowUpRight className="ml-2 h-4 w-4"/>
                </Button>
            </Link>
        </CardHeader>
        <CardContent>
            <div className="mb-6">
                <h3 className="text-lg font-semibold font-headline mb-2">Summary</h3>
                <p className="text-muted-foreground line-clamp-3">{profile.summary}</p>
            </div>
            <Separator className="my-6" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h3 className="text-lg font-semibold font-headline mb-4">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                    {profile.skills.map((skill) => (
                        <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                    </div>
                </div>
                 <div>
                    <h3 className="text-lg font-semibold font-headline mb-4 flex items-center gap-2">
                        <Briefcase className="text-primary"/> Experience
                    </h3>
                    <div className="space-y-4">
                        {profile.experience.slice(0, 2).map((exp, index) => (
                            <div key={index}>
                                <p className="font-semibold">{exp.title}</p>
                                <p className="text-sm">{exp.company}</p>
                                <p className="text-xs text-muted-foreground">{exp.duration}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </CardContent>
    </Card>
  );
  
  if (view === 'list') {
    return listContent;
  }

  return focusContent;
}
