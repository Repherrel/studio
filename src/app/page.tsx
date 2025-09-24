
'use client';

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { List, LayoutGrid } from 'lucide-react';
import ProfileCard from '@/components/profile-card';
import AiRanker from '@/components/ai-ranker';
import { profiles } from '@/lib/data';
import type { Profile } from '@/types';
import { SearchableSelect } from '@/components/searchable-select';
import { Input } from '@/components/ui/input';

export default function Home() {
  const [view, setView] = useState<'list' | 'focus'>('list');
  const [filteredProfiles, setFilteredProfiles] = useState<Profile[]>(profiles);
  const [location, setLocation] = useState('');
  const [skill, setSkill] = useState('all');

  const skills = [
    'all',
    ...Array.from(new Set(profiles.flatMap((p) => p.skills))),
  ];

  const handleFilter = useCallback(() => {
    let filtered = profiles;
    if (location) {
      filtered = filtered.filter((p) =>
        p.location.toLowerCase().includes(location.toLowerCase())
      );
    }
    if (skill !== 'all') {
      filtered = filtered.filter((p) => p.skills.includes(skill));
    }
    setFilteredProfiles(filtered);
  }, [location, skill]);

  useEffect(() => {
    handleFilter();
  }, [handleFilter]);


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
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-[180px]"
                />
                <SearchableSelect
                  value={skill}
                  onChange={(value) => setSkill(value === skill ? 'all' : value)}
                  options={skills.map(s => ({ value: s, label: s === 'all' ? 'All Skills' : s }))}
                  placeholder="Filter by skill"
                  searchPlaceholder="Search skills..."
                  emptyPlaceholder="No skills found."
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
                  <LayoutGrid className="h-5 w-5" />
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
