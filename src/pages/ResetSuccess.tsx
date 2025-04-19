import { CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { AuthLayout } from '~components/AuthLayout';
import { Button } from '~components/ui/button';

export default function ResetSuccess() {
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <div className="space-y-6 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-green-500" />
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Password Reset Complete</h1>
          <p className="text-gray-500">
            Your password has been successfully reset.
            You can now log in with your new password.
          </p>
        </div>
        <Button onClick={() => navigate('/login')} className="w-full">
          Continue to Login
        </Button>
      </div>
    </AuthLayout>
  );
}
