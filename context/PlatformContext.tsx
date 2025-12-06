import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Task, UserState, UserRole, TaskCategory } from '../types';

interface PlatformContextType {
  user: UserState;
  tasks: Task[];
  switchRole: (role: UserRole) => void;
  postTask: (task: Omit<Task, 'id' | 'createdAt' | 'status' | 'requesterId'>) => void;
  acceptTask: (taskId: string) => void;
  submitTask: (taskId: string, submissionText: string) => void;
  reviewTask: (taskId: string, approved: boolean) => void;
  resetData: () => void;
}

const PlatformContext = createContext<PlatformContextType | undefined>(undefined);

// Initial Mock Data
const INITIAL_TASKS: Task[] = [
  {
    id: 't-1',
    title: 'Transcribe 5-minute Interview',
    description: 'Listen to the attached audio file (link provided in instructions) and transcribe the conversation verbatim. Identify speakers as Speaker A and Speaker B.',
    reward: 5.00,
    category: 'Transcription',
    deadline: new Date(Date.now() + 86400000 * 2).toISOString(),
    createdAt: new Date().toISOString(),
    status: 'open',
    requesterId: 'demo-requester'
  },
  {
    id: 't-2',
    title: 'Categorize Grocery Receipts',
    description: 'View 10 images of receipts and extract the total amount and date. Enter the data into the provided form fields.',
    reward: 1.50,
    category: 'Data Entry',
    deadline: new Date(Date.now() + 86400000).toISOString(),
    createdAt: new Date().toISOString(),
    status: 'open',
    requesterId: 'demo-requester'
  },
  {
    id: 't-3',
    title: 'Website UX Survey',
    description: 'Visit our new landing page and answer 5 questions about your first impressions. Must provide detailed feedback.',
    reward: 3.00,
    category: 'Survey',
    deadline: new Date(Date.now() + 43200000).toISOString(),
    createdAt: new Date().toISOString(),
    status: 'assigned',
    requesterId: 'demo-requester',
    workerId: 'current-user'
  }
];

const INITIAL_USER: UserState = {
  role: 'worker',
  balance: 12.50,
  wallet: 100.00,
  name: 'Alex Doe'
};

export const PlatformProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load from local storage or use initial
  const [user, setUser] = useState<UserState>(() => {
    const saved = localStorage.getItem('taskhive_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('taskhive_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  // Persist changes
  useEffect(() => {
    localStorage.setItem('taskhive_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('taskhive_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const switchRole = (role: UserRole) => {
    setUser(prev => ({ ...prev, role }));
  };

  const postTask = (newTask: Omit<Task, 'id' | 'createdAt' | 'status' | 'requesterId'>) => {
    const task: Task = {
      ...newTask,
      id: `t-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'open',
      requesterId: 'current-user', // In a real app, this would be the actual user ID
    };
    setTasks(prev => [task, ...prev]);
    // Deduct from wallet (mock logic)
    setUser(prev => ({ ...prev, wallet: prev.wallet - task.reward }));
  };

  const acceptTask = (taskId: string) => {
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, status: 'assigned', workerId: 'current-user' } : t
    ));
  };

  const submitTask = (taskId: string, submissionText: string) => {
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, status: 'submitted', submissionText } : t
    ));
  };

  const reviewTask = (taskId: string, approved: boolean) => {
    setTasks(prev => prev.map(t => {
      if (t.id !== taskId) return t;
      return { ...t, status: approved ? 'completed' : 'rejected' };
    }));

    if (approved) {
      const task = tasks.find(t => t.id === taskId);
      if (task && task.workerId === 'current-user') {
        setUser(prev => ({ ...prev, balance: prev.balance + task.reward }));
      }
    }
  };

  const resetData = () => {
    setUser(INITIAL_USER);
    setTasks(INITIAL_TASKS);
  };

  return (
    <PlatformContext.Provider value={{
      user,
      tasks,
      switchRole,
      postTask,
      acceptTask,
      submitTask,
      reviewTask,
      resetData
    }}>
      {children}
    </PlatformContext.Provider>
  );
};

export const usePlatform = () => {
  const context = useContext(PlatformContext);
  if (context === undefined) {
    throw new Error('usePlatform must be used within a PlatformProvider');
  }
  return context;
};