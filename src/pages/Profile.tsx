import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';

import { UpdateUserData } from '~common/types/auth';
import { Button } from '~components/ui/button';
import {
  Card, CardContent, CardHeader, CardTitle,
} from '~components/ui/card';
import { Input } from '~components/ui/input';
import { Label } from '~components/ui/label';
import { useToast } from '~hooks/useToast';
import { useGetUserQuery, useUpdateUserMutation } from '~store/queries/user';

const Profile = () => {
  const { toast } = useToast();

  const { data: user } = useGetUserQuery();
  const [updateUser] = useUpdateUserMutation();

  const { register, handleSubmit, formState: { isDirty } } = useForm({
    values: {
      name: user?.name || '',
      email: user?.email || '',
    },
  });

  const onSubmit = async ({ name }: UpdateUserData) => {
    await updateUser({ name });
    toast({
      title: 'Success',
      description: 'Profile updated successfully',
    });
  };

  const handleDeleteProfile = () => {
    // TODO: Implement actual profile deletion logic
    if (window.confirm('Are you sure you want to delete your profile? This action cannot be undone.')) {
      toast({
        title: 'Profile Deleted',
        description: 'Your profile has been successfully deleted',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="container max-w-2xl mx-auto py-8">
      <Card className="mt-16">
        <CardHeader>
          <CardTitle>Profile Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                {...register('name', { required: true })}
                id="name"
                placeholder="Your name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                {...register('email', { required: true })}
                id="email"
                type="email"
                placeholder="Your email"
                disabled
              />
            </div>
            <div className="flex flex-col justify-between items-center w-full gap-4">
              <Button
                type="submit"
                disabled={!isDirty}
                onClick={handleSubmit(onSubmit)}
                className="w-full"
              >
                Update Profile
              </Button>
              <Link to="/change-password" className="w-full">
                <Button variant="outline" className="w-full">Change Password</Button>
              </Link>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t">
            <Button
              variant="destructive"
              onClick={handleDeleteProfile}
              className="w-full"
            >
              Delete Profile
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profile;
