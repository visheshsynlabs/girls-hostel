import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

const KeyHighlights = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const highlights = [
    {
      icon: 'ShieldCheck',
      title: '24/7 Security',
      description: 'Round-the-clock security with trained female guards',
      color: '#B8C1FF'
    },
    {
      icon: 'Video',
      title: 'CCTV Surveillance',
      description: 'Complete CCTV coverage in all common areas',
      color: '#F7C8D0'
    },
    {
      icon: 'Utensils',
      title: 'Nutritious Meals',
      description: 'Hygienic home-cooked meals 3 times a day',
      color: '#7ED9D0'
    },
    {
      icon: 'Wifi',
      title: 'High-Speed Wi-Fi',
      description: '100 Mbps fiber connection throughout',
      color: '#B8C1FF'
    },
    {
      icon: 'BookOpen',
      title: 'Study-Friendly',
      description: 'Dedicated study rooms with AC & power backup',
      color: '#F7C8D0'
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
    <section ref={sectionRef} className="py-16 md:py-24 bg-gradient-to-b from-white to-[#FFFBFE]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <span
            className={`inline-flex items-center gap-2 px-4 py-2 bg-[#7ED9D0]/20 text-[#4ABFB0] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            <Icon name="Sparkles" className="w-4 h-4" />
            Why Choose Us
          </span>
          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            Everything You Need,{' '}
            <span className="bg-gradient-to-r from-[#B8C1FF] to-[#7ED9D0] bg-clip-text text-transparent">In One Place</span>
          </h2>
          <p
            className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            We understand what matters most to you and your family. Here's what makes us special.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              className={`group p-6 bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-transparent hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${item.color}20` }}
              >
                <Icon name={item.icon} className="w-7 h-7" style={{ color: item.color }} />
              </div>
              <h3 className="font-semibold text-gray-900 text-lg mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyHighlights;