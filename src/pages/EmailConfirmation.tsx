import { useEffect, useState } from 'react';

import { useNavigate, useSearchParams } from 'react-router-dom';

import { AuthLayout } from '~components/AuthLayout';
import { Button } from '~components/ui/button';
import { useToast } from '~components/ui/use-toast';

export default function EmailConfirmation() {
  const [searchParams] = useSearchParams();
  const [isVerifying, setIsVerifying] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();
  const token = searchParams.get('token');

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        // TODO: Implement actual email verification logic
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsVerifying(false);
        toast({
          title: 'Email verified successfully',
          description: 'You can now log in to your account',
        });
      } catch (error) {
        setIsVerifying(false);
        toast({
          title: 'Verification failed',
          description: 'Invalid or expired verification link',
          variant: 'destructive',
        });
      }
    };

    if (token) {
      verifyEmail();
    } else {
      setIsVerifying(false);
      toast({
        title: 'Invalid verification link',
        description: 'Please request a new verification email',
        variant: 'destructive',
      });
    }
  }, [token, toast]);

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold">Email Verification</h1>
          <p className="text-gray-500">
            {isVerifying
              ? 'Verifying your email address...'
              : 'Email verification complete'}
          </p>
        </div>
        <Button
          onClick={() => navigate('/login')}
          className="w-full"
          disabled={isVerifying}
        >
          {isVerifying ? 'Please wait...' : 'Continue to login'}
        </Button>
      </div>
    </AuthLayout>
  );
}
