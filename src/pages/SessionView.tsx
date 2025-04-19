import { skipToken } from '@reduxjs/toolkit/query';
import { ArrowLeft } from 'lucide-react';
import Markdown from 'react-markdown';
import { useNavigate, useParams } from 'react-router-dom';

import { Button } from '~components/ui/button';
import { Card, CardContent } from '~components/ui/card';
import { useGetSessionsQuery } from '~store/queries/sessions';

const SessionView = () => {
  const { id, sessionId } = useParams();
  const navigate = useNavigate();

  const { session } = useGetSessionsQuery(id ? { id } : skipToken, {
    selectFromResult: (sessionsData) => ({
      session: sessionsData.currentData?.find((data) => data.id === sessionId),
    }),
  });

  return (
    <div className="container max-w-3xl mx-auto py-8">
      <div className="mb-8 flex items-center gap-4">
        <Button
          onClick={() => navigate(`/clients/${id}/sessions`)}
          variant="ghost"
          size="icon"
          className="text-primary hover:bg-primary/10"
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-2xl font-semibold text-primary-800">Session Details</h1>
      </div>

      <Card>
        <CardContent className="space-y-6 pt-6">
          <div>
            <h3 className="font-semibold">Date</h3>
            <p>{session && new Date(session?.createdAt).toDateString()}</p>
          </div>

          <div className="space-y-4">
            <Markdown className="prose">
              {session?.summary}
            </Markdown>
          </div>
          {/* <div className="space-y-4"> */}
          {/*  <h3 className="font-semibold mt-10">Full text</h3> */}
          {/*  <Markdown className="prose"> */}
          {/*    {JSON.parse(session?.fullText).reduce((prev, text) => prev + text.text, '')} */}
          {/*  </Markdown> */}
          {/* </div> */}
        </CardContent>
      </Card>
    </div>
  );
};

export default SessionView;
