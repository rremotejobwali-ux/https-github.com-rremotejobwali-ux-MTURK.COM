import React from 'react';
import { Task } from '../types';
import { Clock, DollarSign, Tag, CheckCircle, ArrowRight } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onAction: () => void;
  actionLabel: string;
  variant?: 'default' | 'compact';
  disabled?: boolean;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onAction, actionLabel, variant = 'default', disabled = false }) => {
  const isExpired = new Date(task.deadline) < new Date();
  
  const statusColors = {
    open: 'bg-green-100 text-green-700 border-green-200',
    assigned: 'bg-blue-100 text-blue-700 border-blue-200',
    submitted: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    completed: 'bg-purple-100 text-purple-700 border-purple-200',
    rejected: 'bg-red-100 text-red-700 border-red-200'
  };

  return (
    <div className={`bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col h-full ${disabled ? 'opacity-75' : ''}`}>
      <div className="p-5 flex-1">
        <div className="flex justify-between items-start mb-3">
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusColors[task.status]}`}>
            {task.status.toUpperCase()}
          </span>
          <span className="text-slate-500 text-xs flex items-center">
            <Tag size={12} className="mr-1" /> {task.category}
          </span>
        </div>
        
        <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">{task.title}</h3>
        
        {variant === 'default' && (
          <p className="text-slate-600 text-sm mb-4 line-clamp-3">
            {task.description}
          </p>
        )}
        
        <div className="flex items-center space-x-4 text-sm text-slate-500 mt-auto">
          <div className="flex items-center text-green-700 font-bold bg-green-50 px-2 py-1 rounded">
            <DollarSign size={14} className="mr-0.5" />
            {task.reward.toFixed(2)}
          </div>
          <div className="flex items-center">
            <Clock size={14} className="mr-1" />
            {isExpired ? 'Expired' : new Date(task.deadline).toLocaleDateString()}
          </div>
        </div>
      </div>

      <div className="px-5 py-4 bg-slate-50 border-t border-slate-100 rounded-b-xl">
        <button
          onClick={onAction}
          disabled={disabled}
          className={`w-full flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            disabled
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
              : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm'
          }`}
        >
          {actionLabel}
          {!disabled && <ArrowRight size={16} className="ml-1.5" />}
        </button>
      </div>
    </div>
  );
};

export default TaskCard;