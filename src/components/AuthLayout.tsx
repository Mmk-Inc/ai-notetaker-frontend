import React from 'react';

import { cn } from '~lib/utils';

interface AuthLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function AuthLayout({ children, className }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="h-16 flex items-center px-6 border-b">
        <h1 className="text-2xl font-bold text-primary-700">SaySoft</h1>
      </div>
      <main className={cn('flex-1 flex items-center justify-center p-6', className)}>
        <div className="w-full max-w-md space-y-6 animate-fadeIn">
          {children}
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-gray-500">
        ©
        {' '}
        {new Date().getFullYear()}
        {' '}
        SaySoft. All rights reserved.
      </footer>
    </div>
  );
}
