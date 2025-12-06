import React from 'react';
import { usePlatform } from '../context/PlatformContext';
import { Link, useNavigate } from 'react-router-dom';
import TaskCard from '../components/TaskCard';
import { ArrowRight, CheckCircle, Shield, Zap } from 'lucide-react';

const Home: React.FC = () => {
  const { tasks, switchRole } = usePlatform();
  const navigate = useNavigate();

  // Get 3 featured open tasks
  const featuredTasks = tasks
    .filter(t => t.status === 'open')
    .slice(0, 3);

  const handleApply = (id: string) => {
    switchRole('worker');
    navigate('/marketplace');
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200 pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="lg:w-1/2 relative z-10">
            <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
              Micro-tasks. <br />
              <span className="text-indigo-600">Macro earnings.</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-lg">
              TaskHive connects businesses with a global workforce. Get tasks done quickly or earn money in your spare time. 
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => { switchRole('worker'); navigate('/marketplace'); }}
                className="px-8 py-3.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
              >
                Start Earning
              </button>
              <button
                onClick={() => { switchRole('requester'); navigate('/create-task'); }}
                className="px-8 py-3.5 bg-white text-indigo-700 border border-indigo-200 font-semibold rounded-lg hover:bg-indigo-50 transition-colors"
              >
                Post a Task
              </button>
            </div>
          </div>
          
          {/* Decorative visual */}
          <div className="absolute right-0 top-1/2 transform -translate-y-1/2 lg:w-1/2 hidden lg:block">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-50 to-blue-50 rounded-full filter blur-3xl opacity-70 w-96 h-96 mx-auto animate-pulse"></div>
              <img 
                src="https://picsum.photos/600/400" 
                alt="Productivity" 
                className="relative rounded-2xl shadow-2xl border-4 border-white transform rotate-3 hover:rotate-0 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Why choose TaskHive?</h2>
            <p className="mt-4 text-slate-600">Whether you're hiring or working, we've got you covered.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <Zap className="text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Fast Payments</h3>
              <p className="text-slate-600">Workers get paid immediately upon task approval. No high thresholds.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <Shield className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Secure Platform</h3>
              <p className="text-slate-600">We verify all requesters and ensure task quality through our review system.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <CheckCircle className="text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Quality Results</h3>
              <p className="text-slate-600">Requesters can review submissions before paying, ensuring high quality data.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tasks */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Featured Tasks</h2>
              <p className="mt-2 text-slate-600">Jump start your earnings with these available tasks.</p>
            </div>
            <Link to="/marketplace" className="text-indigo-600 font-medium hover:text-indigo-800 flex items-center">
              View All <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {featuredTasks.length > 0 ? (
              featuredTasks.map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onAction={() => handleApply(task.id)}
                  actionLabel="Accept Task" 
                />
              ))
            ) : (
              <div className="col-span-3 text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                <p className="text-slate-500">No open tasks available right now.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;