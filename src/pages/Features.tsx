import Navbar from '@/components/Navbar';
import { Mic, Brain, Sparkles, Zap, Globe, Shield, Headphones, BarChart3, Lock, Clock, Volume2, Settings } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Mic className="w-12 h-12" />,
      title: 'Crystal Clear Recording',
      description: 'High-quality audio capture with advanced noise reduction to ensure perfect transcription.',
    },
    {
      icon: <Brain className="w-12 h-12" />,
      title: 'AI-Powered Recognition',
      description: 'State-of-the-art artificial intelligence understands context, accents, and technical terms.',
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: 'Smart Formatting',
      description: 'Automatic punctuation, paragraphs, and structure for professional-quality output.',
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: '50+ Languages',
      description: 'Support for multiple languages and dialects worldwide, ensuring accessibility.',
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: 'Lightning Fast',
      description: 'Real-time processing ensures your transcriptions are ready in seconds.',
    },
    {
      icon: <Lock className="w-12 h-12" />,
      title: 'Privacy Protected',
      description: 'Your audio data is encrypted and never stored without your explicit consent.',
    },
    {
      icon: <Headphones className="w-12 h-12" />,
      title: '24/7 Support',
      description: 'Dedicated customer support team ready to help you anytime.',
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: 'Detailed Analytics',
      description: 'Track your transcriptions, usage patterns, and productivity metrics.',
    },
    {
      icon: <Clock className="w-12 h-12" />,
      title: 'Easy Editing',
      description: 'Rich text editor with formatting options for refining your transcriptions.',
    },
    {
      icon: <Volume2 className="w-12 h-12" />,
      title: 'Audio Playback',
      description: 'Review original recordings alongside transcriptions for verification.',
    },
    {
      icon: <Settings className="w-12 h-12" />,
      title: 'Customization',
      description: 'Adjust transcription settings to match your specific needs and preferences.',
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: 'Enterprise Ready',
      description: 'Scalable solution suitable for individual users and large organizations.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-purple-50 relative overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 right-1/4 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob animation-delay-2s"></div>
        <div className="absolute -bottom-32 right-1/3 w-80 h-80 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4s"></div>

        {/* Animated Box Shapes */}
        <div className="absolute top-20 left-1/4 w-16 h-16 border-2 border-blue-300 rounded-lg animate-float animation-delay-1s opacity-40"></div>
        <div className="absolute top-1/3 right-1/4 w-12 h-12 border-2 border-blue-300 rounded-lg animate-float animation-delay-2s opacity-40"></div>
        <div className="absolute bottom-1/3 left-1/3 w-20 h-20 border-2 border-blue-300 rounded-lg animate-float animation-delay-3s opacity-40"></div>
      </div>

      <Navbar />
      
      <main className="pt-24 pb-20 relative z-10">
        <div className="container mx-auto px-4">
          {/* Header Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4 font-medium">
              <Sparkles className="w-5 h-5" />
              <span>Powerful Features</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Everything You Need for <span className="text-blue-600">Perfect Transcriptions</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Oscar comes packed with advanced features to make voice-to-text conversion effortless and accurate.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-blue-400 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 scale-in relative overflow-hidden group"
                style={{ animationDelay: `${100 + index * 100}ms` }}
              >
                {/* Decorative Background */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-100 to-transparent rounded-bl-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>

                {/* Icon */}
                <div className="text-blue-600 mb-4 relative z-10 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-2 relative z-10">{feature.title}</h3>
                <p className="text-gray-600 relative z-10">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="max-w-2xl mx-auto text-center bg-white border-2 border-gray-200 rounded-3xl p-8 md:p-12 backdrop-blur-sm shadow-lg scale-in delay-300 relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-100 to-transparent rounded-bl-3xl opacity-40"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-50 to-transparent rounded-tr-3xl opacity-30"></div>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 relative z-10">Ready to Transform Your Voice?</h2>
            <p className="text-gray-600 mb-8 text-lg relative z-10">
              Experience the power of Oscar's AI-powered transcription today.
            </p>
            <a href="/" className="inline-block relative z-10">
              <button className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                Start Recording Now
              </button>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Features;