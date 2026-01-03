import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home, AlertCircle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-purple-50 relative overflow-hidden flex items-center justify-center">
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

      <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
        {/* 404 Card */}
        <div className="bg-white border-2 border-gray-200 rounded-3xl p-8 md:p-12 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 scale-in relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-100 to-transparent rounded-bl-3xl opacity-40"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-50 to-transparent rounded-tr-3xl opacity-30"></div>

          <div className="relative z-10">
            {/* Icon */}
            <div className="flex justify-center mb-8">
              <AlertCircle className="w-20 h-20 text-blue-600 animate-bounce" />
            </div>

            {/* Error Code */}
            <h1 className="font-display text-7xl md:text-8xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              404
            </h1>

            {/* Main Message */}
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Page Not Found
            </h2>

            {/* Description */}
            <p className="text-lg text-gray-600 mb-2">
              Sorry, we couldn't find the page you're looking for.
            </p>
            <p className="text-gray-600 mb-8">
              Path: <code className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">{location.pathname}</code>
            </p>

            {/* CTA Button */}
            <a href="/" className="inline-block">
              <button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                <Home className="w-5 h-5" />
                Back to Home
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
