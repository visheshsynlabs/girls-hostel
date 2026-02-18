import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const FacilitiesAmenities = () => {
  const [isVisible, setIsVisible] = useState({});
  const [activeTab, setActiveTab] = useState('all');
  const sectionRefs = useRef({});

  const allFacilities = [
    {
      id: 1,
      icon: 'Video',
      name: '24/7 CCTV Surveillance',
      description: 'Complete coverage of all common areas, entrances, and corridors with high-definition cameras monitored round the clock.',
      category: 'security',
      color: '#B8C1FF'
    },
    {
      id: 2,
      icon: 'Fingerprint',
      name: 'Biometric Entry System',
      description: 'State-of-the-art fingerprint and face recognition access control ensuring only authorized residents can enter.',
      category: 'security',
      color: '#B8C1FF'
    },
    {
      id: 3,
      icon: 'Zap',
      name: 'Power Backup',
      description: 'Uninterrupted power supply with automatic generator backup ensuring 24/7 electricity for all essential services.',
      category: 'utilities',
      color: '#7ED9D0'
    },
    {
      id: 4,
      icon: 'Droplets',
      name: 'RO Purified Water',
      description: 'Multi-stage RO water purification system providing safe drinking water at multiple points throughout the building.',
      category: 'utilities',
      color: '#7ED9D0'
    },
    {
      id: 5,
      icon: 'WashingMachine',
      name: 'Laundry Service',
      description: 'In-house laundry facility with washing machines and professional ironing services available at nominal charges.',
      category: 'utilities',
      color: '#7ED9D0'
    },
    {
      id: 6,
      icon: 'Sparkles',
      name: 'Daily Housekeeping',
      description: 'Professional housekeeping staff ensures spotless common areas, bathrooms, and corridors every single day.',
      category: 'utilities',
      color: '#7ED9D0'
    },
    {
      id: 7,
      icon: 'Tv',
      name: 'Common TV Room',
      description: 'Spacious entertainment room with large LED TV, comfortable seating, and DTH connection with 200+ channels.',
      category: 'leisure',
      color: '#F7C8D0'
    },
    {
      id: 8,
      icon: 'BookOpen',
      name: 'Dedicated Study Room',
      description: 'Air-conditioned study room with individual desks, good lighting, and a quiet environment for focused learning.',
      category: 'study',
      color: '#F7C8D0'
    },
    {
      id: 9,
      icon: 'Wifi',
      name: 'High-Speed Wi-Fi',
      description: '100 Mbps fiber optic internet connection available in all rooms and common areas with no data limits.',
      category: 'utilities',
      color: '#7ED9D0'
    },
    {
      id: 10,
      icon: 'ShieldCheck',
      name: 'Female Security Guards',
      description: 'Trained female security personnel stationed 24/7 at all entry points for enhanced safety and comfort.',
      category: 'security',
      color: '#B8C1FF'
    },
    {
      id: 11,
      icon: 'AirVent',
      name: 'Air Conditioning',
      description: 'All rooms and common areas are equipped with modern split AC units for year-round comfort.',
      category: 'utilities',
      color: '#7ED9D0'
    },
    {
      id: 12,
      icon: 'Flame',
      name: 'Hot Water Supply',
      description: '24/7 hot water availability through solar water heaters with electric backup for all bathrooms.',
      category: 'utilities',
      color: '#7ED9D0'
    }
  ];

  const securityFeatures = [
    {
      icon: 'Video',
      title: 'CCTV Monitoring',
      description: 'High-definition cameras cover every corner of the premises with 24/7 monitoring by trained staff.',
      stats: '50+ Cameras'
    },
    {
      icon: 'UserCheck',
      title: 'Visitor Management',
      description: 'Strict visitor verification process with ID registration and resident approval required for entry.',
      stats: '100% Verified'
    },
    {
      icon: 'Bell',
      title: 'Emergency Response',
      description: 'Panic buttons in all rooms connected to central security for immediate response within 2 minutes.',
      stats: '< 2 Min Response'
    },
    {
      icon: 'Users',
      title: 'Female-Only Staff',
      description: 'All security guards, housekeeping, and administrative staff are experienced women professionals.',
      stats: '100% Female'
    }
  ];

  const studyLeisureFeatures = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop&auto=format',
      title: 'Study Room',
      description: 'Quiet, air-conditioned space with individual study desks, high-speed Wi-Fi, and excellent lighting for focused studying.',
      features: ['Individual Desks', 'AC Environment', 'Power Outlets', 'Silent Zone']
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&h=400&fit=crop&auto=format',
      title: 'Common Lounge',
      description: 'Comfortable lounge area for relaxation, socializing with fellow residents, and unwinding after a long day.',
      features: ['Comfortable Seating', 'Board Games', 'Magazine Corner', 'Tea/Coffee']
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop&auto=format',
      title: 'TV & Entertainment Room',
      description: 'Large LED TV with DTH connection, comfortable seating for group viewing of movies and shows.',
      features: ['55" LED TV', '200+ Channels', 'Movie Nights', 'OTT Subscriptions']
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop&auto=format',
      title: 'Terrace Garden',
      description: 'Beautiful rooftop garden space for morning yoga, evening walks, and fresh air breaks.',
      features: ['Seating Area', 'Plants & Greenery', 'Yoga Space', 'Evening Views']
    }
  ];

  const utilitiesServices = [
    {
      icon: 'Zap',
      name: 'Power Backup',
      description: '100% power backup with automatic switchover',
      availability: '24/7'
    },
    {
      icon: 'Droplets',
      name: 'Water Supply',
      description: 'Municipal + borewell with RO purification',
      availability: '24/7'
    },
    {
      icon: 'Wifi',
      name: 'Internet',
      description: '100 Mbps fiber with backup connection',
      availability: '24/7'
    },
    {
      icon: 'WashingMachine',
      name: 'Laundry',
      description: 'Washing machines + ironing service',
      availability: '7 AM - 9 PM'
    },
    {
      icon: 'Sparkles',
      name: 'Housekeeping',
      description: 'Daily cleaning of rooms and common areas',
      availability: '6 AM - 8 PM'
    },
    {
      icon: 'Wrench',
      name: 'Maintenance',
      description: 'Quick repairs and technical support',
      availability: 'On Request'
    },
    {
      icon: 'Refrigerator',
      name: 'Common Refrigerator',
      description: 'Shared fridge space for personal items',
      availability: '24/7'
    },
    {
      icon: 'Car',
      name: 'Parking',
      description: 'Secure two-wheeler parking space',
      availability: '24/7'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Facilities', icon: 'LayoutGrid' },
    { id: 'security', name: 'Security', icon: 'Shield' },
    { id: 'utilities', name: 'Utilities', icon: 'Settings' },
    { id: 'study', name: 'Study', icon: 'BookOpen' },
    { id: 'leisure', name: 'Leisure', icon: 'Coffee' }
  ];

  const filteredFacilities = activeTab === 'all' 
    ? allFacilities 
    : allFacilities.filter(f => f.category === activeTab);

  useEffect(() => {
    const observers = {};
    const sections = ['hero', 'grid', 'security', 'study', 'utilities'];
    
    sections.forEach(section => {
      observers[section] = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [section]: true }));
          }
        },
        { threshold: 0.1 }
      );

      if (sectionRefs.current[section]) {
        observers[section].observe(sectionRefs.current[section]);
      }
    });

    return () => {
      Object.values(observers).forEach(observer => observer.disconnect());
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFBFE] font-['Roboto',sans-serif]">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section 
          ref={el => sectionRefs.current.hero = el}
          className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1920&h=1080&fit=crop&auto=format"
              alt="Modern facilities"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/1920x1080/B8C1FF/ffffff?text=Facilities';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-white/75" />
          </div>

          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-[#B8C1FF]/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#7ED9D0]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-3xl">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#7ED9D0]/20 text-[#4ABFB0] rounded-full text-sm font-medium mb-6 transition-all duration-700 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="Sparkles" className="w-4 h-4" />
                Premium Amenities
              </span>

              <h1
                className={`text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 transition-all duration-700 delay-100 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                World-Class{' '}
                <span className="bg-gradient-to-r from-[#B8C1FF] to-[#7ED9D0] bg-clip-text text-transparent">
                  Facilities
                </span>
                {' '}& Amenities
              </h1>

              <p
                className={`text-lg md:text-xl text-gray-600 mb-8 leading-relaxed transition-all duration-700 delay-200 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Experience comfort, safety, and convenience with our comprehensive range of facilities designed specifically for the modern woman's needs.
              </p>

              <div
                className={`flex flex-wrap gap-4 transition-all duration-700 delay-300 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <a
                  href="#facilities"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#B8C1FF] text-white rounded-full font-semibold text-lg hover:bg-[#9BA8FF] hover:scale-[1.02] transition-all duration-300 active:scale-95 shadow-lg shadow-[#B8C1FF]/30"
                >
                  <Icon name="Eye" className="w-5 h-5" />
                  Explore Facilities
                </a>
                <Link
                  to="/enquire"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white border-2 border-[#7ED9D0] text-[#7ED9D0] rounded-full font-semibold text-lg hover:bg-[#7ED9D0] hover:text-white transition-all duration-300 active:scale-95"
                >
                  <Icon name="Calendar" className="w-5 h-5" />
                  Schedule Visit
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Facilities Grid Section */}
        <section
          id="facilities"
          ref={el => sectionRefs.current.grid = el}
          className="py-16 md:py-24 bg-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#B8C1FF]/20 text-[#6B7AE8] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.grid ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="LayoutGrid" className="w-4 h-4" />
                Complete Overview
              </span>
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible.grid ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                All{' '}
                <span className="bg-gradient-to-r from-[#B8C1FF] to-[#F7C8D0] bg-clip-text text-transparent">Facilities</span>
              </h2>
              <p
                className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible.grid ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Filter by category to explore our comprehensive range of amenities
              </p>
            </div>

            {/* Category Tabs */}
            <div
              className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-700 delay-300 ${isVisible.grid ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${activeTab === cat.id ? 'bg-[#B8C1FF] text-white shadow-lg shadow-[#B8C1FF]/30' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  <Icon name={cat.icon} className="w-4 h-4" />
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Facilities Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredFacilities.map((facility, index) => (
                <div
                  key={facility.id}
                  className={`group p-6 bg-gradient-to-br from-white to-[#FFFBFE] rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-transparent hover:-translate-y-2 ${isVisible.grid ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${400 + index * 50}ms` }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${facility.color}20` }}
                  >
                    <Icon name={facility.icon} className="w-7 h-7" style={{ color: facility.color }} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{facility.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{facility.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Security Features Section */}
        <section
          ref={el => sectionRefs.current.security = el}
          className="py-16 md:py-24 bg-gradient-to-br from-[#B8C1FF]/10 via-white to-[#F7C8D0]/10"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span
                  className={`inline-flex items-center gap-2 px-4 py-2 bg-[#B8C1FF]/20 text-[#6B7AE8] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.security ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                >
                  <Icon name="Shield" className="w-4 h-4" />
                  Your Safety First
                </span>
                <h2
                  className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 transition-all duration-700 delay-100 ${isVisible.security ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                >
                  Uncompromising{' '}
                  <span className="bg-gradient-to-r from-[#B8C1FF] to-[#7ED9D0] bg-clip-text text-transparent">Security</span>
                </h2>
                <p
                  className={`text-gray-600 text-lg mb-8 leading-relaxed transition-all duration-700 delay-200 ${isVisible.security ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                >
                  We understand that safety is your top priority. Our multi-layered security system ensures you can focus on your goals while we take care of your safety.
                </p>

                <div className="space-y-4">
                  {securityFeatures.map((feature, index) => (
                    <div
                      key={feature.title}
                      className={`flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 ${isVisible.security ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
                      style={{ transitionDelay: `${300 + index * 100}ms` }}
                    >
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#B8C1FF] to-[#9BA8FF] flex items-center justify-center flex-shrink-0">
                        <Icon name={feature.icon} className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-bold text-gray-900">{feature.title}</h3>
                          <span className="text-xs font-semibold text-[#B8C1FF] bg-[#B8C1FF]/10 px-2 py-1 rounded-full">
                            {feature.stats}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`relative transition-all duration-700 delay-400 ${isVisible.security ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&auto=format"
                    alt="Security monitoring"
                    className="w-full h-auto object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/800x600/B8C1FF/ffffff?text=Security';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#B8C1FF]/30 to-transparent" />
                </div>
                
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -left-6 p-4 bg-white rounded-2xl shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                      <Icon name="CheckCircle" className="w-6 h-6 text-green-500" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">100% Safe</p>
                      <p className="text-xs text-gray-500">Zero incidents reported</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Study & Leisure Section */}
        <section
          ref={el => sectionRefs.current.study = el}
          className="py-16 md:py-24 bg-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 md:mb-16">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#F7C8D0]/20 text-[#E8A0AA] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.study ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="BookOpen" className="w-4 h-4" />
                Work & Play
              </span>
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible.study ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Study &{' '}
                <span className="bg-gradient-to-r from-[#F7C8D0] to-[#B8C1FF] bg-clip-text text-transparent">Leisure Spaces</span>
              </h2>
              <p
                className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible.study ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Dedicated spaces for focused study and relaxing leisure activities
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {studyLeisureFeatures.map((feature, index) => (
                <div
                  key={feature.id}
                  className={`group bg-gradient-to-br from-white to-[#FFFBFE] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-transparent ${isVisible.study ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${300 + index * 150}ms` }}
                >
                  <div className="relative overflow-hidden">
                    <div className="aspect-[16/10]">
                      <img
                        src={feature.image}
                        alt={feature.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://placehold.co/600x400/F7C8D0/ffffff?text=' + feature.title;
                        }}
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-gray-900 text-xl mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{feature.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {feature.features.map((feat) => (
                        <span
                          key={feat}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#B8C1FF]/10 text-[#6B7AE8] rounded-full text-xs font-medium"
                        >
                          <Icon name="Check" className="w-3 h-3" />
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Utilities & Services Section */}
        <section
          ref={el => sectionRefs.current.utilities = el}
          className="py-16 md:py-24 bg-gradient-to-b from-[#FFFBFE] to-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 md:mb-16">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#7ED9D0]/20 text-[#4ABFB0] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.utilities ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="Settings" className="w-4 h-4" />
                Essential Services
              </span>
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible.utilities ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Utilities &{' '}
                <span className="bg-gradient-to-r from-[#7ED9D0] to-[#B8C1FF] bg-clip-text text-transparent">Services</span>
              </h2>
              <p
                className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible.utilities ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                All essential utilities and services you need for a comfortable stay
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {utilitiesServices.map((service, index) => (
                <div
                  key={service.name}
                  className={`group p-6 bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-[#7ED9D0]/30 hover:-translate-y-2 ${isVisible.utilities ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${300 + index * 75}ms` }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7ED9D0]/20 to-[#B8C1FF]/20 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <Icon name={service.icon} className="w-6 h-6 text-[#7ED9D0]" />
                    </div>
                    <span className="text-xs font-semibold text-[#7ED9D0] bg-[#7ED9D0]/10 px-2.5 py-1 rounded-full">
                      {service.availability}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{service.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>

            {/* CTA Banner */}
            <div
              className={`mt-16 p-8 md:p-12 bg-gradient-to-r from-[#B8C1FF] to-[#9BA8FF] rounded-3xl shadow-xl text-white text-center transition-all duration-700 delay-700 ${isVisible.utilities ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Experience Premium Living?</h3>
              <p className="text-white/90 mb-8 max-w-2xl mx-auto">
                Schedule a visit to see our facilities in person and find the perfect room for yourself.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/enquire"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#B8C1FF] rounded-full font-semibold hover:bg-gray-100 hover:scale-[1.02] transition-all duration-300 active:scale-95"
                >
                  <Icon name="MessageCircle" className="w-5 h-5" />
                  Enquire Now
                </Link>
                <a
                  href="tel:+919876543210"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white/20 backdrop-blur text-white rounded-full font-semibold hover:bg-white/30 transition-all duration-300 active:scale-95"
                >
                  <Icon name="Phone" className="w-5 h-5" />
                  Call Us Now
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FacilitiesAmenities;