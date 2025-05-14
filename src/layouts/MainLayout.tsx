import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ModeToggle } from '@/components/mode-toggle';

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between px-4">
          <nav className="flex items-center space-x-6">
            <Link to="/" className="text-xl font-bold">
              AI Notetaker
            </Link>
            <Link to="/notes" className="text-sm font-medium">
              Notes
            </Link>
            <Link to="/transcribe" className="text-sm font-medium">
              Transcribe
            </Link>
          </nav>
          <div className="flex items-center space-x-4">
            <ModeToggle />
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  );
} 