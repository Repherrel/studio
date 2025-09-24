'use client';

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { User, List } from 'lucide-react';
import ProfileCard from '@/components/profile-card';
import AiRanker from '@/components/ai-ranker';
import { profiles } from '@/lib/data';
import type { Profile } from '@/types';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/hooks/use-auth';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import Link from 'next/link';

export default function Home() {
  const { user } = useAuth();
  const [view, setView] = useState<'list' | 'focus'>('list');
  const [filteredProfiles, setFilteredProfiles] = useState<Profile[]>(profiles);
  const [locationKeyword, setLocationKeyword] = useState('');
  const [skillKeyword, setSkillKeyword] = useState('');

  const handleFilter = useCallback(() => {
    let filtered = profiles;

    if (locationKeyword) {
      filtered = filtered.filter((p) =>
        p.location.toLowerCase().includes(locationKeyword.toLowerCase())
      );
    }

    if (skillKeyword) {
      filtered = filtered.filter((p) =>
        p.skills.some(s => s.toLowerCase().includes(skillKeyword.toLowerCase()))
      );
    }

    setFilteredProfiles(filtered);
  }, [locationKeyword, skillKeyword]);

  useEffect(() => {
    handleFilter();
  }, [handleFilter]);
  
  if (user?.role === 'seeker') {
    return (
       <div className="flex h-full items-center justify-center">
        <Card className="m-4 text-center">
          <CardHeader>
            <CardTitle>Dashboard for Referrers</CardTitle>
            <CardDescription>
              This dashboard is for referrers. As a job seeker, your goal is to get your profile ready for them.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
                <Link href="/my-profile">Go to Your Profile</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }


  return (
    <div className="flex h-full">
      <div className="relative flex-1">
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
              <div className="flex items-center gap-2">
                 <Input
                    placeholder="Search by location..."
                    value={locationKeyword}
                    onChange={(e) => setLocationKeyword(e.target.value)}
                    className="w-[180px]"
                />
                <Input
                    placeholder="Search by skill..."
                    value={skillKeyword}
                    onChange={(e) => setSkillKeyword(e.target.value)}
                    className="w-[180px]"
                />
              </div>
              <div className="flex items-center rounded-md bg-secondary p-1">
                <Button
                  variant={view === 'focus' ? 'outline' : 'ghost'}
                  size="icon"
                  onClick={() => setView('focus')}
                  className={view === 'focus' ? 'bg-background shadow-sm' : ''}
                >
                  <User className="h-5 w-5" />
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
            <div className="flex flex-col gap-6">
              {filteredProfiles.map((profile) => (
                  <ProfileCard key={profile.id} profile={profile} view="focus" />
              ))}
            </div>
          )}
        </div>
        <AiRanker profiles={filteredProfiles} />
      </div>
    </div>
  );
}
