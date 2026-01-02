import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Users, CheckSquare, BarChart2, Award, Menu, X, LogOut } from 'lucide-react';
import { loadData, saveData } from './services/dataService';
import { authService } from './services/authService';
import { AppState, AuthUser } from './types';
import { Dashboard } from './components/Dashboard';
import { Employees } from './components/Employees';
import { Tasks } from './components/Tasks';
import { Reviews } from './components/Reviews';
import { Analytics } from './components/Analytics';
import { Auth } from './components/Auth';

type ViewState = 'dashboard' | 'employees' | 'tasks' | 'reviews' | 'analytics';

const App: React.FC = () => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [data, setData] = useState<AppState>(loadData());
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Check for active session on load
  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setIsCheckingAuth(false);
  }, []);

  // Sync state to local storage whenever it changes
  useEffect(() => {
    saveData(data);
  }, [data]);

  const updateData = (newData: Partial<AppState>) => {
    setData(prev => ({ ...prev, ...newData }));
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    setCurrentView('dashboard');
  };

  const NavItem = ({ view, icon, label }: { view: ViewState; icon: React.ReactNode; label: string }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        setIsSidebarOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
        currentView === view 
          ? 'bg-indigo-50 text-indigo-700 font-semibold' 
          : 'text-gray-600 hover:bg-gray-50'
      }`}
    >
      {React.cloneElement(icon as React.ReactElement<{ size?: number }>, { size: 20 })}
      <span>{label}</span>
    </button>
  );

  if (isCheckingAuth) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50"><div className="animate-pulse text-indigo-600 font-medium">Loading PerfTrack...</div></div>;
  }

  if (!user) {
    return <Auth onLogin={setUser} />;
  }

  return (
    <div className="flex h-screen bg-[#FAFAFA] text-gray-800 font-sans overflow-hidden">
      
      {/* Sidebar - Desktop */}
      <aside className={`fixed md:relative z-30 w-64 h-full bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className="h-full flex flex-col p-4">
          <div className="flex items-center gap-3 px-4 py-6 mb-4">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <BarChart2 className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">PerfTrack</h1>
              <p className="text-xs text-gray-500 uppercase tracking-wider truncate max-w-[120px]" title={user.name}>{user.name}</p>
            </div>
          </div>

          <nav className="flex-1 space-y-1">
            <NavItem view="dashboard" icon={<LayoutDashboard />} label="Dashboard" />
            <NavItem view="employees" icon={<Users />} label="Employees" />
            <NavItem view="tasks" icon={<CheckSquare />} label="Tasks" />
            <NavItem view="reviews" icon={<Award />} label="Performance" />
            <NavItem view="analytics" icon={<BarChart2 />} label="Analytics" />
          </nav>

          <div className="pt-4 border-t border-gray-100 mt-auto">
             <button 
               onClick={handleLogout}
               className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
             >
               <LogOut size={20} />
               <span>Logout</span>
             </button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Mobile Header */}
        <div className="md:hidden bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-gray-800">
             <BarChart2 className="text-indigo-600 w-6 h-6" /> PerfTrack
          </div>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-gray-600">
            {isSidebarOpen ? <X /> : <Menu />}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto h-full">
            {currentView === 'dashboard' && <Dashboard data={data} onNavigate={(view) => setCurrentView(view as ViewState)} />}
            {currentView === 'employees' && <Employees data={data} updateData={updateData} />}
            {currentView === 'tasks' && <Tasks data={data} updateData={updateData} />}
            {currentView === 'reviews' && <Reviews data={data} updateData={updateData} />}
            {currentView === 'analytics' && <Analytics data={data} />}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;