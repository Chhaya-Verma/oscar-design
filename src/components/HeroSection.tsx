import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Mic, Zap, Brain, Sparkles } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

const HeroSection = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'Transform Your Voice into Text';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Typing effect for description
  const [displayDesc, setDisplayDesc] = useState('');
  const fullDesc = 'Experience the future of transcription. Record your voice and watch Oscar\'s AI transform it into beautifully formatted text in seconds.';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullDesc.length) {
        setDisplayDesc(fullDesc.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: <Mic className="w-12 h-12 text-blue-600" />,
      title: 'Voice Recording',
      description: 'Crystal clear audio capture with noise reduction for perfect transcription results.',
      delay: '0s'
    },
    {
      icon: <Brain className="w-12 h-12 text-blue-600" />,
      title: 'AI Processing',
      description: 'Advanced AI models analyze and transcribe your voice with incredible accuracy.',
      delay: '0.2s'
    },
    {
      icon: <Sparkles className="w-12 h-12 text-blue-600" />,
      title: 'Smart Formatting',
      description: 'Automatic punctuation, paragraphs, and formatting for professional output.',
      delay: '0.4s'
    }
  ];

  const cardRefs = useRef([]);
  const [connectorPaths, setConnectorPaths] = useState([]);

  // Calculate connector paths based on card positions
  useEffect(() => {
    const calculateConnectors = () => {
      const paths = [];
      
      for (let i = 0; i < features.length - 1; i++) {
        const currentCard = cardRefs.current[i];
        const nextCard = cardRefs.current[i + 1];

        if (!currentCard || !nextCard) continue;

        const currentRect = currentCard.getBoundingClientRect();
        const nextRect = nextCard.getBoundingClientRect();

        // Get the parent container position for relative coordinates
        const container = currentCard.closest('.timeline-container');
        const containerRect = container?.getBoundingClientRect();

        if (!containerRect) continue;

        // Card bottom center point (where connector starts)
        const startX = currentRect.left - containerRect.left + currentRect.width / 2;
        const startY = currentRect.bottom - containerRect.top;

        // Card top center point (where connector ends)
        const endX = nextRect.left - containerRect.left + nextRect.width / 2;
        const endY = nextRect.top - containerRect.top;

        // Calculate control points for bezier curve
        // Curve should go outward based on zig-zag direction
        const midY = (startY + endY) / 2;
        const isLeftCard = i % 2 === 0; // First card is left, second is right, etc.

        // Control point X: push outward based on direction
        const controlOffset = 120;
        const controlX = isLeftCard 
          ? Math.min(startX, endX) - controlOffset 
          : Math.max(startX, endX) + controlOffset;

        // Create smooth bezier path
        const path = `M ${startX} ${startY} 
                      C ${controlX} ${startY + 40}, 
                        ${controlX} ${endY - 40}, 
                        ${endX} ${endY}`;

        paths.push(path);
      }

      setConnectorPaths(paths);
    };

    // Calculate on mount and window resize
    calculateConnectors();
    const timer = setTimeout(calculateConnectors, 100); // Small delay for rendering

    window.addEventListener('resize', calculateConnectors);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', calculateConnectors);
    };
  }, []);

  return (
    <section className="relative overflow-hidden">
      {/* Top Half - Blue Background with Animated Waveform */}
      <div className="bg-blue-600 py-16 pt-32 flex items-center justify-center relative overflow-hidden">
        {/* Animated Waveform Background */}
        <svg 
          className="absolute inset-0 w-full h-full opacity-20"
          viewBox="0 0 1200 400"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <style>{`
              @keyframes wave1 {
                0% { d: path('M0,200 Q300,100 600,200 T1200,200 L1200,400 L0,400 Z'); }
                25% { d: path('M0,200 Q300,50 600,200 T1200,200 L1200,400 L0,400 Z'); }
                50% { d: path('M0,200 Q300,150 600,200 T1200,200 L1200,400 L0,400 Z'); }
                75% { d: path('M0,200 Q300,100 600,200 T1200,200 L1200,400 L0,400 Z'); }
                100% { d: path('M0,200 Q300,100 600,200 T1200,200 L1200,400 L0,400 Z'); }
              }

              @keyframes wave2 {
                0% { d: path('M0,250 Q300,150 600,250 T1200,250 L1200,400 L0,400 Z'); }
                25% { d: path('M0,250 Q300,200 600,250 T1200,250 L1200,400 L0,400 Z'); }
                50% { d: path('M0,250 Q300,100 600,250 T1200,250 L1200,400 L0,400 Z'); }
                75% { d: path('M0,250 Q300,150 600,250 T1200,250 L1200,400 L0,400 Z'); }
                100% { d: path('M0,250 Q300,150 600,250 T1200,250 L1200,400 L0,400 Z'); }
              }

              @keyframes wave3 {
                0% { d: path('M0,300 Q300,200 600,300 T1200,300 L1200,400 L0,400 Z'); }
                25% { d: path('M0,300 Q300,250 600,300 T1200,300 L1200,400 L0,400 Z'); }
                50% { d: path('M0,300 Q300,150 600,300 T1200,300 L1200,400 L0,400 Z'); }
                75% { d: path('M0,300 Q300,200 600,300 T1200,300 L1200,400 L0,400 Z'); }
                100% { d: path('M0,300 Q300,200 600,300 T1200,300 L1200,400 L0,400 Z'); }
              }

              .wave-path-1 { animation: wave1 8s ease-in-out infinite; }
              .wave-path-2 { animation: wave2 6s ease-in-out infinite; }
              .wave-path-3 { animation: wave3 7s ease-in-out infinite; }
            `}</style>
          </defs>

          {/* Wave Layers */}
          <path className="wave-path-1" fill="rgba(255,255,255,0.15)" />
          <path className="wave-path-2" fill="rgba(255,255,255,0.1)" />
          <path className="wave-path-3" fill="rgba(255,255,255,0.05)" />
        </svg>

        {/* Floating Orbs Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Orbs removed - only curve at bottom */}
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center space-y-8 max-w-3xl mx-auto">
            {/* Content */}
            <div className="space-y-6">
              <p className="text-white/90 font-medium slide-in-left delay-100 flex items-center justify-center gap-2">
                AI-Powered Voice Transcription
              </p>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight slide-in-left delay-200 text-white min-h-[120px] flex items-center justify-center">
                {displayText}
                <span className="animate-pulse ml-1">|</span>
              </h1>
              <p className="text-lg text-white/80 slide-in-left delay-300 max-w-2xl mx-auto">
                {displayDesc}
                <span className="animate-pulse">|</span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 slide-in-left delay-400 justify-center pt-4">
              <Link to="/record">
                <Button variant="default" size="xl" className="gap-3 bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6">
                  <Mic className="w-6 h-6" />
                  Start Recording
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Curved Bottom Wave */}
        <svg 
          className="absolute bottom-0 left-0 right-0 w-full"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          style={{ height: '120px' }}
        >
          <defs>
            <linearGradient id="curveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: 'rgb(37, 99, 235)', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: 'rgb(255, 255, 255)', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          <path 
            d="M0,40 Q300,80 600,60 T1200,40 L1200,120 L0,120 Z" 
            fill="url(#curveGradient)"
          />
        </svg>
      </div>

      {/* How It Works Section */}
      <div className="bg-white py-20 px-4 relative overflow-hidden">
        {/* Animated Background Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Floating Blobs */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
          <div className="absolute top-40 -left-20 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2s"></div>
          <div className="absolute -bottom-32 right-40 w-72 h-72 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-35 animate-blob animation-delay-4s"></div>

          {/* Animated Box Shapes */}
          <div className="absolute top-1/4 right-1/4 w-16 h-16 border-2 border-blue-300 rounded-lg animate-float animation-delay-1s"></div>
          <div className="absolute top-1/3 left-1/4 w-20 h-20 border-2 border-blue-200 rounded-lg animate-float animation-delay-2s"></div>
          <div className="absolute bottom-1/3 right-1/3 w-14 h-14 border-2 border-blue-300 rounded-lg animate-float animation-delay-3s"></div>
          <div className="absolute bottom-1/4 left-1/3 w-18 h-18 border-2 border-blue-200 rounded-lg animate-float animation-delay-4s"></div>
          <div className="absolute top-1/2 right-20 w-24 h-24 border-2 border-blue-300 rounded-lg animate-float animation-delay-5s"></div>
          <div className="absolute top-20 left-10 w-16 h-16 border-2 border-blue-250 rounded-lg animate-float animation-delay-2s"></div>
          <div className="absolute bottom-32 right-1/4 w-20 h-20 border-2 border-blue-200 rounded-lg animate-float animation-delay-3s"></div>
          <div className="absolute bottom-20 left-1/2 w-14 h-14 border-2 border-blue-300 rounded-lg animate-float animation-delay-4s"></div>
          <div className="absolute top-40 right-10 w-16 h-16 border-2 border-blue-250 rounded-lg animate-float animation-delay-1s"></div>

          {/* Grid Background */}
          <div className="absolute inset-0 opacity-15 animate-grid"></div>
        </div>

        <div className="container mx-auto max-w-4xl relative z-10">
          {/* Section Header */}
          <div className="text-center mb-20">
            <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">How It Works</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Powerful Features for Perfect Transcription
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Oscar combines cutting-edge AI technology with intuitive design to deliver the best voice-to-text experience.
            </p>
          </div>

          {/* Zigzag Timeline with Curved Connectors */}
          <div className="relative timeline-container">
            {/* SVG Layer for Curved Connectors */}
            <svg 
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{ 
                top: 0, 
                left: 0,
                zIndex: 0
              }}
              preserveAspectRatio="none"
            >
              <defs>
                <style>{`
                  .connector-line {
                    fill: none;
                    stroke: #93c5fd;
                    stroke-width: 2;
                    stroke-dasharray: 6, 4;
                    stroke-linecap: round;
                  }
                `}</style>
              </defs>
              {connectorPaths.map((path, index) => (
                <path
                  key={`connector-${index}`}
                  d={path}
                  className="connector-line"
                  style={{
                    opacity: 0.6,
                    filter: 'drop-shadow(0 0 1px rgba(59, 130, 246, 0.3))'
                  }}
                />
              ))}
            </svg>

            {/* Feature Cards */}
            {features.map((feature, index) => (
              <div
                key={index}
                ref={(el) => {
                  if (el) cardRefs.current[index] = el;
                }}
                className={`relative mb-20 md:mb-32`}
                style={{
                  animation: `slideInCard 0.8s ease-out forwards`,
                  animationDelay: feature.delay,
                  opacity: 0,
                  zIndex: 10
                }}
              >
                {/* Desktop View - Zigzag Layout */}
                <div className={`hidden md:block`}>
                  {/* Card Container */}
                  <div className={`flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                    <div className={`w-5/12`}>
                      <div className="bg-white border-2 border-blue-300 rounded-2xl p-8 hover:border-blue-500 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group relative">
                        {/* Icon Container */}
                        <div className="flex justify-center mb-6">
                          <div className="relative">
                            <div className="absolute inset-0 bg-blue-100 rounded-full animate-pulse"></div>
                            <div className="relative bg-white rounded-full p-4 w-20 h-20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                              {feature.icon}
                            </div>
                          </div>
                        </div>

                        {/* Content */}
                        <h3 className="text-xl font-bold text-gray-900 mb-3 text-center group-hover:text-blue-600 transition-colors">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600 text-center leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile View */}
                <div className="md:hidden relative z-10">
                  <div className="bg-white border-2 border-blue-300 rounded-2xl p-8 hover:border-blue-500 transition-all duration-300 hover:shadow-xl group">
                    {/* Icon Container */}
                    <div className="flex justify-center mb-6">
                      <div className="relative">
                        <div className="absolute inset-0 bg-blue-100 rounded-full animate-pulse"></div>
                        <div className="relative bg-white rounded-full p-4 w-20 h-20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          {feature.icon}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3 text-center group-hover:text-blue-600 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-center leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                  
                  {/* Mobile Connector */}
                  {index < features.length - 1 && (
                    <div className="flex justify-center mt-8 mb-4">
                      <svg className="w-1 h-12 opacity-40" viewBox="0 0 2 50">
                        <line x1="1" y1="0" x2="1" y2="50" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Half - White Background */}
      <div className="bg-white py-8 relative overflow-hidden">
        {/* Animated Background Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Gradient Orbs */}
          <div className="absolute -top-40 left-1/4 w-80 h-80 bg-gradient-to-b from-blue-100 to-transparent rounded-full mix-blend-multiply filter blur-3xl opacity-35 animate-blob-2"></div>
          <div className="absolute -bottom-20 right-1/3 w-96 h-96 bg-gradient-to-b from-purple-50 to-transparent rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob-3 animation-delay-2s"></div>

          {/* Animated Box Shapes */}
          <div className="absolute top-1/4 left-1/4 w-16 h-16 border-2 border-blue-300 rounded-lg animate-float animation-delay-1s"></div>
          <div className="absolute top-1/3 right-1/4 w-20 h-20 border-2 border-blue-250 rounded-lg animate-float animation-delay-2s"></div>
          <div className="absolute bottom-1/3 left-1/3 w-14 h-14 border-2 border-blue-300 rounded-lg animate-float animation-delay-3s"></div>
          <div className="absolute bottom-1/4 right-1/3 w-18 h-18 border-2 border-blue-200 rounded-lg animate-float animation-delay-4s"></div>
          <div className="absolute top-1/2 left-10 w-24 h-24 border-2 border-blue-300 rounded-lg animate-float animation-delay-5s"></div>
          <div className="absolute top-20 right-10 w-16 h-16 border-2 border-blue-250 rounded-lg animate-float animation-delay-2s"></div>
          <div className="absolute bottom-32 right-1/4 w-20 h-20 border-2 border-blue-300 rounded-lg animate-float animation-delay-3s"></div>
          <div className="absolute bottom-20 left-1/2 w-14 h-14 border-2 border-blue-200 rounded-lg animate-float animation-delay-4s"></div>
          <div className="absolute top-40 left-1/3 w-18 h-18 border-2 border-blue-250 rounded-lg animate-float animation-delay-1s"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Empty or minimal content */}
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInCard {
          from {
            opacity: 0;
            transform: translateX(var(--tx, 0)) translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0) translateY(0);
          }
        }

        .group:hover .absolute {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        /* Zigzag animation for cards */
        div[style*="slideInCard"] {
          --tx: 0;
        }

        div[style*="delay-100"] {
          --tx: -50px;
        }

        div[style*="delay-300"] {
          --tx: 50px;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;