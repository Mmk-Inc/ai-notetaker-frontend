import { useRef, useState } from 'react';

import { IMediaRecorder, MediaRecorder } from 'extendable-media-recorder';
// import { connect } from 'extendable-media-recorder-wav-encoder';
import { Socket, io } from 'socket.io-client';

import { useAppDispatch } from '~hooks/store.hooks';
import { clientsApi } from '~store/queries/sessions';

const AUDIO_FORMAT = 'webm'; // wav

// Register the extendable-media-recorder-wav-encoder to use wav format
// (async () => {
//   await register(await connect());
// })();

export const useRecordAudio = (clientId: string) => {
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorder = useRef<IMediaRecorder | null>(null);
  const socketRef = useRef<Socket | null>(null);
  const capturedStream = useRef<MediaStream | null>(null);
  const dispatch = useAppDispatch();

  const startRecording = async () => {
    try {
      // Connect to WebSocket
      socketRef.current = io(import.meta.env.VITE_SERVER_WEBSOCKET_URL);

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
        },
      });

      capturedStream.current = stream;

      // Notify server about starting recording
      socketRef.current.emit('startRecording', clientId);

      mediaRecorder.current = new MediaRecorder(stream, {
        mimeType: `audio/${AUDIO_FORMAT}`,
      });

      // Send chunks in real-time
      mediaRecorder.current.addEventListener('dataavailable', async (event) => {
        if (socketRef.current && event.data.size > 0) {
          try {
            // Send the Blob directly - the backend will handle the conversion
            socketRef.current.emit('audioChunk', event.data);
          } catch (error) {
            console.error('Error sending audio chunk:', error);
          }
        }
      });

      // Set a smaller timeslice for more frequent chunks (e.g., 250ms)
      mediaRecorder.current.start(250);
      setIsRecording(true);
    } catch (e) {
      console.error(e);
    }
  };

  const stopRecording = async (): Promise<void> => {
    return new Promise((resolve) => {
      if (!mediaRecorder.current || !socketRef.current) {
        resolve();
        return;
      }

      mediaRecorder.current.addEventListener('stop', () => {
        // Notify server about stopping recording
        socketRef.current?.emit('stopRecording', {
          clientId,
          mimeType: mediaRecorder.current?.mimeType,
        });

        socketRef.current?.once('completed', (res) => {
          socketRef.current?.disconnect();

          // pushing new session to getSessions cache
          dispatch(clientsApi.util.updateQueryData('getSessions', { id: clientId }, (draft) => {
            draft.push(res);
          }));

          // Cleanup
          if (capturedStream.current) {
            capturedStream.current.getTracks().forEach((track) => track.stop());
          }

          setIsRecording(false);
          resolve();
        });
      });

      mediaRecorder.current.stop();
    });
  };

  return {
    startRecording,
    stopRecording,
    isRecording,
  };
};
