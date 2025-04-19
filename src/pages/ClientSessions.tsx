import { skipToken } from '@reduxjs/toolkit/query';
import {
  ChevronLeft, ChevronRight, Pencil, PlusCircle,
} from 'lucide-react';
import Markdown from 'react-markdown';
import { useNavigate, useParams } from 'react-router-dom';

import { Button } from '~components/ui/button';
import { Card } from '~components/ui/card';
import { useGetClientsQuery } from '~store/queries/clients';
import { useGetSessionsQuery } from '~store/queries/sessions';

const ClientSessions = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: sessions } = useGetSessionsQuery(id ? { id } : skipToken);

  const firstSession = sessions?.[0];
  const otherSessions = sessions?.slice(1);

  const { client } = useGetClientsQuery(undefined, {
    selectFromResult: (clientsData) => ({
      client: clientsData.currentData?.find((data) => data.id === id),
    }),
  });

  return (
    <div className="min-h-screen bg-secondary p-6">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/')}
            className="text-primary hover:bg-primary/10"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          <h1 className="text-4xl font-semibold text-primary-800">{client?.name}</h1>
        </div>
        <div className="flex gap-2 max-sm:flex-col-reverse">
          <Button
            onClick={() => navigate(`/clients/${id}/edit`)}
            variant="outline"
            className="gap-2"
          >
            <Pencil className="h-5 w-5" />
          </Button>
          <Button
            onClick={() => navigate(`/clients/${id}/sessions/new`)}
            className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <PlusCircle className="h-5 w-5" />
            New Session
          </Button>
        </div>
      </div>

      {/* Last Session Section */}
      <div className="mb-12 space-y-6">
        <h2 className="text-2xl font-semibold text-primary-800">Your last session</h2>
        <Card className="p-8 space-y-8">
          {firstSession?.summary ? (
            <Markdown className="prose">
              {firstSession.summary}
            </Markdown>
          ) : (
            <p className="text-gray-500 italic">
              Nothing to display here,
              {' '}
              <b
                className="cursor-pointer text-primary-600"
                onClick={() => navigate(`/clients/${id}/sessions/new`)}
              >
                click here
              </b>
              {' '}
              to record your first session!
            </p>
          )}
        </Card>
      </div>

      {/* Previous Sessions Section */}
      {!!otherSessions?.length && (
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-primary-800">Previous Sessions</h2>
          <div className="space-y-3">
            {otherSessions && otherSessions.map((session) => (
              <Card
                key={session.id}
                className="flex items-center justify-between p-6 hover:bg-gray-50 cursor-pointer"
                onClick={() => navigate(`/clients/${id}/sessions/${session.id}`)}
              >
                <span className="text-lg text-gray-600">{new Date(session.createdAt).toDateString()}</span>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientSessions;
