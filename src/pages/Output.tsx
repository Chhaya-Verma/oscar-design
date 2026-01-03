import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { 
  Copy, 
  Download, 
  Mic, 
  CheckCircle, 
  FileText, 
  Clock, 
  Globe,
  Edit,
  Share2,
  Bold,
  Italic,
  Underline,
  Code,
  Palette,
  Type
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Output = () => {
  const { toast } = useToast();
  const [isCopied, setIsCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editableText, setEditableText] = useState('');
  const [textFormat, setTextFormat] = useState({
    bold: false,
    italic: false,
    underline: false,
    color: '#000000',
  });

  const transcription = {
    text: `Hello, and welcome to this demonstration of Oscar, the AI-powered voice transcription service.

Today, I want to share with you how easy it is to transform your spoken words into beautifully formatted text. Oscar uses advanced artificial intelligence to understand not just your words, but also the context and meaning behind them.

Here are some key features that make Oscar stand out:

First, our real-time processing ensures that your transcriptions are ready in seconds, not hours. 

Second, we support over 50 languages, making Oscar truly accessible to users around the world.

Third, our smart formatting automatically adds punctuation, paragraphs, and structure to your text.

Whether you're a journalist conducting interviews, a student taking lecture notes, or a professional creating documentation, Oscar is here to help you work smarter, not harder.

Thank you for choosing Oscar for your transcription needs!`,
    duration: '2:45',
    wordCount: 156,
    language: 'English',
    accuracy: 99,
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(isEditing ? editableText : transcription.text);
    setIsCopied(true);
    toast({
      title: "Copied!",
      description: "Transcription copied to clipboard",
    });
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([isEditing ? editableText : transcription.text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'oscar-transcription.txt';
    a.click();
    URL.revokeObjectURL(url);
    toast({
      title: "Downloaded!",
      description: "Transcription saved as TXT file",
    });
  };

  const toggleEdit = () => {
    if (!isEditing) {
      setEditableText(transcription.text);
    }
    setIsEditing(!isEditing);
  };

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
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4 font-medium">
                <CheckCircle className="w-5 h-5" />
                <span>Transcription Complete!</span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 text-gray-900">
                Your <span className="text-blue-600">Transcription</span> is Ready
              </h1>
              <p className="text-lg text-gray-600">
                Review, edit, and export your beautifully formatted text
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { icon: <Clock className="w-6 h-6" />, label: 'Duration', value: transcription.duration },
                { icon: <FileText className="w-6 h-6" />, label: 'Words', value: transcription.wordCount.toString() },
                { icon: <Globe className="w-6 h-6" />, label: 'Language', value: transcription.language },
                { icon: <CheckCircle className="w-6 h-6" />, label: 'Accuracy', value: `${transcription.accuracy}%` },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-white border-2 border-gray-200 rounded-2xl p-6 text-center hover:border-blue-400 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 scale-in"
                  style={{ animationDelay: `${100 + i * 100}ms` }}
                >
                  <div className="text-blue-600 mb-3 flex justify-center">{stat.icon}</div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Main Output Card */}
            <div className="bg-white border-2 border-gray-200 rounded-3xl p-8 md:p-10 mb-8 shadow-lg hover:shadow-xl transition-all duration-300 scale-in relative overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-100 to-transparent rounded-bl-3xl opacity-40"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-50 to-transparent rounded-tr-3xl opacity-30"></div>

              {/* Rich Text Editor Toolbar */}
              {isEditing && (
                <div className="mb-6 pb-6 border-b-2 border-gray-200 relative z-10">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <button
                      onClick={() => setTextFormat({...textFormat, bold: !textFormat.bold})}
                      className={`p-2 rounded-lg border-2 transition-all duration-300 ${
                        textFormat.bold 
                          ? 'bg-blue-600 text-white border-blue-600' 
                          : 'border-gray-300 text-gray-600 hover:border-blue-400'
                      }`}
                      title="Bold"
                    >
                      <Bold className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setTextFormat({...textFormat, italic: !textFormat.italic})}
                      className={`p-2 rounded-lg border-2 transition-all duration-300 ${
                        textFormat.italic 
                          ? 'bg-blue-600 text-white border-blue-600' 
                          : 'border-gray-300 text-gray-600 hover:border-blue-400'
                      }`}
                      title="Italic"
                    >
                      <Italic className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setTextFormat({...textFormat, underline: !textFormat.underline})}
                      className={`p-2 rounded-lg border-2 transition-all duration-300 ${
                        textFormat.underline 
                          ? 'bg-blue-600 text-white border-blue-600' 
                          : 'border-gray-300 text-gray-600 hover:border-blue-400'
                      }`}
                      title="Underline"
                    >
                      <Underline className="w-5 h-5" />
                    </button>
                    <button
                      className="p-2 rounded-lg border-2 border-gray-300 text-gray-600 hover:border-blue-400 transition-all duration-300"
                      title="Code"
                    >
                      <Code className="w-5 h-5" />
                    </button>
                    
                    <div className="border-l-2 border-gray-300 mx-2"></div>

                    <div className="flex items-center gap-2">
                      <label className="text-sm font-medium text-gray-700">Color:</label>
                      <input
                        type="color"
                        value={textFormat.color}
                        onChange={(e) => setTextFormat({...textFormat, color: e.target.value})}
                        className="w-10 h-10 rounded-lg cursor-pointer border-2 border-gray-300"
                        title="Text Color"
                      />
                    </div>

                    <div className="border-l-2 border-gray-300 mx-2"></div>

                    <button
                      className="p-2 rounded-lg border-2 border-gray-300 text-gray-600 hover:border-blue-400 transition-all duration-300"
                      title="Font Size"
                    >
                      <Type className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-xs text-gray-500">Rich text formatting preview - format your transcription like Slack/Discord</p>
                </div>
              )}

              {/* Toolbar */}
              <div className="flex flex-wrap gap-3 mb-8 pb-6 border-b-2 border-gray-200 relative z-10">
                <Button 
                  onClick={handleCopy}
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white rounded-lg px-4 py-2 transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  {isCopied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {isCopied ? 'Copied!' : 'Copy'}
                </Button>
                <Button 
                  onClick={handleDownload}
                  className="flex items-center gap-2 bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 rounded-lg px-4 py-2 transition-all duration-300 shadow-md"
                >
                  <Download className="w-4 h-4" />
                  Download
                </Button>
                <Button 
                  onClick={toggleEdit}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 transition-all duration-300 shadow-md ${
                    isEditing
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white'
                      : 'bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  <Edit className="w-4 h-4" />
                  {isEditing ? 'Done Editing' : 'Edit'}
                </Button>
                <Button 
                  className="flex items-center gap-2 bg-white border-2 border-purple-600 text-purple-600 hover:bg-purple-50 rounded-lg px-4 py-2 transition-all duration-300 shadow-md"
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </Button>
              </div>

              {/* Transcription Text - Editable */}
              <div className="relative z-10">
                {isEditing ? (
                  <textarea
                    value={editableText}
                    onChange={(e) => setEditableText(e.target.value)}
                    className="w-full min-h-96 p-4 border-2 border-blue-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 resize-none font-light text-base md:text-lg text-gray-700 leading-relaxed"
                    style={{
                      fontWeight: textFormat.bold ? 'bold' : 'normal',
                      fontStyle: textFormat.italic ? 'italic' : 'normal',
                      textDecoration: textFormat.underline ? 'underline' : 'none',
                      color: textFormat.color,
                    }}
                  />
                ) : (
                  <div 
                    className="whitespace-pre-wrap text-gray-700 leading-relaxed text-base md:text-lg font-light"
                    style={{ color: textFormat.color }}
                  >
                    {editableText || transcription.text}
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-4 scale-in delay-300">
              <Link to="/record">
                <Button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white rounded-xl px-8 py-6 text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                  <Mic className="w-6 h-6" />
                  Record Another
                </Button>
              </Link>
              <Link to="/">
                <Button className="flex items-center gap-2 bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 rounded-xl px-8 py-6 text-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Output;