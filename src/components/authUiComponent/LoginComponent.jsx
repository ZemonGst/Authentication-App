import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';

export default function LoginComponent() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [globalError, setGlobalError] = useState('');

  const from = location.state?.from?.pathname || '/dashboard';

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      setGlobalError('');
      await login(data);
      navigate(from, { replace: true });
    } catch (error) {
      setGlobalError(error.message || 'Failed to login. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col justify-center relative overflow-hidden sm:py-12">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-20 [mask-image:linear-gradient(180deg,black,rgba(0,0,0,0))]"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative py-3 sm:max-w-md sm:mx-auto w-full px-4 sm:px-0"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-600 shadow-lg transform -skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-3xl"></div>
        <div className="relative bg-zinc-900 backdrop-blur-xl shadow-xl sm:rounded-3xl px-4 py-10 sm:p-12 border border-zinc-800">
          
          <div className="max-w-md mx-auto">
            <div className="text-center mb-10">
              <h1 className="text-3xl font-bold text-white tracking-tight">Welcome back</h1>
              <p className="text-zinc-400 mt-2 text-sm">Please enter your details to sign in.</p>
            </div>

            {location.state?.message && (
              <div className="mb-6 p-4 bg-emerald-900/50 backdrop-blur-sm border border-emerald-800 rounded-xl text-emerald-400 text-sm text-center">
                {location.state.message}
              </div>
            )}

            {globalError && (
              <div className="mb-6 p-4 bg-red-900/50 backdrop-blur-sm border border-red-800 rounded-xl text-red-400 text-sm text-center">
                {globalError}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="[&>label]:text-zinc-300">
                <Input
                  label="Username"
                  type="text"
                  placeholder="Enter your username"
                  error={errors.username?.message}
                  {...register('username', { required: 'Username is required' })}
                  className="bg-zinc-800 text-white border-zinc-700 focus-visible:ring-yellow-500 placeholder:text-zinc-500"
                />
              </div>

              <div className="[&>label]:text-zinc-300">
                <Input
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  error={errors.password?.message}
                  {...register('password', { required: 'Password is required' })}
                  className="bg-zinc-800 text-white border-zinc-700 focus-visible:ring-yellow-500 placeholder:text-zinc-500"
                />
              </div>

              <div className="flex items-center justify-between mt-4 mb-6">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 rounded border-zinc-700 bg-zinc-800 text-yellow-500 focus:ring-yellow-500"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-zinc-300">
                    Remember me
                  </label>
                </div>

                <div className="text-sm">
                  <a href="#" className="font-medium text-yellow-500 hover:text-yellow-400">
                    Forgot password?
                  </a>
                </div>
              </div>

              <Button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold border-none !focus:ring-yellow-500 shadow-lg shadow-yellow-500/20" isLoading={isLoading}>
                Sign in
              </Button>
            </form>

            <div className="mt-8 text-center text-sm text-zinc-400">
              Don't have an account?{' '}
              <Link to="/register" className="font-semibold text-yellow-500 hover:text-yellow-400 transition-colors">
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
