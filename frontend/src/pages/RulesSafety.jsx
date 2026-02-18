import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const RulesSafety = () => {
  const [expandedRules, setExpandedRules] = useState({});
  const [isVisible, setIsVisible] = useState({});
  const sectionRefs = useRef({});

  const rulesCategories = [
    {
      id: 'entry-exit',
      title: 'Entry & Exit Timings',
      icon: 'Clock',
      color: '#B8C1FF',
      rules: [
        {
          title: 'Regular Entry/Exit Hours',
          content: 'The main gate is open from 6:00 AM to 10:00 PM daily. All residents are expected to be inside the premises by 10:00 PM. This timing ensures the safety and security of all residents.'
        },
        {
          title: 'Late Entry Permission',
          content: 'In case of late arrival (after 10:00 PM), prior permission must be obtained from the warden at least 24 hours in advance. Emergency situations will be handled on a case-by-case basis with proper documentation.'
        },
        {
          title: 'Night Out Policy',
          content: 'Night outs are permitted with written consent from parents/guardians. A night out form must be submitted to the warden 48 hours in advance. Maximum 4 night outs are allowed per month.'
        },
        {
          title: 'Holiday Leave',
          content: 'For extended leaves during holidays, residents must inform the warden at least one week in advance. Parent/guardian confirmation via phone call is mandatory for leaves exceeding 3 days.'
        }
      ]
    },
    {
      id: 'visitor',
      title: 'Visitor Policy',
      icon: 'Users',
      color: '#7ED9D0',
      rules: [
        {
          title: 'Visiting Hours',
          content: 'Visitors are allowed between 10:00 AM to 7:00 PM on all days. All visitors must register at the reception with valid ID proof. Visitors are only permitted in the common areas and visitor lounge.'
        },
        {
          title: 'Parent/Guardian Visits',
          content: 'Parents and guardians are welcome to visit during designated hours. For first-time visits, prior intimation to the warden is appreciated. Room visits by parents are allowed with warden permission.'
        },
        {
          title: 'Male Visitor Restrictions',
          content: 'Male visitors (including relatives) are strictly restricted to the ground floor visitor area only. They are not permitted beyond the reception area under any circumstances. This policy ensures the privacy and comfort of all residents.'
        },
        {
          title: 'Friend Visits',
          content: 'Friends can visit during designated hours but must leave by 7:00 PM. Overnight stays of visitors are not permitted. Residents are responsible for their guests\' conduct during the visit.'
        }
      ]
    },
    {
      id: 'discipline',
      title: 'Discipline Guidelines',
      icon: 'BookOpen',
      color: '#F7C8D0',
      rules: [
        {
          title: 'Noise & Quiet Hours',
          content: 'Quiet hours are observed from 10:00 PM to 7:00 AM. During these hours, residents must maintain silence to ensure a peaceful environment for all. TV rooms and common areas close at 10:30 PM.'
        },
        {
          title: 'Room Cleanliness',
          content: 'Residents are expected to keep their rooms clean and organized. Daily housekeeping is provided, but personal belongings must be kept tidy. Room inspections may be conducted periodically.'
        },
        {
          title: 'Prohibited Items',
          content: 'Alcohol, tobacco, drugs, and any illegal substances are strictly prohibited. Electrical appliances like heaters, irons (except in designated areas), and cooking equipment are not allowed in rooms for fire safety.'
        },
        {
          title: 'Respectful Conduct',
          content: 'All residents must treat staff and fellow residents with respect. Bullying, harassment, or any form of discrimination will not be tolerated and may result in immediate termination of accommodation.'
        },
        {
          title: 'Common Area Usage',
          content: 'Common areas like TV room, study room, and dining hall must be used responsibly. Clean up after yourself and respect shared spaces. Reservation of spaces for personal use is not permitted.'
        }
      ]
    },
    {
      id: 'meals',
      title: 'Meal & Dining Rules',
      icon: 'Utensils',
      color: '#B8C1FF',
      rules: [
        {
          title: 'Meal Timings',
          content: 'Breakfast: 7:30 AM - 9:30 AM, Lunch: 12:30 PM - 2:30 PM, Evening Snacks: 5:00 PM - 6:00 PM, Dinner: 7:30 PM - 9:30 PM. Meals will not be served outside these hours.'
        },
        {
          title: 'Food in Rooms',
          content: 'Taking food to rooms is discouraged to prevent pest issues. If absolutely necessary, only packed/sealed food items are permitted. No cooking or food preparation is allowed in rooms.'
        },
        {
          title: 'Special Dietary Needs',
          content: 'Inform the management about any dietary restrictions or allergies at the time of registration. We try to accommodate Jain food, no-onion-garlic, and other specific requirements with advance notice.'
        }
      ]
    }
  ];

  const safetyMeasures = [
    {
      icon: 'UserCheck',
      title: 'All-Female Staff',
      description: 'Our entire staff including security guards, housekeeping, and management are women. This ensures a comfortable and safe environment for all residents.',
      highlight: '100% Female Team'
    },
    {
      icon: 'Video',
      title: '24/7 CCTV Monitoring',
      description: 'High-definition cameras cover all common areas, entrances, corridors, and exteriors. Footage is monitored in real-time and stored for 30 days.',
      highlight: '50+ Cameras'
    },
    {
      icon: 'Fingerprint',
      title: 'Biometric Access',
      description: 'Entry to the building is controlled through fingerprint recognition. Only registered residents can access the premises, ensuring no unauthorized entry.',
      highlight: 'Secure Entry'
    },
    {
      icon: 'Bell',
      title: 'Emergency Panic Buttons',
      description: 'Every room is equipped with a panic button directly connected to the security control room. Help arrives within 2 minutes of activation.',
      highlight: '< 2 Min Response'
    },
    {
      icon: 'Shield',
      title: 'Night Security Patrol',
      description: 'Trained female security guards patrol the premises throughout the night. All entry points are secured after 10 PM with additional verification.',
      highlight: '24/7 Protection'
    },
    {
      icon: 'Stethoscope',
      title: 'Medical Support',
      description: 'First aid facilities available on-site. Tie-up with nearby hospital for emergencies. Warden trained in basic first aid and emergency response.',
      highlight: 'Immediate Care'
    }
  ];

  const emergencyContacts = [
    {
      title: 'Warden (24/7)',
      name: 'Mrs. Priya Menon',
      phone: '+91 98765 43210',
      icon: 'Phone',
      color: '#B8C1FF',
      description: 'For any hostel-related emergencies or concerns'
    },
    {
      title: 'Security Control Room',
      name: 'SafeNest Security',
      phone: '+91 98765 43211',
      icon: 'Shield',
      color: '#7ED9D0',
      description: 'Available 24/7 for security emergencies'
    },
    {
      title: 'Medical Emergency',
      name: 'City Hospital',
      phone: '+91 98765 43212',
      icon: 'Heart',
      color: '#F7C8D0',
      description: 'Partner hospital - 1 km away, ambulance on call'
    },
    {
      title: 'Police Helpline',
      name: 'Women Helpline',
      phone: '100 / 1091',
      icon: 'AlertTriangle',
      color: '#FF6B6B',
      description: 'National emergency helplines'
    },
    {
      title: 'Management Office',
      name: 'Mrs. Lakshmi Sharma',
      phone: '+91 98765 43213',
      icon: 'Building',
      color: '#B8C1FF',
      description: 'For administrative matters and complaints'
    },
    {
      title: 'Fire Emergency',
      name: 'Fire Station',
      phone: '101',
      icon: 'Flame',
      color: '#FF9F43',
      description: 'Building equipped with fire extinguishers and alarms'
    }
  ];

  const emergencyFlow = [
    { step: 1, title: 'Identify Emergency', description: 'Recognize the type of emergency - medical, security, or fire' },
    { step: 2, title: 'Press Panic Button', description: 'Use room panic button or call security control room immediately' },
    { step: 3, title: 'Security Response', description: 'Security team arrives within 2 minutes to assess situation' },
    { step: 4, title: 'Warden Notification', description: 'Warden is immediately informed and takes charge' },
    { step: 5, title: 'External Support', description: 'If needed, police/ambulance/fire services are called' },
    { step: 6, title: 'Parent Notification', description: 'Parents/guardians are informed about the situation' }
  ];

  useEffect(() => {
    const observers = {};
    const sections = ['hero', 'rules', 'safety', 'emergency'];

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

  const toggleRule = (categoryId, ruleIndex) => {
    const key = `${categoryId}-${ruleIndex}`;
    setExpandedRules(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const isRuleExpanded = (categoryId, ruleIndex) => {
    return expandedRules[`${categoryId}-${ruleIndex}`] || false;
  };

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
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1920&h=800&fit=crop&auto=format"
              alt="Safe and secure environment"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/1920x800/B8C1FF/ffffff?text=Rules+and+Safety';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-white/75" />
          </div>

          <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-[#B8C1FF]/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-[#7ED9D0]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-3xl">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#B8C1FF]/20 text-[#6B7AE8] rounded-full text-sm font-medium mb-6 transition-all duration-700 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="Shield" className="w-4 h-4" />
                Safety & Guidelines
              </span>

              <h1
                className={`text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 transition-all duration-700 delay-100 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Rules &{' '}
                <span className="bg-gradient-to-r from-[#B8C1FF] to-[#7ED9D0] bg-clip-text text-transparent">
                  Safety
                </span>
              </h1>

              <p
                className={`text-lg md:text-xl text-gray-600 mb-8 leading-relaxed transition-all duration-700 delay-200 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                At SafeNest PG, your safety and well-being are our top priorities. Our comprehensive guidelines ensure a secure, disciplined, and comfortable living environment for all residents.
              </p>

              <div
                className={`p-5 bg-gradient-to-r from-[#7ED9D0]/10 to-[#B8C1FF]/10 rounded-2xl border border-[#7ED9D0]/20 transition-all duration-700 delay-300 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#7ED9D0]/20 flex items-center justify-center flex-shrink-0">
                    <Icon name="Heart" className="w-6 h-6 text-[#7ED9D0]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">A Message to Parents</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      We understand your concerns as parents. Rest assured, our rules are designed with your daughter's safety and success in mind. We maintain open communication and will keep you informed about any concerns.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Rules List Section */}
        <section
          ref={el => sectionRefs.current.rules = el}
          className="py-16 md:py-24 bg-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 md:mb-16">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#F7C8D0]/20 text-[#E8A0AA] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.rules ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="FileText" className="w-4 h-4" />
                Guidelines
              </span>
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible.rules ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Hostel{' '}
                <span className="bg-gradient-to-r from-[#F7C8D0] to-[#B8C1FF] bg-clip-text text-transparent">Rules</span>
              </h2>
              <p
                className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible.rules ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Clear guidelines to ensure a safe, peaceful, and productive environment for everyone
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              {rulesCategories.map((category, catIndex) => (
                <div
                  key={category.id}
                  className={`bg-gradient-to-br from-white to-[#FFFBFE] rounded-3xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-700 ${isVisible.rules ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${300 + catIndex * 100}ms` }}
                >
                  <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center"
                        style={{ backgroundColor: `${category.color}20` }}
                      >
                        <Icon name={category.icon} className="w-6 h-6" style={{ color: category.color }} />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
                    </div>
                  </div>

                  <div className="divide-y divide-gray-100">
                    {category.rules.map((rule, ruleIndex) => (
                      <div key={ruleIndex} className="hover:bg-gray-50/50 transition-colors">
                        <button
                          onClick={() => toggleRule(category.id, ruleIndex)}
                          className="w-full px-6 py-4 flex items-center justify-between text-left"
                        >
                          <span className="font-medium text-gray-900 pr-4">{rule.title}</span>
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${isRuleExpanded(category.id, ruleIndex) ? 'bg-[#B8C1FF] rotate-180' : 'bg-gray-100'}`}
                          >
                            <Icon
                              name="ChevronDown"
                              className={`w-5 h-5 transition-colors ${isRuleExpanded(category.id, ruleIndex) ? 'text-white' : 'text-gray-500'}`}
                            />
                          </div>
                        </button>
                        <div
                          className={`overflow-hidden transition-all duration-300 ${isRuleExpanded(category.id, ruleIndex) ? 'max-h-96 pb-4' : 'max-h-0'}`}
                        >
                          <p className="px-6 text-gray-600 leading-relaxed">{rule.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Safety Measures Section */}
        <section
          ref={el => sectionRefs.current.safety = el}
          className="py-16 md:py-24 bg-gradient-to-b from-[#FFFBFE] to-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 md:mb-16">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#7ED9D0]/20 text-[#4ABFB0] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.safety ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="ShieldCheck" className="w-4 h-4" />
                Your Protection
              </span>
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible.safety ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Safety{' '}
                <span className="bg-gradient-to-r from-[#7ED9D0] to-[#B8C1FF] bg-clip-text text-transparent">Measures</span>
              </h2>
              <p
                className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible.safety ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Multi-layered security infrastructure to ensure round-the-clock protection
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {safetyMeasures.map((measure, index) => (
                <div
                  key={measure.title}
                  className={`group p-6 bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-transparent hover:-translate-y-2 ${isVisible.safety ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7ED9D0]/20 to-[#B8C1FF]/20 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <Icon name={measure.icon} className="w-7 h-7 text-[#7ED9D0]" />
                    </div>
                    <span className="px-3 py-1 bg-[#7ED9D0]/10 text-[#4ABFB0] rounded-full text-xs font-semibold">
                      {measure.highlight}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{measure.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{measure.description}</p>
                </div>
              ))}
            </div>

            {/* Emergency Flow */}
            <div
              className={`mt-16 bg-gradient-to-r from-[#B8C1FF]/10 via-[#F7C8D0]/10 to-[#7ED9D0]/10 rounded-3xl p-8 md:p-10 transition-all duration-700 delay-600 ${isVisible.safety ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center gap-2">
                <Icon name="AlertCircle" className="w-6 h-6 text-[#B8C1FF]" />
                Emergency Response Protocol
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {emergencyFlow.map((step, index) => (
                  <div key={step.step} className="relative">
                    <div className="text-center">
                      <div className="w-12 h-12 mx-auto rounded-full bg-white shadow-md flex items-center justify-center mb-3">
                        <span className="text-lg font-bold text-[#B8C1FF]">{step.step}</span>
                      </div>
                      <h4 className="font-semibold text-gray-900 text-sm mb-1">{step.title}</h4>
                      <p className="text-gray-500 text-xs leading-relaxed">{step.description}</p>
                    </div>
                    {index < emergencyFlow.length - 1 && (
                      <div className="hidden lg:block absolute top-6 left-full w-full">
                        <Icon name="ArrowRight" className="w-5 h-5 text-[#B8C1FF]/50 mx-auto" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Emergency Contacts Section */}
        <section
          ref={el => sectionRefs.current.emergency = el}
          className="py-16 md:py-24 bg-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 md:mb-16">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#B8C1FF]/20 text-[#6B7AE8] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.emergency ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="Phone" className="w-4 h-4" />
                Always Available
              </span>
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible.emergency ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Emergency{' '}
                <span className="bg-gradient-to-r from-[#B8C1FF] to-[#F7C8D0] bg-clip-text text-transparent">Contacts</span>
              </h2>
              <p
                className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible.emergency ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Help is always just a call away. Save these numbers for any emergency.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {emergencyContacts.map((contact, index) => (
                <a
                  key={contact.title}
                  href={`tel:${contact.phone.replace(/\s/g, '')}`}
                  className={`group p-6 bg-gradient-to-br from-white to-[#FFFBFE] rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-transparent hover:-translate-y-2 ${isVisible.emergency ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${contact.color}20` }}
                    >
                      <Icon name={contact.icon} className="w-7 h-7" style={{ color: contact.color }} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-500 mb-1">{contact.title}</p>
                      <h3 className="font-bold text-gray-900 mb-1">{contact.name}</h3>
                      <p className="text-lg font-semibold" style={{ color: contact.color }}>{contact.phone}</p>
                      <p className="text-xs text-gray-500 mt-2">{contact.description}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Important Notice */}
            <div
              className={`mt-12 max-w-3xl mx-auto p-6 bg-gradient-to-r from-[#FF6B6B]/10 to-[#FF9F43]/10 rounded-2xl border border-[#FF6B6B]/20 transition-all duration-700 delay-600 ${isVisible.emergency ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#FF6B6B]/20 flex items-center justify-center flex-shrink-0">
                  <Icon name="AlertTriangle" className="w-6 h-6 text-[#FF6B6B]" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">In Case of Emergency</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    If you face any emergency, don't panic. Use the panic button in your room or call the warden immediately. Our team is trained to handle all situations. For life-threatening emergencies, dial 100 (Police) or 108 (Ambulance) while simultaneously alerting our security.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div
              className={`mt-16 p-8 md:p-12 bg-gradient-to-r from-[#B8C1FF] to-[#9BA8FF] rounded-3xl shadow-xl text-white text-center transition-all duration-700 delay-700 ${isVisible.emergency ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Have Questions About Our Safety Measures?</h3>
              <p className="text-white/90 mb-8 max-w-2xl mx-auto">
                We're happy to discuss our safety protocols in detail. Schedule a visit to see our security infrastructure firsthand.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#B8C1FF] rounded-full font-semibold hover:bg-gray-100 hover:scale-[1.02] transition-all duration-300 active:scale-95"
                >
                  <Icon name="MessageCircle" className="w-5 h-5" />
                  Contact Us
                </Link>
                <a
                  href="tel:+919876543210"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white/20 backdrop-blur text-white rounded-full font-semibold hover:bg-white/30 transition-all duration-300 active:scale-95"
                >
                  <Icon name="Phone" className="w-5 h-5" />
                  Call Warden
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

export default RulesSafety;