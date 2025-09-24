'use client';

import { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { UserSquare, List } from 'lucide-react';
import ProfileCard from '@/components/profile-card';
import AiRanker from '@/components/ai-ranker';
import { profiles } from '@/lib/data';
import type { Profile } from '@/types';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export default function Home() {
  const [view, setView] = useState<'focus' | 'list'>('list');
  const [filteredProfiles, setFilteredProfiles] = useState<Profile[]>(profiles);
  const [country, setCountry] = useState('all');
  const [skill, setSkill] = useState('all');

  const countries = ['all', ...Array.from(new Set(profiles.map((p) => p.country)))];
  const skills = [
    'all',
    ...Array.from(new Set(profiles.flatMap((p) => p.skills))),
  ];

  const handleFilter = (type: 'country' | 'skill', value: string) => {
    let newCountry = type === 'country' ? value : country;
    let newSkill = type === 'skill' ? value : skill;

    if (type === 'country') setCountry(value);
    if (type === 'skill') setSkill(value);

    let filtered = profiles;
    if (newCountry !== 'all') {
      filtered = filtered.filter((p) => p.country === newCountry);
    }
    if (newSkill !== 'all') {
      filtered = filtered.filter((p) => p.skills.includes(newSkill));
    }
    setFilteredProfiles(filtered);
  };

  return (
    <div className="relative h-full">
      <div className="p-4 md:p-6 flex-1 pb-40">
        <header className="mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight">
              Candidate Classifieds
            </h1>
            <p className="text-muted-foreground">
              Browse and discover top talent.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Select value={country} onValueChange={(v) => handleFilter('country', v)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by country" />
              </SelectTrigger>
              <SelectContent>
                {countries.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c === 'all' ? 'All Countries' : c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={skill} onValueChange={(v) => handleFilter('skill', v)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by skill" />
              </SelectTrigger>
              <SelectContent>
                {skills.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s === 'all' ? 'All Skills' : s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex items-center rounded-md bg-secondary p-1">
              <Button
                variant={view === 'focus' ? 'outline' : 'ghost'}
                size="icon"
                onClick={() => setView('focus')}
                className={view === 'focus' ? 'bg-background shadow-sm' : ''}
              >
                <UserSquare className="h-5 w-5" />
              </Button>
              <Button
                variant={view === 'list' ? 'outline' : 'ghost'}
                size="icon"
                onClick={() => setView('list')}
                className={view === 'list' ? 'bg-background shadow-sm' : ''}
              >
                <List className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </header>
        {view === 'list' && (
           <div className="flex flex-col gap-4">
            {filteredProfiles.map((profile) => (
                <ProfileCard key={profile.id} profile={profile} view="list" />
            ))}
           </div>
        )}
        {view === 'focus' && (
            <Carousel
                opts={{
                    align: "start",
                }}
                className="w-full"
            >
                <CarouselContent>
                    {filteredProfiles.map((profile) => (
                        <CarouselItem key={profile.id} className="md:basis-full lg:basis-full">
                             <div className="p-1">
                                <ProfileCard profile={profile} view="focus" />
                             </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        )}
      </div>
      <AiRanker profiles={filteredProfiles} />
    </div>
  );
}
