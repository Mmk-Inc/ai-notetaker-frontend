import { useState } from 'react';

import {
  ArrowLeft, Mic, Square,
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

import { Button } from '~components/ui/button';
import { Card, CardContent } from '~components/ui/card';
import { useIsMobile, useRecordAudio, useTimer } from '~hooks/index';

const SessionForm = () => {
  const { id: clientId } = useParams();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [isTranscribing, setIsTranscribing] = useState(false);

  const { startRecording, stopRecording, isRecording } = useRecordAudio(clientId || '');
  const { setIsRunning, seconds } = useTimer();

  const handlePressStart = async () => {
    await startRecording();
    setIsRunning(true);
  };

  const handlePressStop = async () => {
    setIsRunning(false);
    setIsTranscribing(true);
    await stopRecording();
    setIsTranscribing(false);
    navigate(-1);
  };

  return (
    <div className="container mx-auto py-4 px-4 md:py-8 md:px-6 max-w-2xl">
      <div className={`mb-8 flex items-center gap-4 max-sm:mt-2 ${isRecording && 'opacity-0'}`}>
        <Button
          onClick={() => navigate(`/clients/${clientId}/sessions`)}
          variant="ghost"
          size="icon"
          className="text-primary hover:bg-primary/10"
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-2xl font-semibold text-primary-800">New Session</h1>
      </div>

      <Card className="shadow-lg overflow-hidden">
        <CardContent className="space-y-6 pt-6">
          <div className="flex flex-col pt-4">
            <div className="relative mx-auto flex h-[316px] w-[316px] items-center justify-center">
              <div
                className={`recording-box absolute h-full w-full rounded-[50%] p-[12%] pt-[17%] ${
                  isRecording ? 'record-animation' : ''
                }`}
              >
                <div
                  className="h-full w-full rounded-[50%]"
                  style={{ background: 'linear-gradient(#E31C1CD6, #003EB6CC)' }}
                />
              </div>
              <div className="z-50 flex h-fit w-fit flex-col items-center justify-center">
                <h1
                  className={`
                  ${isTranscribing ? 'text-3xl' : 'text-6xl'} leading-[114.3%] tracking-[-1.5px] text-light
                  `}
                >
                  {isTranscribing ? <span>Processing, please wait...</span> : seconds}
                </h1>
              </div>
            </div>
            {!isTranscribing && (
              <>
                {!isRecording ? (
                  <Button
                    onClick={handlePressStart}
                    className="w-full sm:w-auto gap-2 mt-8"
                  >
                    <Mic className="h-4 w-4" />
                    Start Recording
                  </Button>
                ) : (
                  <Button
                    onClick={handlePressStop}
                    variant="destructive"
                    size={isMobile ? 'lg' : 'default'}
                    className="gap-2 mt-8"
                  >
                    <Square className="h-4 w-4" />
                    Stop Recording
                  </Button>
                )}
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* {audioURL && ( */}
      {/*  <div className="space-y-6"> */}
      {/*    <Card> */}
      {/*      <CardContent className="pt-6"> */}
      {/*        <div className="flex items-center gap-2 mb-4"> */}
      {/*          <AudioWaveform className="h-5 w-5 text-primary" /> */}
      {/*          <h2 className="text-lg font-semibold">Recording</h2> */}
      {/*        </div> */}
      {/*        <audio controls className="w-full"> */}
      {/*          <source src={audioURL} type="audio/ogg" /> */}
      {/*        </audio> */}
      {/*      </CardContent> */}
      {/*    </Card> */}

      {/*    <Card> */}
      {/*      <CardContent className="pt-6"> */}
      {/*        <div className="flex items-center gap-2 mb-4"> */}
      {/*          <FileText className="h-5 w-5 text-primary" /> */}
      {/*          <h2 className="text-lg font-semibold">Full Transcript</h2> */}
      {/*        </div> */}
      {/*        <p className="text-gray-600 whitespace-pre-wrap">{transcript}</p> */}
      {/*      </CardContent> */}
      {/*    </Card> */}

      {/*    <Card> */}
      {/*      <CardContent className="pt-6"> */}
      {/*        <div className="flex items-center gap-2 mb-4"> */}
      {/*          <BookOpen className="h-5 w-5 text-primary" /> */}
      {/*          <h2 className="text-lg font-semibold">Summary</h2> */}
      {/*        </div> */}
      {/*        <p className="text-gray-600">{summary}</p> */}
      {/*      </CardContent> */}
      {/*    </Card> */}

      {/*    <Button */}
      {/*      onClick={() => navigate(`/clients/${clientId}/sessions`)} */}
      {/*      variant="outline" */}
      {/*      className="w-full md:w-auto gap-2" */}
      {/*    > */}
      {/*      <ArrowLeft className="h-4 w-4" /> */}
      {/*      Back to Client Sessions */}
      {/*    </Button> */}
      {/*  </div> */}
      {/* )} */}
    </div>
  );
};

export default SessionForm;
