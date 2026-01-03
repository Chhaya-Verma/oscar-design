import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Mic, Square, Play, Pause, RotateCcw, ArrowRight, Volume2 } from 'lucide-react';

const Record = () => {
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start(100);
      setIsRecording(true);
      setIsPaused(false);
      
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const resetRecording = () => {
    setAudioBlob(null);
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
    setRecordingTime(0);
    setIsRecording(false);
    setIsPaused(false);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const handleProcess = () => {
    if (audioBlob) {
      sessionStorage.setItem('audioData', audioUrl || '');
      sessionStorage.setItem('recordingTime', recordingTime.toString());
      navigate('/processing');
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 relative overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 right-1/4 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob animation-delay-2s"></div>
        <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4s"></div>
      </div>

      <Navbar />
      
      <main className="pt-24 pb-20 min-h-[calc(100vh-80px)] flex items-center relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-gray-900">
                Record Your <span className="text-blue-600">Voice</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Press the microphone button and start speaking. Oscar will do the rest.
              </p>
            </div>

            {/* Recording Interface - Main Card */}
            <div className="bg-white border-2 border-gray-200 rounded-3xl p-8 md:p-12 text-center backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 scale-in delay-200 relative">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-100 to-transparent rounded-bl-3xl opacity-40"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-50 to-transparent rounded-tr-3xl opacity-30"></div>

              {/* Animated Waveform Visualization */}
              <div className="h-20 mb-8 flex items-center justify-center gap-1.5 relative z-10">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-1.5 bg-gradient-to-t from-blue-600 to-blue-400 rounded-full transition-all duration-150 ${
                      isRecording && !isPaused
                        ? 'animate-waveform-bar'
                        : 'h-2'
                    }`}
                    style={{
                      animationDelay: `${i * 80}ms`,
                      height: isRecording && !isPaused ? undefined : '6px',
                    }}
                  />
                ))}
              </div>

              {/* Timer Display */}
              <div className="font-display text-6xl md:text-7xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400 relative z-10">
                {formatTime(recordingTime)}
              </div>

              {/* Recording Controls */}
              <div className="flex items-center justify-center gap-6 mb-8 relative z-10">
                {!isRecording && !audioBlob && (
                  <Button
                    onClick={startRecording}
                    className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 shadow-lg hover:shadow-2xl transform hover:scale-110 transition-all duration-300 group"
                  >
                    <Mic className="w-10 h-10 text-white group-hover:scale-125 transition-transform duration-300" />
                  </Button>
                )}

                {isRecording && (
                  <>
                    <Button
                      onClick={() => setIsPaused(!isPaused)}
                      className="w-16 h-16 rounded-full bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 transition-all duration-300 shadow-md"
                    >
                      {isPaused ? <Play className="w-7 h-7" /> : <Pause className="w-7 h-7" />}
                    </Button>
                    <Button
                      onClick={stopRecording}
                      className="w-24 h-24 rounded-full bg-gradient-to-br from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 shadow-lg hover:shadow-2xl transform hover:scale-110 transition-all duration-300"
                    >
                      <Square className="w-10 h-10 text-white" />
                    </Button>
                  </>
                )}

                {audioBlob && !isRecording && (
                  <>
                    <Button
                      onClick={resetRecording}
                      className="w-14 h-14 rounded-full bg-white border-2 border-gray-300 text-gray-600 hover:bg-gray-50 transition-all duration-300 shadow-md"
                    >
                      <RotateCcw className="w-6 h-6" />
                    </Button>
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center shadow-lg">
                      <Volume2 className="w-10 h-10 text-white animate-pulse" />
                    </div>
                    <Button
                      onClick={handleProcess}
                      className="w-14 h-14 rounded-full bg-gradient-to-br from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white shadow-lg hover:shadow-2xl transform hover:scale-110 transition-all duration-300"
                    >
                      <ArrowRight className="w-6 h-6" />
                    </Button>
                  </>
                )}
              </div>

              {/* Audio Playback */}
              {audioUrl && (
                <div className="slide-in-up relative z-10">
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-4">
                    <audio
                      src={audioUrl}
                      controls
                      className="w-full max-w-md mx-auto"
                    />
                  </div>
                </div>
              )}

              {/* Instructions */}
              <p className="text-sm text-gray-600 mt-6 relative z-10 font-medium">
                {!isRecording && !audioBlob && '🎤 Click the microphone to start recording'}
                {isRecording && '⏱️ Recording in progress... Click stop when done'}
                {audioBlob && !isRecording && '✅ Review your recording and proceed to transcription'}
              </p>
            </div>

            {/* Tips Cards */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {[
                { 
                  icon: '🎙️', 
                  tip: 'Speak clearly',
                  desc: 'Speak clearly and at a steady pace for better results'
                },
                { 
                  icon: '🔇', 
                  tip: 'Find a quiet place',
                  desc: 'Background noise can affect transcription accuracy'
                },
                { 
                  icon: '⏱️', 
                  tip: 'Keep it brief',
                  desc: 'Keep recordings under 5 minutes for best performance'
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white border-2 border-gray-200 rounded-2xl p-6 text-center hover:border-blue-400 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 slide-in-up group cursor-pointer"
                  style={{ animationDelay: `${400 + i * 100}ms` }}
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {item.tip}
                  </h3>
                  <p className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <style>{`
        @keyframes animate-waveform-bar {
          0%, 100% { height: 6px; }
          50% { height: 32px; }
        }
        
        .animate-waveform-bar {
          animation: animate-waveform-bar 0.6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Record;