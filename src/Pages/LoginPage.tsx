import { useState } from 'react';
import { Utensils, Lock, Mail, Phone, User, AlertCircle, Loader } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import loginBackground from '../../loginsignup_image.jpg.png';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, signup, loading, error, clearError } = useAuth();
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const isSignup = authMode === 'signup';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    try {
      if (isSignup) {
        const [firstName, ...rest] = name.trim().split(' ');
        await signup({ email, password, firstName, lastName: rest.join(' ') || undefined, phoneNumber: phone || undefined });
      } else {
        await login({ email, password });
      }
      navigate('/dashboard');
    } catch {
      // error already set by context
    }
  };

  const switchMode = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    clearError();
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-stone-200">
      <img
        src={loginBackground}
        alt="FoodLoop fresh produce"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/10" />

      <section className="relative z-10 flex min-h-screen items-center justify-center px-5 py-8 lg:justify-end lg:px-[6.2vw]">
        <div className="w-full max-w-[330px] rounded-xl border border-white/70 bg-white/95 px-5 pb-5 pt-6 text-center shadow-[0_12px_40px_rgba(20,60,20,0.22)] backdrop-blur-sm sm:max-w-[345px]">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-700 text-white">
              <Utensils className="h-7 w-7" strokeWidth={2.2} />
            </div>
            <div className="text-left">
              <h1 className="text-3xl font-extrabold leading-none tracking-normal text-emerald-800">
                FoodLoop
              </h1>
              <p className="mt-1 text-[10px] font-medium text-gray-600">
                Freshly Cut Chicken, Delivered.
              </p>
            </div>
          </div>

          <div className="mb-3 rounded-full border border-emerald-700/25 bg-gray-100 p-1 shadow-inner">
            <div className="relative grid grid-cols-2">
              <span
                className={`absolute inset-y-0 w-1/2 rounded-full bg-emerald-700 shadow transition-transform duration-300 ${
                  isSignup ? 'translate-x-full' : 'translate-x-0'
                }`}
              />
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`relative z-10 h-9 rounded-full text-sm font-bold transition-colors ${
                  !isSignup ? 'text-white' : 'text-gray-700'
                }`}
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => switchMode('signup')}
                className={`relative z-10 h-9 rounded-full text-sm font-bold transition-colors ${
                  isSignup ? 'text-white' : 'text-gray-700'
                }`}
              >
                Sign Up
              </button>
            </div>
          </div>

          <p className="mb-3 text-[11px] font-medium text-gray-600">
            Welcome to Freshness Delivered, Customized for You!
          </p>

          {error && (
            <div className="mb-3 flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-left">
              <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
              <p className="text-xs text-red-600">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {isSignup && (
              <label className="flex h-10 items-center gap-2 rounded-md border border-gray-300 bg-white px-3 text-gray-500 focus-within:border-emerald-600 focus-within:ring-1 focus-within:ring-emerald-600">
                <User className="h-4 w-4" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                  required
                />
              </label>
            )}

            <label className="flex h-10 items-center gap-2 rounded-md border border-gray-300 bg-white px-3 text-gray-500 focus-within:border-emerald-600 focus-within:ring-1 focus-within:ring-emerald-600">
              <Mail className="h-4 w-4" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                required
              />
            </label>

            {isSignup && (
              <label className="flex h-10 items-center gap-2 rounded-md border border-gray-300 bg-white px-3 text-gray-500 focus-within:border-emerald-600 focus-within:ring-1 focus-within:ring-emerald-600">
                <Phone className="h-4 w-4" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number"
                  className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                />
              </label>
            )}

            <label className="flex h-10 items-center gap-2 rounded-md border border-gray-300 bg-white px-3 text-gray-500 focus-within:border-emerald-600 focus-within:ring-1 focus-within:ring-emerald-600">
              <Lock className="h-4 w-4" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                required
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-emerald-700 text-sm font-extrabold uppercase text-white shadow-[inset_0_-2px_0_rgba(0,0,0,0.20)] transition-colors hover:bg-emerald-800 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <><Loader className="h-4 w-4 animate-spin" /> {isSignup ? 'Creating account…' : 'Signing in…'}</>
              ) : (
                isSignup ? 'Sign Up' : 'Log In'
              )}
            </button>
          </form>

          <div className="mt-4 space-y-2 text-sm text-gray-700">
            <p>
              {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                type="button"
                onClick={() => switchMode(isSignup ? 'login' : 'signup')}
                className="font-extrabold text-emerald-700 hover:underline"
              >
                {isSignup ? 'Log In Here' : 'Sign Up Here'}
              </button>
            </p>
            {!isSignup && (
              <button type="button" className="text-sm hover:text-emerald-700 hover:underline">
                Forgot Password?
              </button>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default LoginPage;
