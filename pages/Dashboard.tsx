import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';
import { CheckCircle, Clock, XCircle, DollarSign, ExternalLink } from 'lucide-react';
import { Task } from '../types';

const Dashboard: React.FC = () => {
  const { user, tasks, submitTask, reviewTask } = usePlatform();
  const [activeTab, setActiveTab] = useState<'active' | 'history'>('active');

  // --- WORKER LOGIC ---
  if (user.role === 'worker') {
    const myTasks = tasks.filter(t => t.workerId === 'current-user');
    const activeTasks = myTasks.filter(t => t.status === 'assigned');
    const historyTasks = myTasks.filter(t => ['submitted', 'completed', 'rejected'].includes(t.status));

    const totalEarned = myTasks.filter(t => t.status === 'completed').reduce((sum, t) => sum + t.reward, 0);
    const pendingAmount = myTasks.filter(t => ['assigned', 'submitted'].includes(t.status)).reduce((sum, t) => sum + t.reward, 0);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Worker Dashboard</h1>
        
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-sm font-medium">Total Earnings</p>
            <p className="text-3xl font-bold text-green-600 mt-2">${totalEarned.toFixed(2)}</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-sm font-medium">Pending Earnings</p>
            <p className="text-3xl font-bold text-yellow-600 mt-2">${pendingAmount.toFixed(2)}</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-sm font-medium">Tasks Completed</p>
            <p className="text-3xl font-bold text-indigo-600 mt-2">
              {myTasks.filter(t => t.status === 'completed').length}
              <span className="text-sm font-normal text-slate-400 ml-2">/ {myTasks.length} total</span>
            </p>
          </div>
        </div>

        {/* Task List */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex border-b border-slate-200">
            <button
              onClick={() => setActiveTab('active')}
              className={`px-6 py-4 text-sm font-medium ${activeTab === 'active' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Active Tasks ({activeTasks.length})
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-6 py-4 text-sm font-medium ${activeTab === 'history' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              History ({historyTasks.length})
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {(activeTab === 'active' ? activeTasks : historyTasks).length === 0 ? (
               <div className="p-12 text-center text-slate-500">
                 No tasks in this category.
               </div>
            ) : (
              (activeTab === 'active' ? activeTasks : historyTasks).map(task => (
                <WorkerTaskRow key={task.id} task={task} onSubmit={submitTask} />
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- REQUESTER LOGIC ---
  const myPostedTasks = tasks.filter(t => t.requesterId === 'current-user' || t.requesterId === 'demo-requester');
  const needsReview = myPostedTasks.filter(t => t.status === 'submitted');
  const otherTasks = myPostedTasks.filter(t => t.status !== 'submitted');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Requester Dashboard</h1>
        <div className="bg-slate-100 px-4 py-2 rounded-lg text-sm font-semibold text-slate-700">
          Wallet: ${user.wallet.toFixed(2)}
        </div>
      </div>

      {/* Review Section */}
      {needsReview.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
            <Clock className="w-5 h-5 mr-2 text-yellow-500" />
            Needs Review ({needsReview.length})
          </h2>
          <div className="space-y-4">
            {needsReview.map(task => (
              <div key={task.id} className="bg-white p-6 rounded-xl border-l-4 border-yellow-400 shadow-sm border-t border-r border-b border-slate-200">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg">{task.title}</h3>
                    <p className="text-sm text-slate-500">Submitted by Worker ID: {task.workerId}</p>
                  </div>
                  <span className="font-bold text-green-700">${task.reward.toFixed(2)}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg mb-4">
                  <p className="text-xs text-slate-400 uppercase font-bold mb-1">Submission Content:</p>
                  <p className="text-slate-800">{task.submissionText}</p>
                </div>
                <div className="flex space-x-3 justify-end">
                  <button
                    onClick={() => reviewTask(task.id, false)}
                    className="px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg font-medium text-sm transition-colors"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => reviewTask(task.id, true)}
                    className="px-4 py-2 text-white bg-green-600 hover:bg-green-700 rounded-lg font-medium text-sm transition-colors shadow-sm"
                  >
                    Approve & Pay
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All Tasks List */}
      <h2 className="text-xl font-bold text-slate-800 mb-4">All Posted Tasks</h2>
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Reward</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {myPostedTasks.length === 0 ? (
                <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-slate-500">You haven't posted any tasks yet.</td>
                </tr>
            ) : (
                myPostedTasks.map(task => (
                <tr key={task.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{task.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                        ${task.status === 'open' ? 'bg-green-100 text-green-800' : 
                        task.status === 'completed' ? 'bg-indigo-100 text-indigo-800' :
                        task.status === 'submitted' ? 'bg-yellow-100 text-yellow-800' : 'bg-slate-100 text-slate-800'}`}>
                        {task.status.toUpperCase()}
                    </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">${task.reward.toFixed(2)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{new Date(task.createdAt).toLocaleDateString()}</td>
                </tr>
                ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const WorkerTaskRow: React.FC<{ task: Task; onSubmit: (id: string, text: string) => void }> = ({ task, onSubmit }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [text, setText] = useState('');

  if (task.status === 'assigned' && isSubmitting) {
    return (
      <div className="p-6 bg-slate-50 animate-in fade-in slide-in-from-top-2">
        <h4 className="font-bold mb-2">Submit Work: {task.title}</h4>
        <p className="text-sm text-slate-600 mb-3">{task.description}</p>
        <textarea
          className="w-full p-3 border border-slate-300 rounded-lg mb-3 focus:ring-2 focus:ring-indigo-500 outline-none"
          rows={4}
          placeholder="Enter your work result here (e.g., text, link to file, etc.)"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="flex justify-end space-x-2">
          <button onClick={() => setIsSubmitting(false)} className="px-3 py-2 text-slate-600 hover:text-slate-800">Cancel</button>
          <button 
            onClick={() => { onSubmit(task.id, text); setIsSubmitting(false); }}
            disabled={!text.trim()}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
          >
            Submit Work
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
      <div>
        <h3 className="text-lg font-medium text-slate-900">{task.title}</h3>
        <p className="text-sm text-slate-500 mb-1">{task.category} • Due: {new Date(task.deadline).toLocaleDateString()}</p>
        {task.status === 'rejected' && <p className="text-xs text-red-600 font-bold">Submission Rejected</p>}
        {task.status === 'completed' && <p className="text-xs text-indigo-600 font-bold">Payment Received</p>}
      </div>
      <div className="flex items-center space-x-4">
        <span className="font-bold text-slate-700">${task.reward.toFixed(2)}</span>
        {task.status === 'assigned' && (
          <button 
            onClick={() => setIsSubmitting(true)}
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 shadow-sm"
          >
            Submit
          </button>
        )}
         {['submitted', 'completed', 'rejected'].includes(task.status) && (
            <div className={`p-2 rounded-full ${
                task.status === 'completed' ? 'bg-green-100 text-green-600' : 
                task.status === 'rejected' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
            }`}>
                {task.status === 'completed' ? <CheckCircle size={20} /> : 
                 task.status === 'rejected' ? <XCircle size={20} /> : <Clock size={20} />}
            </div>
         )}
      </div>
    </div>
  );
}

export default Dashboard;