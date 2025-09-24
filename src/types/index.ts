export type User = {
  id: number;
  name: string;
  email: string;
  role: 'seeker' | 'referrer' | 'admin';
  isVerified?: boolean;
  profileId?: number;
  avatarUrl?: string;
};

export type Experience = {
  title: string;
  company: string;
  duration: string;
  description: string;
};

export type Education = {
  school: string;
  degree: string;
  field: string;
  duration: string;
};

export type Profile = {
  id: number;
  name: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  country: string;
  avatarUrl: string;
  resumeUrl: string;
  summary: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
};
