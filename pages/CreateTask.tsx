import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES, TaskCategory } from '../types';
import { Sparkles, Loader2, Info } from 'lucide-react';
import { generateTaskDescription } from '../services/geminiService';

const CreateTask: React.FC = () => {
  const { postTask, user } = usePlatform();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Data Entry' as TaskCategory,
    reward: 1.00,
    deadlineDays: 7
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerateDescription = async () => {
    if (!formData.title) {
      alert("Please enter a title first.");
      return;
    }
    setAiLoading(true);
    const desc = await generateTaskDescription(formData.title, formData.category);
    setFormData(prev => ({ ...prev, description: desc }));
    setAiLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user.wallet < formData.reward) {
      alert("Insufficient funds in wallet.");
      return;
    }
    setLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      postTask({
        title: formData.title,
        description: formData.description,
        category: formData.category,
        reward: Number(formData.reward),
        deadline: new Date(Date.now() + formData.deadlineDays * 86400000).toISOString()
      });
      setLoading(false);
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
        <div className="bg-indigo-600 px-8 py-6">
          <h1 className="text-2xl font-bold text-white">Create New Task</h1>
          <p className="text-indigo-100 mt-1">Fill in the details to post your task to the marketplace.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Task Title</label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Transcribe audio file, Survey about coffee habits"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>

            <div className="col-span-1">
              <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="col-span-1">
              <label className="block text-sm font-medium text-slate-700 mb-1">Reward ($)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">$</span>
                <input
                  type="number"
                  name="reward"
                  min="0.10"
                  step="0.10"
                  required
                  value={formData.reward}
                  onChange={handleChange}
                  className="w-full pl-8 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-slate-700">Description</label>
              <button
                type="button"
                onClick={handleGenerateDescription}
                disabled={aiLoading}
                className="text-xs flex items-center text-indigo-600 hover:text-indigo-800 font-medium disabled:opacity-50"
              >
                {aiLoading ? <Loader2 size={12} className="animate-spin mr-1" /> : <Sparkles size={12} className="mr-1" />}
                {aiLoading ? 'Generating...' : 'Auto-Generate with AI'}
              </button>
            </div>
            <textarea
              name="description"
              required
              rows={6}
              value={formData.description}
              onChange={handleChange}
              placeholder="Detailed instructions for the worker..."
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
             <p className="text-xs text-slate-400 mt-1 flex items-center">
                <Info size={12} className="mr-1" /> 
                Tip: Use the AI button to create a structured description based on your title.
             </p>
          </div>

          <div>
             <label className="block text-sm font-medium text-slate-700 mb-1">Deadline (Days from now)</label>
             <input
                  type="number"
                  name="deadlineDays"
                  min="1"
                  max="30"
                  required
                  value={formData.deadlineDays}
                  onChange={handleChange}
                  className="w-full md:w-1/3 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <div className="text-sm text-slate-500">
               Wallet Balance: <span className="font-bold text-slate-800">${user.wallet.toFixed(2)}</span>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-200 transition-all disabled:opacity-70 flex items-center"
            >
              {loading && <Loader2 size={18} className="animate-spin mr-2" />}
              {loading ? 'Publishing...' : 'Publish Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTask;