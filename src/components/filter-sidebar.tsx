
'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';

export interface FilterProps {
  countries: string[];
  skills: string[];
  country: string;
  skill: string;
  onFilterChange: (type: 'country' | 'skill', value: string) => void;
}

export default function FilterSidebar({
  countries,
  skills,
  country,
  skill,
  onFilterChange,
}: FilterProps) {
  return (
    <div className="w-full h-full p-4 space-y-6 group-data-[collapsible=icon]:hidden">
       <h2 className="text-xl font-bold font-headline tracking-tight">Filters</h2>
        <div className="space-y-4">
            <div>
                <Label htmlFor="country-filter" className="text-sm font-medium">Country</Label>
                <Select value={country} onValueChange={(v) => onFilterChange('country', v)}>
                    <SelectTrigger id="country-filter" className="w-full mt-1">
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
            </div>
            <div>
                 <Label htmlFor="skill-filter" className="text-sm font-medium">Skill</Label>
                <Select value={skill} onValueChange={(v) => onFilterChange('skill', v)}>
                    <SelectTrigger id="skill-filter" className="w-full mt-1">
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
            </div>
        </div>
    </div>
  );
}
