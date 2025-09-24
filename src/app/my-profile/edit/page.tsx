
'use client';

import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Linkedin, Loader2, Plus, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { importProfileFromLinkedIn } from '@/ai/flows/import-profile-from-linkedin';
import type { Profile } from '@/types';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose
} from '@/components/ui/dialog';


const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email(),
  phone: z.string().min(10, "A valid phone number is required."),
  resume: z.any().refine(files => files?.length == 1, "Resume is required."),
  location: z.string().min(2, "Location is required."),
  summary: z.string().optional(),
  skills: z.array(z.object({ value: z.string() })).optional(),
  experience: z.array(z.object({
    title: z.string(),
    company: z.string(),
    startDate: z.string(),
    endDate: z.string().optional(),
    description: z.string().optional(),
  })).optional(),
  education: z.array(z.object({
    schoolName: z.string(),
    degreeName: z.string(),
    fieldOfStudy: z.string().optional(),
    startDate: z.string(),
    endDate: z.string(),
  })).optional(),
  visibility: z.object({
    hideFromCompanies: z.boolean().default(false),
    hiddenCompanies: z.string().optional(),
    workEmailOnly: z.boolean().default(false),
  })
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function EditProfilePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [importData, setImportData] = useState('');
  const { toast } = useToast();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      location: '',
      summary: '',
      skills: [{ value: '' }],
      experience: [{ title: '', company: '', startDate: '', endDate: '', description: '' }],
      education: [{ schoolName: '', degreeName: '', fieldOfStudy: '', startDate: '', endDate: '' }],
      visibility: {
        hideFromCompanies: false,
        hiddenCompanies: '',
        workEmailOnly: false,
      }
    },
  });

  const { fields: skillFields, append: appendSkill, remove: removeSkill } = useFieldArray({ control: form.control, name: "skills" });
  const { fields: expFields, append: appendExp, remove: removeExp } = useFieldArray({ control: form.control, name: "experience" });
  const { fields: eduFields, append: appendEdu, remove: removeEdu } = useFieldArray({ control: form.control, name: "education" });

  const watchHideFromCompanies = form.watch('visibility.hideFromCompanies');
  const resumeRef = form.register("resume");

  const handleImport = async () => {
    if (!importData) {
      toast({ title: "Import field is empty.", description: "Please paste your profile data.", variant: 'destructive' });
      return;
    }
    setIsLoading(true);
    try {
      const result = await importProfileFromLinkedIn({ linkedinData: importData });
      form.reset({
        name: result.name,
        email: result.email,
        summary: result.summary,
        phone: result.phone || '',
        location: result.location,
        skills: result.skills.map(s => ({ value: s })),
        experience: result.experience.map(e => ({...e, endDate: e.endDate || ''})),
        education: result.education,
      });
      toast({ title: "Import Successful", description: "Your profile has been populated." });
    } catch (error) {
      console.error(error);
      toast({ title: "Import Failed", description: "Could not parse profile data.", variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = (data: ProfileFormValues) => {
    console.log(data);
    toast({ title: "Profile Saved!", description: "Your information has been updated." });
  };

  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold font-headline">Edit Your Profile</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">
              <Linkedin className="mr-2 h-4 w-4" /> Import from LinkedIn
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Import from LinkedIn</DialogTitle>
              <DialogDescription>
                Paste your profile data from LinkedIn to automatically fill the form using AI.
              </DialogDescription>
            </DialogHeader>
            <Textarea
              placeholder="Paste your full profile text here..."
              className="min-h-[200px]"
              value={importData}
              onChange={(e) => setImportData(e.target.value)}
              disabled={isLoading}
            />
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">Cancel</Button>
              </DialogClose>
              <Button onClick={handleImport} disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Import with AI
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <FormField name="name" control={form.control} render={({ field }) => (
                <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField name="email" control={form.control} render={({ field }) => (
                <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField name="phone" control={form.control} render={({ field }) => (
                <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField name="resume" control={form.control} render={({ field }) => (
                <FormItem><FormLabel>Resume (PDF)</FormLabel><FormControl><Input type="file" accept=".pdf" {...resumeRef} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField name="location" control={form.control} render={({ field }) => (
                <FormItem><FormLabel>Location (e.g., City, Country)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField name="summary" control={form.control} render={({ field }) => (
                <FormItem><FormLabel>Summary</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
              )} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Skills</CardTitle></CardHeader>
            <CardContent>
              {skillFields.map((field, index) => (
                <FormField key={field.id} name={`skills.${index}.value`} control={form.control} render={({ field }) => (
                  <FormItem className="flex items-center gap-2 mb-2">
                    <FormControl><Input {...field} placeholder="e.g., TypeScript" /></FormControl>
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeSkill(index)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                  </FormItem>
                )} />
              ))}
              <Button type="button" variant="outline" size="sm" onClick={() => appendSkill({ value: '' })}><Plus className="mr-2 h-4 w-4" /> Add Skill</Button>
            </CardContent>
          </Card>
          
          <Separator />

          <div>
            <h3 className="text-xl font-semibold mb-4">Work Experience</h3>
            {expFields.map((field, index) => (
              <Card key={field.id} className="mb-4">
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField name={`experience.${index}.title`} control={form.control} render={({ field }) => (<FormItem><FormLabel>Title</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name={`experience.${index}.company`} control={form.control} render={({ field }) => (<FormItem><FormLabel>Company</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name={`experience.${index}.startDate`} control={form.control} render={({ field }) => (<FormItem><FormLabel>Start Date</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name={`experience.${index}.endDate`} control={form.control} render={({ field }) => (<FormItem><FormLabel>End Date</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                  </div>
                  <FormField name={`experience.${index}.description`} control={form.control} render={({ field }) => (<FormItem className="mt-4"><FormLabel>Description</FormLabel><FormControl><Textarea {...field} /></FormControl></FormItem>)} />
                  <Button type="button" variant="ghost" size="sm" className="mt-4 text-destructive hover:text-destructive" onClick={() => removeExp(index)}><Trash2 className="mr-2 h-4 w-4" /> Remove Experience</Button>
                </CardContent>
              </Card>
            ))}
            <Button type="button" variant="outline" size="sm" onClick={() => appendExp({ title: '', company: '', startDate: '', endDate: '', description: '' })}><Plus className="mr-2 h-4 w-4" /> Add Experience</Button>
          </div>
          
          <Separator />

           <div>
            <h3 className="text-xl font-semibold mb-4">Education</h3>
            {eduFields.map((field, index) => (
              <Card key={field.id} className="mb-4">
                <CardContent className="pt-6">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField name={`education.${index}.schoolName`} control={form.control} render={({ field }) => (<FormItem><FormLabel>School</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name={`education.${index}.degreeName`} control={form.control} render={({ field }) => (<FormItem><FormLabel>Degree</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name={`education.${index}.fieldOfStudy`} control={form.control} render={({ field }) => (<FormItem><FormLabel>Field of Study</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name={`education.${index}.startDate`} control={form.control} render={({ field }) => (<FormItem><FormLabel>Start Date</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                    <FormField name={`education.${index}.endDate`} control={form.control} render={({ field }) => (<FormItem><FormLabel>End Date</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                   </div>
                  <Button type="button" variant="ghost" size="sm" className="mt-4 text-destructive hover:text-destructive" onClick={() => removeEdu(index)}><Trash2 className="mr-2 h-4 w-4" /> Remove Education</Button>
                </CardContent>
              </Card>
            ))}
            <Button type="button" variant="outline" size="sm" onClick={() => appendEdu({ schoolName: '', degreeName: '', fieldOfStudy: '', startDate: '', endDate: '' })}><Plus className="mr-2 h-4 w-4" /> Add Education</Button>
          </div>

          <Card>
            <CardHeader><CardTitle>Privacy Settings</CardTitle></CardHeader>
            <CardContent className="space-y-6">
                <FormField
                    control={form.control}
                    name="visibility.workEmailOnly"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                                <FormLabel className="text-base">Verified Referrers Only</FormLabel>
                                <FormDescription>
                                    Only users signed in with a verified work email can see your full profile.
                                </FormDescription>
                            </div>
                            <FormControl>
                                <Switch checked={field.value} onCheckedChange={field.onChange} />
                            </FormControl>
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="visibility.hideFromCompanies"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                                <FormLabel className="text-base">Hide from Specific Companies</FormLabel>
                                <FormDescription>
                                    Prevent your profile from being seen by referrers from certain companies.
                                </FormDescription>
                            </div>
                            <FormControl>
                                <Switch checked={field.value} onCheckedChange={field.onChange} />
                            </FormControl>
                        </FormItem>
                    )}
                />
                {watchHideFromCompanies && (
                    <FormField
                        control={form.control}
                        name="visibility.hiddenCompanies"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Companies to Hide From</FormLabel>
                                <FormControl>
                                    <Textarea
                                        {...field}
                                        placeholder="Enter company names, separated by commas (e.g., Acme Inc, Globex Corp)"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                )}
            </CardContent>
          </Card>

          <Button type="submit" size="lg">Save Profile</Button>
        </form>
      </Form>
    </div>
  );

    
    

    