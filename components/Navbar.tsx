import React from 'react';
import { usePlatform } from '../context/PlatformContext';
import { LayoutDashboard, PlusCircle, Briefcase, Coins, Menu, X, Wallet, LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const { user, switchRole, resetData } = usePlatform();
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const isRequester = user.role === 'requester';

  const NavLink: React.FC<{ to: string; icon: React.ReactNode; label: string }> = ({ to, icon, label }) => {
    const isActive = location.pathname === to;
    return (
      <Link
        to={to}
        onClick={() => setIsOpen(false)}
        className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
          isActive 
            ? 'bg-indigo-100 text-indigo-700' 
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        }`}
      >
        {icon}
        <span>{label}</span>
      </Link>
    );
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">TaskHive</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-4">
            <NavLink to="/" icon={<LayoutDashboard size={18} />} label="Home" />
            {isRequester ? (
              <>
                <NavLink to="/create-task" icon={<PlusCircle size={18} />} label="Post Task" />
                <NavLink to="/dashboard" icon={<Briefcase size={18} />} label="My Tasks" />
              </>
            ) : (
              <>
                <NavLink to="/marketplace" icon={<Briefcase size={18} />} label="Marketplace" />
                <NavLink to="/dashboard" icon={<LayoutDashboard size={18} />} label="Dashboard" />
              </>
            )}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <div className="flex flex-col items-end mr-4">
              <span className="text-xs text-slate-500 uppercase font-semibold tracking-wider">
                {user.role} View
              </span>
              <div className="flex items-center text-sm font-bold text-slate-800">
                {isRequester ? <Wallet className="w-4 h-4 mr-1 text-slate-400" /> : <Coins className="w-4 h-4 mr-1 text-yellow-500" />}
                ${isRequester ? user.wallet.toFixed(2) : user.balance.toFixed(2)}
              </div>
            </div>
            
            <button
              onClick={() => switchRole(isRequester ? 'worker' : 'requester')}
              className="text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded-lg transition-colors"
            >
              Switch to {isRequester ? 'Worker' : 'Requester'}
            </button>
             <button
              onClick={resetData}
              title="Reset Demo Data"
              className="text-slate-400 hover:text-red-500 transition-colors"
            >
              <LogOut size={18} />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
             <NavLink to="/" icon={<LayoutDashboard size={18} />} label="Home" />
            {isRequester ? (
              <>
                <NavLink to="/create-task" icon={<PlusCircle size={18} />} label="Post Task" />
                <NavLink to="/dashboard" icon={<Briefcase size={18} />} label="Manage Tasks" />
              </>
            ) : (
              <>
                <NavLink to="/marketplace" icon={<Briefcase size={18} />} label="Find Work" />
                <NavLink to="/dashboard" icon={<LayoutDashboard size={18} />} label="My Dashboard" />
              </>
            )}
             <div className="border-t border-slate-100 pt-3 mt-3">
                <button
                  onClick={() => {
                    switchRole(isRequester ? 'worker' : 'requester');
                    setIsOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                >
                  Switch Role
                </button>
             </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;