import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

const StickyCTA = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsVisible(scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 md:hidden transition-transform duration-500 ${isVisible ? 'translate-y-0' : 'translate-y-full'}`}
    >
      <div className="bg-white/95 backdrop-blur-lg border-t border-gray-200 px-4 py-3 shadow-2xl">
        <div className="flex items-center gap-3">
          <Link
            to="/enquire"
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 bg-[#B8C1FF] text-white rounded-full font-semibold hover:bg-[#9BA8FF] transition-all duration-300 active:scale-95"
          >
            <Icon name="MessageCircle" className="w-5 h-5" />
            Enquire Now
          </Link>
          <a
            href="tel:+919876543210"
            className="w-12 h-12 flex items-center justify-center bg-[#7ED9D0] text-white rounded-full hover:bg-[#5FC9C0] transition-all duration-300 active:scale-95"
            aria-label="Call us"
          >
            <Icon name="Phone" className="w-5 h-5" />
          </a>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 flex items-center justify-center bg-green-500 text-white rounded-full hover:bg-green-600 transition-all duration-300 active:scale-95"
            aria-label="WhatsApp"
          >
            <Icon name="MessageCircle" className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default StickyCTA;