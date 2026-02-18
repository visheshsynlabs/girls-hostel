import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/', navOrder: 1 },
    { name: 'Rooms', path: '/rooms', navOrder: 2 },
    { name: 'Facilities', path: '/facilities', navOrder: 3 },
    { name: 'About', path: '/about', navOrder: 4 },
    { name: 'Contact', path: '/contact', navOrder: 5 }
  ].sort((a, b) => a.navOrder - b.navOrder);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#B8C1FF] to-[#F7C8D0] flex items-center justify-center">
              <Icon name="Home" className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-gray-900">SafeNest PG</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-gray-700 hover:text-[#B8C1FF] transition-colors duration-300 font-medium"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/enquire"
              className="px-6 py-2.5 bg-[#B8C1FF] text-white rounded-full font-medium hover:bg-[#9BA8FF] transition-all duration-300 active:scale-95"
            >
              Enquire Now
            </Link>
            <Link
              to="/login"
              className="px-6 py-2.5 border-2 border-[#B8C1FF] text-[#B8C1FF] rounded-full font-medium hover:bg-[#B8C1FF] hover:text-white transition-all duration-300 active:scale-95"
            >
              Login
            </Link>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <Icon name={isMenuOpen ? 'X' : 'Menu'} className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 animate-in slide-in-from-top-2">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="px-4 py-3 text-gray-700 hover:bg-[#B8C1FF]/10 rounded-2xl transition-colors font-medium"
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col gap-2 mt-4 px-4">
                <Link
                  to="/enquire"
                  onClick={() => setIsMenuOpen(false)}
                  className="py-3 bg-[#B8C1FF] text-white rounded-full font-medium text-center hover:bg-[#9BA8FF] transition-all duration-300 active:scale-95"
                >
                  Enquire Now
                </Link>
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="py-3 border-2 border-[#B8C1FF] text-[#B8C1FF] rounded-full font-medium text-center hover:bg-[#B8C1FF] hover:text-white transition-all duration-300 active:scale-95"
                >
                  Login
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;