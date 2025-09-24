import type { User } from '@/types';

export const mockUsers: User[] = [
  {
    id: 1,
    name: 'Sarah (Job Seeker)',
    email: 'sarah.seeker@example.com',
    role: 'seeker',
    profileId: 1,
    avatarUrl: 'https://picsum.photos/seed/1/200/200',
  },
  {
    id: 2,
    name: 'Mike (Referrer)',
    email: 'mike.referrer@example.com',
    role: 'referrer',
    isVerified: false,
    avatarUrl: 'https://picsum.photos/seed/person2/200/200',
  },
  {
    id: 3,
    name: 'Veronica (Verified Referrer)',
    email: 'veronica.verified@acme.com',
    role: 'referrer',
    isVerified: true,
    avatarUrl: 'https://picsum.photos/seed/person3/200/200',
  },
  {
    id: 4,
    name: 'Adam (Admin)',
    email: 'adam.admin@repherrel.com',
    role: 'admin',
    avatarUrl: 'https://picsum.photos/seed/person4/200/200',
  },
];
