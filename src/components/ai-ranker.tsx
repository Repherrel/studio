
'use client';

import { useState } from 'react';
import { rankProfilesByPrompt, RankProfilesByPromptOutput } from '@/ai/flows/rank-profiles-by-prompt';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Bot, ChevronDown, ChevronUp, Loader2, Send, Sparkles } from 'lucide-react';
import type { Profile } from '@/types';
import { Badge } from './ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { Separator } from './ui/separator';

interface AiRankerProps {
  profiles: Profile[];
}

function serializeProfile(profile: Profile): string {
  return `
    Profile ID: ${profile.id}
    Name: ${profile.name}
    Headline: ${profile.headline}
    Location: ${profile.location}
    Summary: ${profile.summary}
    Skills: ${profile.skills.join(', ')}
    Experience: ${profile.experience.map(e => `${e.title} at ${e.company} (${e.duration})`).join('; ')}
    Education: ${profile.education.map(e => `${e.degree} from ${e.school}`).join('; ')}
  `;
}

export default function AiRanker({ profiles }: AiRankerProps) {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<RankProfilesByPromptOutput>([]);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleRanking = async () => {
    if (!prompt) {
      toast({ title: 'Prompt is empty', description: 'Please enter a job description or prompt.', variant: 'destructive' });
      return;
    }
    if (profiles.length === 0) {
      toast({ title: 'No profiles to rank', description: 'There are no profiles loaded to be ranked.', variant: 'default' });
      return;
    }
    setIsLoading(true);
    setResults([]);
    try {
      const serializedProfiles = profiles.map(serializeProfile);
      const rankedOutput = await rankProfilesByPrompt({
        prompt: prompt,
        profiles: serializedProfiles,
      });
      rankedOutput.sort((a, b) => a.rank - b.rank);
      setResults(rankedOutput);
      if (!isOpen) {
        setIsOpen(true);
      }
    } catch (error) সদর {
      console.error('AI ranking failed:', error);
      toast({ title: 'Ranking Failed', description: 'The AI could not process your request.', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-20 w-[350px] md:w-[450px]">
      <Collapsible open={isOpen} onOpenChange={setIsOpen} >
        <Card className="glass-card shadow-lg transition-all ease-in-out duration-300">
            <CollapsibleTrigger asChild>
                <div className="cursor-pointer p-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-primary/10 rounded-full border border-primary/20">
                                <Sparkles className="text-primary h-5 w-5" />
                            </div>
                            <div>
                                <h3 className="font-semibold font-headline">AI Profile Ranker</h3>
                                <p className="text-xs text-muted-foreground">
                                    Paste a job description to rank candidates.
                                </p>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            {isOpen ? <ChevronDown className="h-5 w-5" /> : <ChevronUp className="h-5 w-5" />}
                        </Button>
                    </div>
                </div>
            </CollapsibleTrigger>
            <CollapsibleContent>
                <Separator />
                <CardContent className="p-4">
                    <div className="mb-4">
                        <Textarea
                        placeholder="Copy and paste your job description here..."
                        className="min-h-[120px] bg-background/50"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        disabled={isLoading}
                        />
                    </div>
                    <Button onClick={handleRanking} disabled={isLoading} className="w-full mb-4">
                      {isLoading ? (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                          <Send className="mr-2 h-4 w-4" />
                      )}
                      Rank Profiles
                    </Button>
                  
                    <Separator className="mb-4"/>

                    <h4 className="font-semibold text-sm mb-2">Ranked Results</h4>
                    <ScrollArea className="h-[240px]">
                      <div className="pr-4">
                        {isLoading && (
                            <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
                                <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                                <p className="font-semibold">Analyzing Profiles</p>
                                <p className="text-xs">The AI is working its magic...</p>
                            </div>
                        )}
                        {!isLoading && results.length === 0 && (
                            <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
                                <Bot className="h-8 w-8 text-primary mb-4" />
                                <p className="font-semibold">Ready to Rank</p>
                                <p className="text-xs">Results will appear here once you submit a prompt.</p>
                            </div>
                        )}
                        <div className="space-y-3">
                        {results.map((result) => (
                            <div key={result.rank} className="p-3 rounded-lg border bg-secondary/50">
                                <div className="flex items-center gap-3 mb-1">
                                    <Badge className="text-base font-bold">{`#${result.rank}`}</Badge>
                                    <p className="font-semibold truncate text-sm">{result.profile.split('\n')[2]?.replace('Name: ', '').trim()}</p>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    {result.reason}
                                </p>
                            </div>
                        ))}
                        </div>
                      </div>
                    </ScrollArea>
                </CardContent>
            </CollapsibleContent>
        </Card>
      </Collapsible>
    </div>
  );
}
