import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';
import { LogOut, User, Mail, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DashboardComponent() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-black">
      <nav className="bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-yellow-300">
                AuthApp
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-zinc-300 hidden sm:block">
                Welcome, {user?.username}
              </span>
              <Button onClick={logout} className="gap-2 bg-zinc-800 hover:bg-zinc-700 text-yellow-500 border border-zinc-700" size="sm">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-zinc-900 rounded-3xl shadow-lg border border-zinc-800 overflow-hidden"
        >
          <div className="px-6 py-8 sm:p-10 border-b border-zinc-800 bg-zinc-950/50">
            <h2 className="text-2xl font-bold text-white tracking-tight">Dashboard Overview</h2>
            <p className="mt-2 text-sm text-zinc-400">
              Manage your account settings and preferences.
            </p>
          </div>
          
          <div className="px-6 py-8 sm:p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start space-x-4 p-6 bg-zinc-950 rounded-2xl border border-zinc-800 shadow-sm hover:border-yellow-500/50 transition-colors">
                <div className="bg-yellow-500/10 p-3 rounded-xl">
                  <User className="h-6 w-6 text-yellow-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-400">Username</p>
                  <p className="mt-1 text-lg font-semibold text-white">{user?.username}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-6 bg-zinc-950 rounded-2xl border border-zinc-800 shadow-sm hover:border-yellow-500/50 transition-colors">
                <div className="bg-yellow-500/10 p-3 rounded-xl">
                  <Mail className="h-6 w-6 text-yellow-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-400">Email Address</p>
                  <p className="mt-1 text-lg font-semibold text-white">{user?.email}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-6 bg-zinc-950 rounded-2xl border border-zinc-800 shadow-sm hover:border-yellow-500/50 transition-colors">
                <div className="bg-yellow-500/10 p-3 rounded-xl">
                  <Shield className="h-6 w-6 text-yellow-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-400">Role</p>
                  <p className="mt-1 text-lg font-semibold text-white">{user?.role || 'User'}</p>
                  <span className="inline-flex items-center mt-2 px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-500/20 text-yellow-400 border border-yellow-500/20">
                    Active Status
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-center p-6 border-2 border-dashed border-zinc-800 rounded-2xl bg-zinc-950/50 hover:border-yellow-500/30 transition-colors">
                <div className="text-center">
                  <p className="text-sm text-zinc-500">"Dont know what to do now"</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
