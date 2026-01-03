import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Mic } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-blue-600">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
              <Mic className="w-5 h-5 text-blue-600" />
            </div>
            <span className="font-display text-2xl font-bold text-white">Oscar</span>
          </Link>

          {/* CTA Button */}
          <div>
            <Link to="/">
              <Button variant="default" size="lg" className="gap-2 bg-white text-blue-600 hover:bg-gray-100">
                <Mic className="w-4 h-4" />
                Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;