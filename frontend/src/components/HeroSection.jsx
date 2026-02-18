import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1920&h=1080&fit=crop&auto=format"
          alt="Modern living space"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/1920x1080/B8C1FF/ffffff?text=SafeNest+PG';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-transparent" />
      </div>

      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-[#B8C1FF]/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-[#F7C8D0]/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-[#7ED9D0]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-2xl">
          <div
            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#B8C1FF]/20 text-[#6B7AE8] rounded-full text-sm font-medium mb-6">
              <Icon name="Shield" className="w-4 h-4" />
              Trusted by 500+ Parents
            </span>
          </div>

          <h1
            className={`text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            A Safe, Comfortable &{' '}
            <span className="bg-gradient-to-r from-[#B8C1FF] to-[#F7C8D0] bg-clip-text text-transparent">
              Caring Home
            </span>{' '}
            for Girls
          </h1>

          <p
            className={`text-lg md:text-xl text-gray-600 mb-8 leading-relaxed transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            Experience premium living with 24/7 security, hygienic environment, nutritious meals, and a study-friendly atmosphere designed for your success and peace of mind.
          </p>

          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <Link
              to="/enquire"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#B8C1FF] text-white rounded-full font-semibold text-lg hover:bg-[#9BA8FF] hover:scale-[1.02] transition-all duration-300 active:scale-95 shadow-lg shadow-[#B8C1FF]/30"
            >
              <Icon name="MessageCircle" className="w-5 h-5" />
              Enquire Now
            </Link>
            <Link
              to="/visit"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-[#B8C1FF] text-[#B8C1FF] rounded-full font-semibold text-lg hover:bg-[#B8C1FF] hover:text-white transition-all duration-300 active:scale-95"
            >
              <Icon name="Calendar" className="w-5 h-5" />
              Book a Visit
            </Link>
          </div>

          <div
            className={`flex flex-wrap items-center gap-6 mt-10 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-[#B8C1FF] to-[#F7C8D0]" />
                ))}
              </div>
              <span className="text-sm text-gray-600 font-medium">100+ Happy Residents</span>
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Icon key={i} name="Star" className="w-5 h-5 text-amber-400 fill-current" />
              ))}
              <span className="text-sm text-gray-600 font-medium ml-2">4.9 Rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;