
import type { User } from '@/types';

// This is a mock database of users. In a real application, you would
// fetch this data from a database like Firestore or a REST API.
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Elena Rodriguez',
    email: 'elena.rodriguez.seeker@example.com',
    role: 'seeker',
    avatarUrl: 'https://images.unsplash.com/photo-1593351799227-75df2026356b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHx3b21hbiUyMHBvcnRyYWl0fGVufDB8fHx8MTc1ODY0MDczOHww&ixlib=rb-4.1.0&q=80&w=1080',
    isSubscribed: true,
  },
  {
    id: '101',
    name: 'Referrer Bob',
    email: 'bob.referrer@company.com',
    role: 'referrer',
    isVerified: true,
    avatarUrl: 'https://i.pravatar.cc/150?u=referrerbob',
  },
  {
    id: '102',
    name: 'Admin Alice',
    email: 'alice.admin@repherrel.com',
    role: 'admin',
    avatarUrl: 'https://i.pravatar.cc/150?u=adminalice',
  }
];
