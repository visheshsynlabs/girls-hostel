import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const AboutUs = () => {
  const [isVisible, setIsVisible] = useState({});
  const [activeValue, setActiveValue] = useState(0);
  const sectionRefs = useRef({});

  const missionVisionData = {
    mission: {
      title: 'Our Mission',
      description: 'To provide a safe, nurturing, and empowering living environment for young women pursuing their education and careers. We strive to create a home away from home where every resident feels secure, supported, and inspired to achieve their goals.',
      icon: 'Target',
      color: '#B8C1FF'
    },
    vision: {
      title: 'Our Vision',
      description: 'To be the most trusted and preferred accommodation choice for women across the city, known for our unwavering commitment to safety, comfort, and holistic well-being of our residents.',
      icon: 'Eye',
      color: '#7ED9D0'
    }
  };

  const managementTeam = [
    {
      id: 1,
      name: 'Mrs. Lakshmi Sharma',
      role: 'Founder & Director',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&auto=format',
      description: 'With over 20 years of experience in hospitality management, Mrs. Sharma founded SafeNest PG with a vision to create a safe haven for young women.',
      qualifications: ['MBA in Hospitality', '20+ Years Experience', 'Women Safety Advocate']
    },
    {
      id: 2,
      name: 'Mrs. Priya Menon',
      role: 'Chief Warden',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&auto=format',
      description: 'A former school principal with 15 years of experience in student welfare, Mrs. Menon ensures every resident receives personalized care and attention.',
      qualifications: ['M.Ed in Student Counseling', '15+ Years Experience', 'First Aid Certified']
    },
    {
      id: 3,
      name: 'Ms. Anjali Reddy',
      role: 'Operations Manager',
      image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop&auto=format',
      description: 'Ms. Reddy handles the day-to-day operations ensuring smooth functioning of all facilities and services at SafeNest PG.',
      qualifications: ['BBA in Operations', '8+ Years Experience', 'Quality Management Certified']
    }
  ];

  const experienceStats = [
    { number: '15+', label: 'Years of Excellence', icon: 'Award' },
    { number: '500+', label: 'Happy Residents', icon: 'Users' },
    { number: '100%', label: 'Safety Record', icon: 'Shield' },
    { number: '24/7', label: 'Support Available', icon: 'Clock' }
  ];

  const coreValues = [
    {
      title: 'Safety First',
      description: 'Multi-layered security with CCTV, biometric access, and trained female guards ensures complete safety.',
      icon: 'ShieldCheck',
      color: '#B8C1FF'
    },
    {
      title: 'Cleanliness',
      description: 'Daily housekeeping, regular sanitization, and strict hygiene protocols maintain pristine living conditions.',
      icon: 'Sparkles',
      color: '#7ED9D0'
    },
    {
      title: 'Discipline',
      description: 'Structured timings and guidelines create a conducive environment for study and personal growth.',
      icon: 'BookOpen',
      color: '#F7C8D0'
    },
    {
      title: 'Support',
      description: 'Caring staff available round the clock to address any concerns and provide emotional support.',
      icon: 'Heart',
      color: '#B8C1FF'
    }
  ];

  const certifications = [
    { name: 'FSSAI Certified', icon: 'BadgeCheck', description: 'Food Safety Compliant' },
    { name: 'Fire Safety', icon: 'Flame', description: 'NOC Approved' },
    { name: 'Police Verified', icon: 'Shield', description: 'Background Checked' },
    { name: 'Women Safety', icon: 'UserCheck', description: 'SHE Team Registered' },
    { name: 'Hygiene Certified', icon: 'Sparkles', description: 'Health Dept. Approved' },
    { name: 'Quality Assured', icon: 'Award', description: 'ISO Standards' }
  ];

  const safetyFeatures = [
    {
      title: '24/7 CCTV Surveillance',
      description: 'High-definition cameras monitoring all common areas and entry points.',
      icon: 'Video'
    },
    {
      title: 'Biometric Access Control',
      description: 'Fingerprint-based entry system for authorized residents only.',
      icon: 'Fingerprint'
    },
    {
      title: 'Female Security Staff',
      description: 'Trained female guards stationed at all entry points 24/7.',
      icon: 'UserCheck'
    },
    {
      title: 'Emergency Response',
      description: 'Panic buttons in rooms with instant alert to security control.',
      icon: 'Bell'
    },
    {
      title: 'Visitor Management',
      description: 'Strict verification and registration of all visitors.',
      icon: 'ClipboardCheck'
    },
    {
      title: 'Night Curfew',
      description: 'Structured timings ensuring safety during late hours.',
      icon: 'Moon'
    }
  ];

  useEffect(() => {
    const observers = {};
    const sections = ['hero', 'mission', 'team', 'experience', 'values', 'safety'];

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

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveValue(prev => (prev + 1) % coreValues.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [coreValues.length]);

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
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=1080&fit=crop&auto=format"
              alt="Team collaboration"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/1920x1080/B8C1FF/ffffff?text=About+Us';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-white/75" />
          </div>

          <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-[#B8C1FF]/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-[#F7C8D0]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-3xl">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#B8C1FF]/20 text-[#6B7AE8] rounded-full text-sm font-medium mb-6 transition-all duration-700 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="Info" className="w-4 h-4" />
                About SafeNest PG
              </span>

              <h1
                className={`text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 transition-all duration-700 delay-100 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                A Legacy of{' '}
                <span className="bg-gradient-to-r from-[#B8C1FF] to-[#F7C8D0] bg-clip-text text-transparent">
                  Trust & Care
                </span>
              </h1>

              <p
                className={`text-lg md:text-xl text-gray-600 mb-8 leading-relaxed transition-all duration-700 delay-200 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                For over 15 years, we've been providing safe, comfortable, and nurturing accommodation for young women. Our commitment to excellence has made us the most trusted PG in the city.
              </p>

              <div
                className={`flex flex-wrap gap-4 transition-all duration-700 delay-300 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Link
                  to="/enquire"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#B8C1FF] text-white rounded-full font-semibold text-lg hover:bg-[#9BA8FF] hover:scale-[1.02] transition-all duration-300 active:scale-95 shadow-lg shadow-[#B8C1FF]/30"
                >
                  <Icon name="MessageCircle" className="w-5 h-5" />
                  Get in Touch
                </Link>
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white border-2 border-[#B8C1FF] text-[#B8C1FF] rounded-full font-semibold text-lg hover:bg-[#B8C1FF] hover:text-white transition-all duration-300 active:scale-95"
                >
                  <Icon name="Camera" className="w-5 h-5" />
                  View Gallery
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section
          ref={el => sectionRefs.current.mission = el}
          className="py-16 md:py-24 bg-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 md:mb-16">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#7ED9D0]/20 text-[#4ABFB0] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.mission ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="Compass" className="w-4 h-4" />
                Our Purpose
              </span>
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible.mission ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Mission &{' '}
                <span className="bg-gradient-to-r from-[#7ED9D0] to-[#B8C1FF] bg-clip-text text-transparent">Vision</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {Object.values(missionVisionData).map((item, index) => (
                <div
                  key={item.title}
                  className={`p-8 md:p-10 bg-gradient-to-br from-white to-[#FFFBFE] rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-transparent hover:-translate-y-2 ${isVisible.mission ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${300 + index * 150}ms` }}
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <Icon name={item.icon} className="w-8 h-8" style={{ color: item.color }} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-lg">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Management Team Section */}
        <section
          ref={el => sectionRefs.current.team = el}
          className="py-16 md:py-24 bg-gradient-to-b from-[#FFFBFE] to-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 md:mb-16">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#F7C8D0]/20 text-[#E8A0AA] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.team ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="Users" className="w-4 h-4" />
                Leadership
              </span>
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible.team ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Meet Our{' '}
                <span className="bg-gradient-to-r from-[#F7C8D0] to-[#B8C1FF] bg-clip-text text-transparent">Management Team</span>
              </h2>
              <p
                className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible.team ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Experienced professionals dedicated to creating a safe and nurturing environment
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {managementTeam.map((member, index) => (
                <div
                  key={member.id}
                  className={`group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-transparent hover:-translate-y-2 ${isVisible.team ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${300 + index * 150}ms` }}
                >
                  <div className="relative overflow-hidden">
                    <div className="aspect-square">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = `https://placehold.co/400x400/B8C1FF/ffffff?text=${encodeURIComponent(member.name.split(' ')[0])}`;
                        }}
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                    <p className="text-[#B8C1FF] font-medium mb-3">{member.role}</p>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{member.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {member.qualifications.map((qual) => (
                        <span
                          key={qual}
                          className="px-3 py-1 bg-[#B8C1FF]/10 text-[#6B7AE8] rounded-full text-xs font-medium"
                        >
                          {qual}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience & Trust Section */}
        <section
          ref={el => sectionRefs.current.experience = el}
          className="py-16 md:py-24 bg-gradient-to-r from-[#B8C1FF] to-[#9BA8FF] text-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 transition-all duration-700 ${isVisible.experience ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Years of Trust & Excellence
              </h2>
              <p
                className={`text-white/90 max-w-2xl mx-auto text-lg transition-all duration-700 delay-100 ${isVisible.experience ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Our track record speaks for itself
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {experienceStats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`text-center p-6 bg-white/10 backdrop-blur-sm rounded-3xl hover:bg-white/20 transition-all duration-300 ${isVisible.experience ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${200 + index * 100}ms` }}
                >
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-white/20 flex items-center justify-center mb-4">
                    <Icon name={stat.icon} className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                  <div className="text-white/80 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div
              className={`mt-16 transition-all duration-700 delay-500 ${isVisible.experience ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <h3 className="text-center text-xl font-semibold mb-8">Certifications & Compliance</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {certifications.map((cert) => (
                  <div
                    key={cert.name}
                    className="flex items-center gap-3 px-5 py-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
                  >
                    <Icon name={cert.icon} className="w-5 h-5" />
                    <div>
                      <div className="font-medium text-sm">{cert.name}</div>
                      <div className="text-white/70 text-xs">{cert.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section
          ref={el => sectionRefs.current.values = el}
          className="py-16 md:py-24 bg-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span
                  className={`inline-flex items-center gap-2 px-4 py-2 bg-[#B8C1FF]/20 text-[#6B7AE8] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.values ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                >
                  <Icon name="Heart" className="w-4 h-4" />
                  Our Values
                </span>
                <h2
                  className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 transition-all duration-700 delay-100 ${isVisible.values ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                >
                  What We{' '}
                  <span className="bg-gradient-to-r from-[#B8C1FF] to-[#7ED9D0] bg-clip-text text-transparent">Stand For</span>
                </h2>
                <p
                  className={`text-gray-600 text-lg mb-8 leading-relaxed transition-all duration-700 delay-200 ${isVisible.values ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                >
                  Our core values guide everything we do. From the way we maintain our facilities to how we interact with residents and their families.
                </p>

                <div className="space-y-4">
                  {coreValues.map((value, index) => (
                    <button
                      key={value.title}
                      onClick={() => setActiveValue(index)}
                      className={`w-full flex items-start gap-4 p-4 rounded-2xl text-left transition-all duration-300 ${activeValue === index ? 'bg-gradient-to-r from-[#B8C1FF]/10 to-[#7ED9D0]/10 shadow-lg' : 'bg-gray-50 hover:bg-gray-100'}`}
                    >
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300"
                        style={{ backgroundColor: activeValue === index ? `${value.color}30` : `${value.color}15` }}
                      >
                        <Icon name={value.icon} className="w-6 h-6" style={{ color: value.color }} />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">{value.title}</h3>
                        <p className={`text-sm text-gray-600 transition-all duration-300 ${activeValue === index ? 'opacity-100 max-h-20' : 'opacity-70 max-h-0 overflow-hidden md:max-h-20 md:opacity-70'}`}>
                          {value.description}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div
                className={`relative transition-all duration-700 delay-400 ${isVisible.values ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop&auto=format"
                    alt="Team working together"
                    className="w-full h-auto object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/800x600/B8C1FF/ffffff?text=Our+Values';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#B8C1FF]/30 to-transparent" />
                </div>

                {/* Floating Card */}
                <div className="absolute -bottom-6 -left-6 p-5 bg-white rounded-2xl shadow-xl max-w-xs">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <Icon name="TrendingUp" className="w-5 h-5 text-green-500" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">98% Satisfaction</p>
                      <p className="text-xs text-gray-500">Parent feedback score</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Safety & Discipline Section */}
        <section
          ref={el => sectionRefs.current.safety = el}
          className="py-16 md:py-24 bg-gradient-to-b from-[#FFFBFE] to-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 md:mb-16">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#7ED9D0]/20 text-[#4ABFB0] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.safety ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="Shield" className="w-4 h-4" />
                Safety First
              </span>
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible.safety ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Safety &{' '}
                <span className="bg-gradient-to-r from-[#7ED9D0] to-[#B8C1FF] bg-clip-text text-transparent">Discipline Focus</span>
              </h2>
              <p
                className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible.safety ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Comprehensive security measures ensuring peace of mind for residents and their families
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {safetyFeatures.map((feature, index) => (
                <div
                  key={feature.title}
                  className={`group p-6 bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-[#7ED9D0]/30 hover:-translate-y-2 ${isVisible.safety ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7ED9D0]/20 to-[#B8C1FF]/20 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                    <Icon name={feature.icon} className="w-7 h-7 text-[#7ED9D0]" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* CTA Banner */}
            <div
              className={`mt-16 p-8 md:p-12 bg-gradient-to-r from-[#7ED9D0] to-[#5FC9C0] rounded-3xl shadow-xl text-white text-center transition-all duration-700 delay-600 ${isVisible.safety ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Want to Know More?</h3>
              <p className="text-white/90 mb-8 max-w-2xl mx-auto">
                Schedule a visit to meet our team and see our safety measures in action.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/enquire"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#7ED9D0] rounded-full font-semibold hover:bg-gray-100 hover:scale-[1.02] transition-all duration-300 active:scale-95"
                >
                  <Icon name="Calendar" className="w-5 h-5" />
                  Schedule a Visit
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

export default AboutUs;