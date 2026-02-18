import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

const FacilitiesSnapshot = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const facilities = [
    { icon: 'AirVent', name: 'Air Conditioning', description: 'All rooms are AC equipped' },
    { icon: 'Wifi', name: 'High-Speed WiFi', description: '100 Mbps fiber connection' },
    { icon: 'Droplets', name: 'Hot Water', description: '24/7 hot water supply' },
    { icon: 'WashingMachine', name: 'Laundry Service', description: 'Weekly laundry included' },
    { icon: 'Zap', name: 'Power Backup', description: 'Uninterrupted power supply' },
    { icon: 'ShieldCheck', name: '24/7 Security', description: 'Female guards & CCTV' },
    { icon: 'Car', name: 'Parking Space', description: 'Two-wheeler parking' },
    { icon: 'Refrigerator', name: 'Refrigerator', description: 'Common area refrigerator' },
    { icon: 'Tv', name: 'TV Room', description: 'Common TV lounge' },
    { icon: 'BookOpen', name: 'Study Room', description: 'Quiet study environment' },
    { icon: 'Utensils', name: 'Dining Hall', description: 'Spacious dining area' },
    { icon: 'Phone', name: 'Intercom', description: 'Room-to-reception intercom' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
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
            <Icon name="Grid3x3" className="w-4 h-4" />
            Amenities
          </span>
          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            Premium{' '}
            <span className="bg-gradient-to-r from-[#7ED9D0] to-[#B8C1FF] bg-clip-text text-transparent">Facilities</span>
          </h2>
          <p
            className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            Everything you need for a comfortable and productive stay
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 md:gap-6">
          {facilities.map((facility, index) => (
            <div
              key={facility.name}
              className={`group p-4 md:p-6 bg-white rounded-3xl shadow-sm hover:shadow-lg transition-all duration-500 border border-gray-100 hover:border-[#B8C1FF]/30 text-center hover:-translate-y-1 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-[#B8C1FF]/20 to-[#7ED9D0]/20 flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110">
                <Icon name={facility.icon} className="w-6 h-6 text-[#6B7AE8]" />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm mb-1">{facility.name}</h3>
              <p className="text-gray-500 text-xs leading-relaxed hidden md:block">{facility.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSnapshot;