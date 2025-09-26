
'use client';

import Link from 'next/link';
import { ArrowUpRight, ChevronDown, FileText, Briefcase, GraduationCap, Phone, Mail, User } from 'lucide-react';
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
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.487 5.235 3.487 8.413 0 6.557-5.338 11.892-11.894 11.892-1.99 0-3.886-.511-5.59-1.452l-6.325 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.451-4.437-9.885-9.888-9.885-5.451 0-9.885 4.434-9.888 9.885-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01s-.521.074-.792.372c-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.413z"/>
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
            className="group relative flex flex-col items-start p-4 transition-all hover:shadow-md w-full"
        >
          <div className='w-full pb-10'>
            <div className="flex w-full flex-col sm:flex-row items-start gap-4">
                <div className="flex items-start gap-4 flex-1">
                    <Link href={`/profile/${profile.id}`}>
                        <BlurredPii isBlurred={!isVerifiedReferrer} displayType='none'>
                        <Avatar className="h-20 w-20">
                            <AvatarImage src={profile.avatarUrl} alt={profile.name} data-ai-hint="person photo" />
                            <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        </BlurredPii>
                    </Link>
                    <div className="flex-1">
                        <Link href={`/profile/${profile.id}`}>
                            <BlurredPii isBlurred={!isVerifiedReferrer} displayType="icon">
                                <CardTitle className="font-headline text-xl">{profile.name}</CardTitle>
                            </BlurredPii>
                            <CardDescription>{profile.headline}</CardDescription>
                            <p className="text-sm text-muted-foreground mt-1">{profile.location}</p>
                        </Link>
                        <div className="flex items-center gap-4 text-muted-foreground mt-2">
                            <a href={`tel:${profile.phone}`} className="hover:text-primary"><Phone className="h-4 w-4" /></a>
                            <a href={`https://wa.me/${profile.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary"><WhatsappIcon className="h-5 w-5" /></a>
                            <a href={`mailto:${profile.email}`} className="hover:text-primary"><Mail className="h-4 w-4" /></a>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                        {profile.skills.slice(0, 5).map((skill) => (
                            <Badge key={skill} variant="secondary">
                            {skill}
                            </Badge>
                        ))}
                        </div>
                    </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                    <Popover open={isResumeOpen} onOpenChange={setIsResumeOpen}>
                        <PopoverTrigger asChild>
                            <Button variant="outline" size="sm"
                                onMouseEnter={() => setIsResumeOpen(true)}
                                onMouseLeave={() => setIsResumeOpen(false)}
                            >
                                <FileText className="mr-2 h-4 w-4" />
                                Quick View Resume
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent 
                            className="w-auto p-0" 
                            align="end"
                            onMouseEnter={() => setIsResumeOpen(true)} 
                            onMouseLeave={() => setIsResumeOpen(false)}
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
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link href={!isVerifiedReferrer ? '/login' : `/profile/${profile.id}`}>
                          <Button size="sm">
                              {isVerifiedReferrer ? "Preview" : "Sign in with work email to Connect"}
                              <ArrowUpRight className="ml-2 h-4 w-4"/>
                          </Button>
                      </Link>
                    </div>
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
                        {isExpanded ? "Show Less" : "Show More"}
                        <ChevronDown className={cn('ml-1 h-4 w-4 transition-transform', isExpanded && 'rotate-180')} />
                    </Button>
                </div>
            </CollapsibleTrigger>
        </Card>
    </Collapsible>
  );

  const focusContent = (
    <Card className="w-full max-w-4xl mx-auto group">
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
                <div className="flex items-center gap-4 text-muted-foreground mt-2">
                    <a href={`tel:${profile.phone}`} className="hover:text-primary"><Phone className="h-4 w-4" /></a>
                    <a href={`https://wa.me/${profile.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary"><WhatsappIcon className="h-5 w-5" /></a>
                    <a href={`mailto:${profile.email}`} className="hover:text-primary"><Mail className="h-4 w-4" /></a>
                </div>
            </div>
             <div className="flex flex-col items-end gap-2">
                <Popover open={isResumeOpen} onOpenChange={setIsResumeOpen}>
                    <PopoverTrigger asChild>
                        <Button variant="outline" size="sm"
                           onMouseEnter={() => setIsResumeOpen(true)}
                           onMouseLeave={() => setIsResumeOpen(false)}
                        >
                            <FileText className="mr-2 h-4 w-4" />
                            Quick View Resume
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent 
                    className="w-auto p-0" 
                    align="end"
                    onMouseEnter={() => setIsResumeOpen(true)}
                    onMouseLeave={() => setIsResumeOpen(false)}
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
                 <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Link href={!isVerifiedReferrer ? '/login' : `/profile/${profile.id}`}>
                        <Button>
                            {isVerifiedReferrer ? "Preview" : "Sign in with work email to Connect"}
                            <ArrowUpRight className="ml-2 h-4 w-4"/>
                        </Button>
                    </Link>
                </div>
             </div>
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
