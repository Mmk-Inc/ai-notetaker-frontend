import { useState } from 'react';

import { Link } from 'react-router-dom';

import { AuthLayout } from '~components/AuthLayout';
import { Button } from '~components/ui/button';
import { Input } from '~components/ui/input';
import { Label } from '~components/ui/label';
import { useToast } from '~components/ui/use-toast';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // TODO: Implement actual password reset logic
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: 'Check your email',
      description: 'If an account exists for this email, you will receive password reset instructions.',
    });

    setIsLoading(false);
  };

  return (
    <AuthLayout>
      <div className="space-y-4">
        <div className="space-y-2 text-center">
          <h2 className="text-3xl font-bold">Reset your password</h2>
          <p className="text-gray-500">Enter your email to receive reset instructions</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full"
            />
          </div>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Sending instructions...' : 'Send instructions'}
          </Button>
        </form>
        <div className="text-center">
          <Link to="/login" className="text-sm text-primary hover:underline">
            Back to login
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
