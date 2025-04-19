import { t } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { ArrowRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

import { Button } from '~components/ui/button';
import {
  Card, CardContent, CardHeader, CardTitle,
} from '~components/ui/card';
import { useGetClientsQuery } from '~store/queries/clients';

const Dashboard = () => {
  const { _ } = useLingui();
  const { data: clients, isLoading: isClientsLoading, isSuccess: isClientSuccess } = useGetClientsQuery();

  if (isClientsLoading) {
    return (
      <div className="min-h-screen bg-secondary p-6 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary p-6">

      <div className="space-y-4 mt-16">
        {isClientSuccess && clients.length === 0 && (
          <Card className="p-8 space-y-8 bg-white shadow-sm">
            <p className="text-gray-500 italic">No clients yet. Create your first client card using button bellow!</p>
          </Card>
        )}
        {isClientSuccess && clients?.map((client) => (
          <Card key={client.id} className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <Link to={`/clients/${client.id}/sessions`}>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-xl font-semibold text-primary-800">
                  {client.name}
                </CardTitle>
                <Button variant="ghost" size="icon" className="text-primary-600">
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-gray-600">
                  <p>
                    {_(t`Total Sessions:`)}
                    {' '}
                    {/* eslint-disable-next-line no-underscore-dangle */}
                    {client?._count.sessions}
                  </p>
                  <p>
                    {_(t`Last Session:`)}
                    {' '}
                    {client?.sessions?.at(0)?.createdAt?.split('T')[0]}
                  </p>
                </div>
              </CardContent>
            </Link>
          </Card>
        ))}
      </div>

      <div className="mb-8 mt-4">
        <Link to="/clients/new">
          <Button variant="ghost" className="text-primary-600 hover:text-primary-700">
            <Plus className="mr-2 h-5 w-5" />
            {_(t`new client`)}
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
