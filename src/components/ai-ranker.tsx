'use client';

import { useState } from 'react';
import { rankProfilesByPrompt, RankProfilesByPromptOutput } from '@/ai/flows/rank-profiles-by-prompt';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Bot, ChevronDown, ChevronUp, Loader2, Send } from 'lucide-react';
import type { Profile } from '@/types';
import { Badge } from './ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';

interface AiRankerProps {
  profiles: Profile[];
}

function serializeProfile(profile: Profile): string {
  return `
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
    setIsLoading(true);
    setResults([]);
    try {
      const serializedProfiles = profiles.map(serializeProfile);
      const rankedOutput = await rankProfilesByPrompt({
        prompt: prompt,
        profiles: serializedProfiles,
      });
      // Sort results by rank
      rankedOutput.sort((a, b) => a.rank - b.rank);
      setResults(rankedOutput);
    } catch (error) {
      console.error('AI ranking failed:', error);
      toast({ title: 'Ranking Failed', description: 'The AI could not process your request.', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-20">
      <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-[350px] md:w-[600px]">
        <Card className="glass-card shadow-lg">
            <CollapsibleTrigger asChild>
                <div className="cursor-pointer">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                            <Bot className="text-primary" /> AI Profile Ranker
                            </CardTitle>
                            <CardDescription>
                            Paste a job description to rank profiles.
                            </CardDescription>
                        </div>
                        <Button variant="ghost" size="icon">
                            {isOpen ? <ChevronDown className="h-5 w-5" /> : <ChevronUp className="h-5 w-5" />}
                        </Button>
                    </CardHeader>
                </div>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <Textarea
                      placeholder="e.g., Seeking a senior frontend developer with 5+ years of React and TypeScript experience..."
                      className="mb-2 min-h-[150px]"
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      disabled={isLoading}
                    />
                    <Button onClick={handleRanking} disabled={isLoading} className="w-full">
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Ranking...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" /> Rank Profiles
                        </>
                      )}
                    </Button>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Ranked Results</h4>
                    <ScrollArea className="h-[200px] rounded-md border p-4">
                      {isLoading && (
                        <div className="flex items-center justify-center h-full">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                      )}
                      {!isLoading && results.length === 0 && (
                         <div className="flex items-center justify-center h-full text-sm text-muted-foreground">
                            <p>Results will appear here.</p>
                        </div>
                      )}
                      <div className="space-y-4">
                      {results.map((result, index) => (
                        <div key={index}>
                            <div className="flex items-baseline gap-2">
                                <Badge className="bg-primary/20 text-primary hover:bg-primary/20">{`#${result.rank}`}</Badge>
                                <p className="font-semibold truncate">{result.profile.split('\n')[1]?.replace('Name: ', '').trim()}</p>
                            </div>
                          <p className="text-sm text-muted-foreground mt-1 pl-2 border-l-2 ml-3">
                            {result.reason}
                          </p>
                        </div>
                      ))}
                      </div>
                    </ScrollArea>
                  </div>
                </div>
              </CardContent>
            </CollapsibleContent>
        </Card>
      </Collapsible>
    </div>
  );
}
