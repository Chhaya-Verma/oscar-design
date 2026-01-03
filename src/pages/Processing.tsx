import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Sparkles, Brain, FileText, CheckCircle } from 'lucide-react';

const Processing = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps = [
    { icon: <Sparkles className="w-6 h-6" />, title: 'Analyzing Audio', description: 'Processing sound waves...' },
    { icon: <Brain className="w-6 h-6" />, title: 'AI Recognition', description: 'Understanding speech patterns...' },
    { icon: <FileText className="w-6 h-6" />, title: 'Formatting', description: 'Structuring your text...' },
    { icon: <CheckCircle className="w-6 h-6" />, title: 'Complete', description: 'Ready to view!' },
  ];

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => navigate('/output'), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    const stepInterval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= steps.length - 1) {
          clearInterval(stepInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-purple-50 relative overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 right-1/4 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-35 animate-blob animation-delay-2s"></div>
        <div className="absolute -bottom-32 right-1/3 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4s"></div>

        {/* Animated Box Shapes */}
        <div className="absolute top-20 left-1/4 w-16 h-16 border-2 border-blue-300 rounded-lg animate-float animation-delay-1s opacity-40"></div>
        <div className="absolute top-1/3 right-1/4 w-12 h-12 border-2 border-purple-300 rounded-lg animate-float animation-delay-2s opacity-40"></div>
        <div className="absolute bottom-1/3 left-1/3 w-20 h-20 border-2 border-blue-300 rounded-lg animate-float animation-delay-3s opacity-40"></div>
      </div>

      <Navbar />
      
      <main className="pt-24 pb-20 min-h-[calc(100vh-80px)] flex items-center relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            {/* Header */}
            <div className="mb-16">
              <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 text-gray-900">
                <span className="text-blue-600">Processing</span> Your Audio
              </h1>
              <p className="text-lg text-gray-600">
                Oscar's AI is working its magic... ✨
              </p>
            </div>

            {/* Processing Card */}
            <div className="bg-white border-2 border-gray-200 rounded-3xl p-8 md:p-12 text-center backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden">
              {/* Decorative Gradient Backgrounds */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-100 to-transparent rounded-bl-3xl opacity-40"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-50 to-transparent rounded-tr-3xl opacity-30"></div>

              {/* Central Animation */}
              <div className="relative w-40 h-40 mx-auto mb-8 flex items-center justify-center">
                {/* Outer Rotating Ring */}
                <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>
                <div 
                  className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 border-r-blue-400 animate-spin"
                  style={{ animationDuration: '2s' }}
                />
                
                {/* Middle Pulse Ring */}
                <div className="absolute inset-4 rounded-full border-2 border-blue-300 animate-pulse opacity-50"></div>
                
                {/* Center Icon */}
                <div className="relative z-10 text-blue-600 scale-in transform">
                  <div className="text-6xl">
                    {steps[currentStep].icon}
                  </div>
                </div>
              </div>

              {/* Current Step Info */}
              <div className="mb-8 min-h-20 relative z-10">
                <h2 className="font-display text-2xl font-bold mb-2 text-gray-900 transition-all duration-300">
                  {steps[currentStep].title}
                </h2>
                <p className="text-gray-600 text-base">
                  {steps[currentStep].description}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="w-full max-w-lg mx-auto mb-8 relative z-10">
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                  <div
                    className="h-full bg-gradient-to-r from-blue-600 to-blue-400 transition-all duration-300 ease-out rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-sm text-gray-600 mt-3 font-medium">{progress}% Complete</p>
              </div>

              {/* Steps Indicator */}
              <div className="flex justify-center gap-2 mb-8 relative z-10">
                {steps.map((step, i) => (
                  <div
                    key={i}
                    className={`transition-all duration-300 ${
                      i <= currentStep
                        ? 'w-4 h-4 bg-blue-600 rounded-full scale-100'
                        : 'w-3 h-3 bg-gray-300 rounded-full scale-75'
                    }`}
                  />
                ))}
              </div>

              {/* Animated Dots */}
              <div className="flex justify-center gap-3 relative z-10">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-3 h-3 bg-blue-600 rounded-full"
                    style={{
                      animation: `bounce 1.4s ease-in-out infinite`,
                      animationDelay: `${i * 0.2}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0.8);
            opacity: 0.5;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default Processing;