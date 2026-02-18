import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

const SafetyTrust = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const badges = [
    {
      icon: 'Video',
      title: 'CCTV 24/7',
      description: 'Complete surveillance coverage'
    },
    {
      icon: 'UserCheck',
      title: 'Female Staff Only',
      description: 'All staff members are women'
    },
    {
      icon: 'ShieldCheck',
      title: 'Verified Visitors',
      description: 'Strict visitor verification'
    },
    {
      icon: 'Sparkles',
      title: 'Hygiene Assured',
      description: 'Daily cleaning & sanitization'
    },
    {
      icon: 'Bell',
      title: 'Emergency Response',
      description: 'Quick emergency protocols'
    },
    {
      icon: 'Lock',
      title: 'Biometric Access',
      description: 'Secure entry system'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-gradient-to-br from-[#B8C1FF]/10 via-[#F7C8D0]/10 to-[#7ED9D0]/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <span
            className={`inline-flex items-center gap-2 px-4 py-2 bg-white text-[#6B7AE8] rounded-full text-sm font-medium mb-4 shadow-sm transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            <Icon name="Shield" className="w-4 h-4" />
            Your Safety First
          </span>
          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            Safety &{' '}
            <span className="bg-gradient-to-r from-[#B8C1FF] to-[#7ED9D0] bg-clip-text text-transparent">Trust Assured</span>
          </h2>
          <p
            className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            We understand parents' concerns. Here's how we ensure complete safety and peace of mind.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {badges.map((badge, index) => (
            <div
              key={badge.title}
              className={`group p-6 bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 text-center hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#B8C1FF] to-[#7ED9D0] flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <Icon name={badge.icon} className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">{badge.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{badge.description}</p>
            </div>
          ))}
        </div>

        <div className={`mt-12 p-6 md:p-8 bg-white rounded-3xl shadow-lg flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#B8C1FF] to-[#F7C8D0] flex items-center justify-center">
              <Icon name="Phone" className="w-7 h-7 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-lg">24/7 Helpline for Parents</h4>
              <p className="text-gray-500">Call us anytime for updates about your daughter</p>
            </div>
          </div>
          <a
            href="tel:+919876543210"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#B8C1FF] text-white rounded-full font-semibold hover:bg-[#9BA8FF] hover:scale-[1.02] transition-all duration-300 active:scale-95 shadow-lg shadow-[#B8C1FF]/30"
          >
            <Icon name="Phone" className="w-5 h-5" />
            +91 98765 43210
          </a>
        </div>
      </div>
    </section>
  );
};

export default SafetyTrust;