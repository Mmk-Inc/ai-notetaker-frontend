import React, { useState } from 'react';
import { useDispatch } from 'react-redux';

import { yupResolver } from '@hookform/resolvers/yup';
import { t } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Eye, EyeOff } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';

import { AppRoute, StorageKey } from '~common/enums/enums';
import { SignInRequestData, SignInResponseData } from '~common/types/auth';
import { signInSchema } from '~common/validation-schemas/sign-in';
import { AuthLayout } from '~components/AuthLayout';
import { Button } from '~components/ui/button';
import { Input } from '~components/ui/input';
import { Label } from '~components/ui/label';
import { useToast } from '~components/ui/use-toast';
import { setCredentials } from '~store/auth/slice';
import { api } from '~store/queries';
import { useSignInMutation } from '~store/queries/auth';

const Login: React.FC = () => {
  const { _ } = useLingui();
  const [showPassword, setShowPassword] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [signIn, { isLoading }] = useSignInMutation();

  const {
    register, handleSubmit, formState: { errors, touchedFields },
  } = useForm({
    mode: 'all',
    resolver: yupResolver(signInSchema()),
  });

  const onSubmit = ({ email, password }: SignInRequestData): void => {
    const user = {
      email,
      password,
    };

    signIn(user)
      .unwrap()
      .then(({ accessToken, refreshToken }: SignInResponseData) => {
        localStorage.setItem(StorageKey.ACCESS_TOKEN, accessToken);
        localStorage.setItem(StorageKey.REFRESH_TOKEN, refreshToken);
        dispatch(setCredentials({ accessToken, refreshToken }));
        dispatch(api.util.invalidateTags(['User']));
        toast({
          title: 'Success!',
          description: 'You have successfully logged in.',
        });
        setTimeout(() => {
          navigate(AppRoute.ROOT);
        }, 200);
      })
      .catch((e) => {
        console.log(e);
        toast({
          title: 'Error!',
          description: 'Something went wrong...',
        });
      });
  };

  return (
    <AuthLayout>
      <div className="space-y-4">
        <div className="space-y-2 text-center">
          <h2 className="text-3xl font-bold">{_(t`Welcome back`)}</h2>
          <p className="text-gray-500">{_(t`Enter your credentials to access your account`)}</p>
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">{_(t`Email`)}</Label>
            <Input
              {...register('email', { required: true })}
              id="email"
              required
              placeholder={_(t`name@example.com`)}
              className="w-full pr-10"
            />
            {errors.email && touchedFields.email
              && <span className="text-xs text-red-500">{errors.email.message}</span>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">{_(t`Password`)}</Label>
            <div className="relative">
              <Input
                {...register('password', { required: true })}
                id="password"
                type={showPassword ? 'text' : 'password'}
                required
                className="w-full pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.password && touchedFields.password
              && <span className="text-xs text-red-500">{errors.password.message}</span>}
          </div>
          <Button type="button" onClick={handleSubmit(onSubmit)} className="w-full" disabled={isLoading}>
            {isLoading ? _(t`Signing in...`) : _(t`Sign in`)}
          </Button>
        </div>
        <div className="space-y-4 text-center text-sm">
          <Link to="/forgot-password" className="text-primary hover:underline block">
            {_(t`Forgot your password?`)}
          </Link>
          <p className="text-gray-500">
            {_(t`Don't have an account?`)}
            {' '}
            <Link to="/signup" className="text-primary hover:underline">
              {_(t`Sign up`)}
            </Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Login;
