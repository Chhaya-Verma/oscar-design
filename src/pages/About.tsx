import Navbar from '@/components/Navbar';
import { CheckCircle, Users, Award, TrendingUp } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Users className="w-12 h-12" />,
      title: 'User-Centric Design',
      description: 'We build Oscar with the user in mind, ensuring every feature is intuitive and valuable.',
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: 'Excellence',
      description: 'We strive for the highest quality in transcription accuracy and user experience.',
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: 'Innovation',
      description: 'Continuously improving our AI models and introducing new features.',
    },
    {
      icon: <CheckCircle className="w-12 h-12" />,
      title: 'Reliability',
      description: 'Enterprise-grade infrastructure ensuring 99.9% uptime and data security.',
    },
  ];

  const milestones = [
    { year: '2023', title: 'Oscar Founded', description: 'Started our mission to revolutionize voice transcription' },
    { year: '2024', title: 'AI v2.0', description: 'Launched advanced AI models supporting 50+ languages' },
    { year: '2025', title: 'Global Expansion', description: 'Serving users in over 100 countries worldwide' },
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
          <div className="text-center mb-20">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              About <span className="text-blue-600">Oscar</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Transforming the way people interact with audio. Oscar combines cutting-edge AI with elegant design to make voice transcription accessible to everyone.
            </p>
          </div>

          {/* Mission Section */}
          <div className="max-w-4xl mx-auto bg-white border-2 border-gray-200 rounded-3xl p-8 md:p-12 mb-16 shadow-lg relative overflow-hidden scale-in">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-100 to-transparent rounded-bl-3xl opacity-40"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-50 to-transparent rounded-tr-3xl opacity-30"></div>

            <div className="relative z-10">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                Oscar is built on the belief that technology should empower people. Whether you're a journalist, student, professional, or just someone who prefers speaking to typing, Oscar removes the barriers between your thoughts and written text.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We're committed to leveraging the latest advances in artificial intelligence to deliver accurate, fast, and secure voice transcription for everyone.
              </p>
            </div>
          </div>

          {/* Values Section */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-blue-400 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 scale-in relative overflow-hidden group"
                  style={{ animationDelay: `${100 + index * 100}ms` }}
                >
                  {/* Decorative Background */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-100 to-transparent rounded-bl-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>

                  {/* Icon */}
                  <div className="text-blue-600 mb-4 relative z-10 group-hover:scale-110 transition-transform duration-300">
                    {value.icon}
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2 relative z-10">{value.title}</h3>
                  <p className="text-gray-600 relative z-10">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Milestones Section */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Journey</h2>
            <div className="max-w-3xl mx-auto">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex gap-8 mb-8 scale-in ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  style={{ animationDelay: `${200 + index * 200}ms` }}
                >
                  {/* Timeline Dot */}
                  <div className="flex flex-col items-center">
                    <div className="w-6 h-6 bg-blue-600 rounded-full border-4 border-blue-100 mb-4"></div>
                    {index < milestones.length - 1 && (
                      <div className="w-1 h-24 bg-gradient-to-b from-blue-400 to-blue-200"></div>
                    )}
                  </div>

                  {/* Content Card */}
                  <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 mb-4 flex-1 hover:border-blue-400 hover:shadow-lg transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-100 to-transparent rounded-bl-2xl opacity-40"></div>
                    <div className="relative z-10">
                      <div className="text-blue-600 font-bold text-lg mb-2">{milestone.year}</div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="max-w-2xl mx-auto text-center bg-white border-2 border-gray-200 rounded-3xl p-8 md:p-12 backdrop-blur-sm shadow-lg scale-in delay-300 relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-100 to-transparent rounded-bl-3xl opacity-40"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-50 to-transparent rounded-tr-3xl opacity-30"></div>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 relative z-10">Join Thousands of Happy Users</h2>
            <p className="text-gray-600 mb-8 text-lg relative z-10">
              Experience the future of voice transcription with Oscar today.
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

export default About;