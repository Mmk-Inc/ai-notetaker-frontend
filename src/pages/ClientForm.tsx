import React from 'react';

import { ArrowLeft } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';

import { UpdateClientRequestData } from '~common/types/clients';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '~components/ui/alert-dialog';
import { Button } from '~components/ui/button';
import {
  Card, CardContent,
} from '~components/ui/card';
import { Input } from '~components/ui/input';
import { Label } from '~components/ui/label';
import { Textarea } from '~components/ui/textarea';
import { useToast } from '~hooks/useToast';
import {
  useCreateClientMutation,
  useDeleteClientMutation,
  useGetClientsQuery,
  useUpdateClientMutation,
} from '~store/queries/clients';

const ClientForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = React.useState(false);
  const { toast } = useToast();
  const [updateClient] = useUpdateClientMutation();
  const [createClient] = useCreateClientMutation();
  const [deleteClient] = useDeleteClientMutation();

  const { client } = useGetClientsQuery(undefined, {
    selectFromResult: (clientsData) => ({
      client: clientsData.currentData?.find((data) => data.id === id),
    }),
  });

  const { register, handleSubmit, formState: { dirtyFields } } = useForm({
    values: {
      name: client?.name || '',
      notes: client?.notes || '',
    },
  });

  const handleSuccessMutation = () => {
    toast({
      title: 'Success',
      description: id ? 'Client updated successfully' : 'Client created successfully',
    });
    navigate(-1);
  };

  const onSubmit = async ({ name, notes }: UpdateClientRequestData) => {
    if (!name?.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Client name is required',
      });
      return;
    }
    if (id) {
      await updateClient({ id, data: { name: name?.trim(), notes: notes?.trim() } });
    } else {
      await createClient({ name: name?.trim(), notes: notes?.trim() });
    }

    handleSuccessMutation();
  };

  const handleDelete = async () => {
    if (id) {
      await deleteClient(id);
      toast({
        title: 'Success',
        description: 'Client deleted successfully',
      });
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-secondary p-6">
      <div className="mb-8 flex items-center gap-4 max-sm:mt-2">
        <Button
          onClick={() => navigate(-1)}
          variant="ghost"
          size="icon"
          className="text-primary hover:bg-primary/10"
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-2xl font-semibold text-primary-800">{id ? 'Edit Client' : 'New Client'}</h1>
      </div>

      <Card className="max-w-2xl mx-auto bg-white shadow-sm">
        <CardContent>
          <div className="space-y-6 mt-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-gray-700">Name</Label>
              <Input
                {...register('name', { required: true })}
                id="name"
                placeholder="Enter client name"
                className="border-gray-200 focus:border-primary-500 focus:ring-primary-500"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes" className="text-gray-700">Notes</Label>
              <Textarea
                {...register('notes', { required: false })}
                id="notes"
                placeholder="Enter any additional notes"
                className="border-gray-200 focus:border-primary-500 focus:ring-primary-500"
                rows={4}
              />
            </div>
            <div className="flex justify-between flex-col gap-2">
              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/')}
                  className="text-gray-600 hover:text-gray-700"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  onClick={handleSubmit(onSubmit)}
                  disabled={!dirtyFields.name}
                  className="bg-primary-600 hover:bg-primary-700 flex-1"
                >
                  {id ? 'Update' : 'Create'}
                </Button>
              </div>
              {id && (
                <>
                  <div className="border-t mt-2 pt-4">
                    <Button
                      type="button"
                      variant="destructive"
                      className="w-full"
                      onClick={() => setIsDeleteDialogOpen(true)}
                    >
                      Delete Client
                    </Button>
                  </div>
                  <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete the client and all associated data.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={handleDelete}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ClientForm;
