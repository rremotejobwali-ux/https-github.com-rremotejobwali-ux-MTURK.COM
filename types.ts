export type UserRole = 'worker' | 'requester';

export type TaskStatus = 'open' | 'assigned' | 'submitted' | 'completed' | 'rejected';

export type TaskCategory = 'Data Entry' | 'Survey' | 'Transcription' | 'Content Creation' | 'Testing' | 'Design' | 'Other';

export interface Task {
  id: string;
  title: string;
  description: string;
  reward: number;
  category: TaskCategory;
  deadline: string; // ISO Date string
  createdAt: string;
  status: TaskStatus;
  requesterId: string; // Simplified for demo (current user is requester)
  workerId?: string; // Assigned worker
  submissionText?: string; // Simple text submission for demo
}

export interface UserState {
  role: UserRole;
  balance: number; // For worker
  wallet: number; // For requester (budget)
  name: string;
}

export const CATEGORIES: TaskCategory[] = [
  'Data Entry',
  'Survey',
  'Transcription',
  'Content Creation',
  'Testing',
  'Design',
  'Other'
];