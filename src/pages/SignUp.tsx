import React, { useState } from 'react';

import { yupResolver } from '@hookform/resolvers/yup';
import { t } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Eye, EyeOff } from 'lucide-react';
import { FieldValues, useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';

import { AppRoute } from '~common/enums/app/app-route.enum';
import { signUpSchema } from '~common/validation-schemas/sign-up';
import { AuthLayout } from '~components/AuthLayout';
import { Button } from '~components/ui/button';
import { Checkbox } from '~components/ui/checkbox';
import { Input } from '~components/ui/input';
import { Label } from '~components/ui/label';
import { useToast } from '~components/ui/use-toast';
import { useSignUpMutation } from '~store/queries/auth';

const SignUp: React.FC = () => {
  const { _ } = useLingui();
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const { toast } = useToast();

  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors, touchedFields } } = useForm({
    mode: 'all',
    resolver: yupResolver(signUpSchema),
  });

  const [signUp, { isLoading }] = useSignUpMutation();

  const onSubmit = (formData: FieldValues) => {
    signUp({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      termsAndConditions: formData.termsAndConditions,
    }).unwrap()
      .then(() => {
        toast({
          title: 'Registration is successfully completed, you can sign in',
        });
        setTimeout(() => {
          navigate(AppRoute.SIGN_IN);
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
          <h2 className="text-3xl font-bold">Create an account</h2>
          <p className="text-gray-500">Enter your information to get started</p>
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              {...register('name', { required: true })}
              id="name"
              placeholder={_(t`Dr. Jane Smith`)}
              required
              className="w-full"
            />
            {errors.name && touchedFields.name
              && <span className="text-xs text-red-500">{errors.name.message}</span>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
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
            <Label htmlFor="password">Password</Label>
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
          <div className="space-y-2">
            <Label htmlFor="password">Repeat password</Label>
            <div className="relative">
              <Input
                {...register('repeatPassword', { required: true })}
                id="repeatPassword"
                type={showRepeatPassword ? 'text' : 'password'}
                required
                className="w-full pr-10"
              />
              <button
                type="button"
                onClick={() => setShowRepeatPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showRepeatPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.repeatPassword && touchedFields.repeatPassword
              && <span className="text-xs text-red-500">{errors.repeatPassword.message}</span>}
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="terms"
              {...register('termsAndConditions')}
              onCheckedChange={(checked) => {
                const event = {
                  target: {
                    name: 'termsAndConditions',
                    value: checked,
                  },
                };
                register('termsAndConditions').onChange(event);
              }}
            />
            <Label htmlFor="terms" className="text-sm text-gray-600">
              {_(t`I agree to the`)}
              {' '}
              <Link to="/terms" className="text-primary hover:underline">
                {_(t`Terms and Conditions`)}
              </Link>
              {' '}
              {_(t`and`)}
              {' '}
              <Link to="/privacy" className="text-primary hover:underline">
                {_(t`Privacy Policy`)}
              </Link>
            </Label>
          </div>
          <Button
            type="button"
            onClick={handleSubmit(onSubmit)}
            className="w-full"
            disabled={isLoading || !!Object.entries(errors).length}
          >
            {isLoading ? _(t`Creating account...`) : _(t`Create account`)}
          </Button>
        </div>
        <p className="text-center text-sm text-gray-500">
          {_(t`Already have an account?`)}
          {' '}
          <Link to={AppRoute.SIGN_IN} className="text-primary hover:underline">
            {_(t`Sign in`)}
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default SignUp;
