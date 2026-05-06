import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';

export default function RegisterUi() {
  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [globalError, setGlobalError] = useState('');

  const password = watch('password');

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      setGlobalError('');
      const payload = {
        username: data.username,
        email: data.email,
        password: data.password,
        role: "USER"
      };
      await registerUser(payload);
      navigate('/login', { state: { message: 'Registration successful! Please login.' } });
    } catch (error) {
      setGlobalError(error.message || 'Failed to register. Please try again.');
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
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-600 to-yellow-400 shadow-lg transform -skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-3xl"></div>
        <div className="relative bg-zinc-900 backdrop-blur-xl shadow-xl sm:rounded-3xl px-4 py-10 sm:p-12 border border-zinc-800">
          
          <div className="max-w-md mx-auto">
            <div className="text-center mb-10">
              <h1 className="text-3xl font-bold text-white tracking-tight">Create an account</h1>
              <p className="text-zinc-400 mt-2 text-sm">Join us and experience the best.</p>
            </div>

            {globalError && (
              <div className="mb-6 p-4 bg-red-900/50 backdrop-blur-sm border border-red-800 rounded-xl text-red-400 text-sm text-center">
                {globalError}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="[&>label]:text-zinc-300">
                <Input
                  label="Username"
                  type="text"
                  placeholder="johndoe123"
                  error={errors.username?.message}
                  {...register('username', { 
                    required: 'Username is required',
                    minLength: { value: 3, message: 'Username must be at least 3 characters' }
                  })}
                  className="bg-zinc-800 text-white border-zinc-700 focus-visible:ring-yellow-500 placeholder:text-zinc-500"
                />
              </div>

              <div className="[&>label]:text-zinc-300">
                <Input
                  label="Email"
                  type="email"
                  placeholder="john@example.com"
                  error={errors.email?.message}
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address"
                    }
                  })}
                  className="bg-zinc-800 text-white border-zinc-700 focus-visible:ring-yellow-500 placeholder:text-zinc-500"
                />
              </div>

              <div className="[&>label]:text-zinc-300">
                <Input
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  error={errors.password?.message}
                  {...register('password', { 
                    required: 'Password is required',
                    minLength: { value: 6, message: 'Password must be at least 6 characters' }
                  })}
                  className="bg-zinc-800 text-white border-zinc-700 focus-visible:ring-yellow-500 placeholder:text-zinc-500"
                />
              </div>

              <div className="[&>label]:text-zinc-300">
                <Input
                  label="Confirm Password"
                  type="password"
                  placeholder="••••••••"
                  error={errors.confirmPassword?.message}
                  {...register('confirmPassword', { 
                    required: 'Please confirm your password',
                    validate: value => value === password || "The passwords do not match"
                  })}
                  className="bg-zinc-800 text-white border-zinc-700 focus-visible:ring-yellow-500 placeholder:text-zinc-500"
                />
              </div>

              <Button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold border-none !focus:ring-yellow-500 shadow-lg shadow-yellow-500/20 mt-2" isLoading={isLoading}>
                Create Account
              </Button>
            </form>

            <div className="mt-8 text-center text-sm text-zinc-400">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-yellow-500 hover:text-yellow-400 transition-colors">
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
