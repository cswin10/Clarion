'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useApp } from '@/lib/store';
import { Mail, Lock, ArrowRight, ArrowLeft, Building2 } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, isAuthenticated, isLoading: appLoading } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated && !appLoading) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, appLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        router.push('/dashboard');
      } else {
        setError('Invalid credentials');
      }
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (appLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#c9a66b] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-[60%] relative overflow-hidden">
        {/* Architectural accents */}
        <div className="absolute top-24 right-24 w-px h-[30vh] bg-gradient-to-b from-[#c9a66b]/30 to-transparent" />
        <div className="absolute bottom-32 left-24 w-[15vw] h-px bg-gradient-to-r from-[#c9a66b]/30 to-transparent" />
        <div className="absolute top-16 left-16 w-12 h-px bg-[#c9a66b]/30" />
        <div className="absolute top-16 left-16 w-px h-12 bg-[#c9a66b]/30" />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-16 lg:px-24">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded bg-[#c9a66b]/10 flex items-center justify-center">
                <Building2 className="w-4 h-4 text-[#c9a66b]" />
              </div>
              <span className="text-lg tracking-[0.15em] font-light">CLARION</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-extralight tracking-tight mb-6">
              Clear decisions
              <br />
              <span className="italic font-normal text-[#c9a66b]">for complex assets</span>
            </h1>
            <div className="w-24 h-px bg-[#333] mb-8" />
            <p className="text-lg text-[#888] font-light max-w-md leading-relaxed">
              AI-powered scenario modelling for asset managers, acquisitions teams, and investment committees.
            </p>
          </div>

          <div className="space-y-8 max-w-md">
            {[
              { title: 'Comprehensive Analysis', description: 'Transform complex property data into actionable investment insights.' },
              { title: 'Scenario Modelling', description: 'Compare multiple development scenarios with automated financial projections.' },
              { title: 'Professional Reports', description: 'Export investor-ready PDF reports with full scenario breakdowns.' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#c9a66b]/10 flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 rounded-full bg-[#c9a66b]" />
                </div>
                <div>
                  <h3 className="text-[#fafafa] font-light mb-1">{item.title}</h3>
                  <p className="text-sm text-[#666] font-light">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-[40%] flex items-center justify-center p-8 lg:p-16">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#888] hover:text-[#c9a66b] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-light">Back to home</span>
          </Link>

          {/* Mobile logo */}
          <div className="lg:hidden mb-12 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-8 rounded bg-[#c9a66b]/10 flex items-center justify-center">
                <Building2 className="w-4 h-4 text-[#c9a66b]" />
              </div>
              <span className="text-lg tracking-[0.15em] font-light">CLARION</span>
            </div>
            <p className="text-[#888] font-light">Clear decisions for complex assets.</p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-light text-[#fafafa] tracking-tight mb-2">
              Welcome back
            </h2>
            <p className="text-[#888] font-light">
              Sign in to access your projects
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftAddon={<Mail className="w-4 h-4" />}
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              leftAddon={<Lock className="w-4 h-4" />}
              required
            />

            {error && (
              <div className="p-3 rounded-lg bg-danger/10 border border-danger/30 text-danger text-sm">
                {error}
              </div>
            )}

            <Button
              type="submit"
              fullWidth
              size="lg"
              isLoading={isLoading}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Sign In
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-[#1a1a1a]">
            <p className="text-sm text-[#555] text-center font-light">
              Demo mode: Enter any email and password to sign in
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
