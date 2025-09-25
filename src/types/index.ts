
export type User = {
  id: string; // Firebase UID
  name: string;
  email: string;
  role: 'seeker' | 'referrer' | 'admin';
  isVerified?: boolean;
  avatarUrl?: string;
  isSubscribed?: boolean;
};

export type Experience = {
  title: string;
  company: string;
  startDate?: string;
  endDate?: string;
  duration?: string;
  description?: string;
};

export type Education = {
  school: string;
  degree: string;
  field?: string;
  startDate?: string;
  endDate?: string;
  duration?: string;
};

export type Profile = {
  id: string; // Corresponds to Firebase UID
  name: string;
  headline?: string;
  email: string;
  phone?: string;
  location: string;
  country?: string;
  avatarUrl?: string;
  resumeUrl?: string;
  summary?: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
  visibility: {
    hideFromCompanies: boolean;
    hiddenCompanies?: string;
    workEmailOnly: boolean;
    isSubscribed: boolean;
  };
};
