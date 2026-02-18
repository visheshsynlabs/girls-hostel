import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const RoomsAccommodation = () => {
  const [activeImageIndex, setActiveImageIndex] = useState({});
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [isVisible, setIsVisible] = useState({});
  const sectionRefs = useRef({});

  const rooms = [
    {
      id: 'single',
      name: 'Single Occupancy',
      capacity: '1 Person',
      description: 'Perfect for those who value privacy and personal space. Ideal for focused studying and peaceful rest.',
      monthlyRent: '₹12,000',
      securityDeposit: '₹24,000',
      badge: 'Most Private',
      badgeColor: '#B8C1FF',
      images: [
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=600&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&h=600&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop&auto=format'
      ],
      amenities: [
        { icon: 'Bed', name: 'Single Bed', included: true },
        { icon: 'Archive', name: 'Wardrobe', included: true },
        { icon: 'Laptop', name: 'Study Table', included: true },
        { icon: 'Armchair', name: 'Chair', included: true },
        { icon: 'Wind', name: 'AC', included: true },
        { icon: 'Bath', name: 'Attached Bathroom', included: true },
        { icon: 'Wifi', name: 'Wi-Fi', included: true },
        { icon: 'Zap', name: 'Power Backup', included: true }
      ]
    },
    {
      id: 'double',
      name: 'Double Sharing',
      capacity: '2 Persons',
      description: 'Share your space with a roommate. Great for building friendships while maintaining comfort.',
      monthlyRent: '₹8,000',
      securityDeposit: '₹16,000',
      badge: 'Popular Choice',
      badgeColor: '#7ED9D0',
      images: [
        'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&h=600&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&auto=format'
      ],
      amenities: [
        { icon: 'Bed', name: 'Single Beds (2)', included: true },
        { icon: 'Archive', name: 'Wardrobes (2)', included: true },
        { icon: 'Laptop', name: 'Study Tables (2)', included: true },
        { icon: 'Armchair', name: 'Chairs (2)', included: true },
        { icon: 'Wind', name: 'AC', included: true },
        { icon: 'Bath', name: 'Shared Bathroom', included: true },
        { icon: 'Wifi', name: 'Wi-Fi', included: true },
        { icon: 'Zap', name: 'Power Backup', included: true }
      ]
    },
    {
      id: 'triple',
      name: 'Triple Sharing',
      capacity: '3 Persons',
      description: 'Budget-friendly option without compromising on essentials. Perfect for students on a budget.',
      monthlyRent: '₹6,000',
      securityDeposit: '₹12,000',
      badge: 'Budget Friendly',
      badgeColor: '#F7C8D0',
      images: [
        'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&h=600&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=600&fit=crop&auto=format'
      ],
      amenities: [
        { icon: 'Bed', name: 'Single Beds (3)', included: true },
        { icon: 'Lock', name: 'Personal Lockers (3)', included: true },
        { icon: 'Laptop', name: 'Study Area', included: true },
        { icon: 'Armchair', name: 'Chairs (3)', included: true },
        { icon: 'Fan', name: 'Ceiling Fan', included: true },
        { icon: 'Bath', name: 'Shared Bathroom', included: true },
        { icon: 'Wifi', name: 'Wi-Fi', included: true },
        { icon: 'Zap', name: 'Power Backup', included: true }
      ]
    }
  ];

  const comparisonFeatures = [
    { feature: 'Room Size', single: '150 sq ft', double: '200 sq ft', triple: '250 sq ft' },
    { feature: 'Bed Type', single: 'Single Bed', double: 'Single Beds', triple: 'Single Beds' },
    { feature: 'Storage', single: 'Wardrobe', double: 'Wardrobes', triple: 'Lockers' },
    { feature: 'Study Space', single: 'Personal Desk', double: 'Personal Desks', triple: 'Shared Area' },
    { feature: 'Cooling', single: 'AC', double: 'AC', triple: 'Ceiling Fan' },
    { feature: 'Bathroom', single: 'Attached', double: 'Shared (2:1)', triple: 'Common' },
    { feature: 'Privacy Level', single: 'High', double: 'Medium', triple: 'Basic' },
    { feature: 'Monthly Rent', single: '₹12,000', double: '₹8,000', triple: '₹6,000' }
  ];

  const pricingNotes = [
    {
      icon: 'Shield',
      title: 'Security Deposit',
      description: 'Equivalent to 2 months rent, fully refundable at the time of checkout (subject to room condition).',
      color: '#B8C1FF'
    },
    {
      icon: 'Calendar',
      title: 'Notice Period',
      description: 'One month advance notice required before vacating. Rent is charged monthly in advance.',
      color: '#7ED9D0'
    },
    {
      icon: 'CreditCard',
      title: 'Payment Methods',
      description: 'We accept UPI, bank transfers, and cash payments. Online payment gateway coming soon.',
      color: '#F7C8D0'
    },
    {
      icon: 'FileText',
      title: 'Agreement',
      description: 'A rental agreement of 11 months will be signed. ID proof and address proof required.',
      color: '#B8C1FF'
    }
  ];

  const faqs = [
    {
      question: 'What is included in the monthly rent?',
      answer: 'The monthly rent includes accommodation, electricity (up to a limit), water, Wi-Fi, housekeeping, and access to all common facilities. Meals are included as part of our comprehensive package.'
    },
    {
      question: 'Can I change my room type later?',
      answer: 'Yes, room upgrades or changes are possible subject to availability. A 15-day advance notice is required, and the difference in rent/deposit will be adjusted accordingly.'
    },
    {
      question: 'What happens if I need to leave before the agreement ends?',
      answer: 'You can leave with a one-month notice period. The security deposit will be refunded after deducting any pending dues and room inspection charges if applicable.'
    },
    {
      question: 'Are there any additional charges?',
      answer: 'Additional charges may apply for excess electricity usage (beyond the included limit), laundry services beyond the included quota, and any damages to the property.'
    },
    {
      question: 'Is there a discount for long-term stays?',
      answer: 'Yes! We offer a 5% discount for 6-month advance payment and 10% discount for full year advance payment. Contact us for more details.'
    },
    {
      question: 'What documents are required for registration?',
      answer: 'You will need a valid government ID (Aadhaar/Passport), passport-size photographs, proof of education/employment, and emergency contact details with a local guardian if applicable.'
    }
  ];

  useEffect(() => {
    const initialImageIndex = {};
    rooms.forEach(room => {
      initialImageIndex[room.id] = 0;
    });
    setActiveImageIndex(initialImageIndex);
  }, []);

  useEffect(() => {
    const observers = {};
    const sections = ['hero', 'rooms', 'comparison', 'pricing', 'faq'];
    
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

  const handleNextImage = (roomId, totalImages) => {
    setActiveImageIndex(prev => ({
      ...prev,
      [roomId]: (prev[roomId] + 1) % totalImages
    }));
  };

  const handlePrevImage = (roomId, totalImages) => {
    setActiveImageIndex(prev => ({
      ...prev,
      [roomId]: prev[roomId] === 0 ? totalImages - 1 : prev[roomId] - 1
    }));
  };

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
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
              src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1920&h=1080&fit=crop&auto=format"
              alt="Cozy room interior"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/1920x1080/B8C1FF/ffffff?text=Rooms';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/70" />
          </div>

          <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-[#B8C1FF]/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-[#F7C8D0]/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-3xl">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#B8C1FF]/20 text-[#6B7AE8] rounded-full text-sm font-medium mb-6 transition-all duration-700 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="Bed" className="w-4 h-4" />
                Accommodation Options
              </span>

              <h1
                className={`text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 transition-all duration-700 delay-100 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Find Your{' '}
                <span className="bg-gradient-to-r from-[#B8C1FF] to-[#F7C8D0] bg-clip-text text-transparent">
                  Perfect Room
                </span>
              </h1>

              <p
                className={`text-lg md:text-xl text-gray-600 mb-8 leading-relaxed transition-all duration-700 delay-200 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Choose from our thoughtfully designed rooms that cater to every budget and preference. From private singles to budget-friendly triples, we have something for everyone.
              </p>

              <div
                className={`flex flex-wrap gap-4 transition-all duration-700 delay-300 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <a
                  href="#rooms"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#B8C1FF] text-white rounded-full font-semibold text-lg hover:bg-[#9BA8FF] hover:scale-[1.02] transition-all duration-300 active:scale-95 shadow-lg shadow-[#B8C1FF]/30"
                >
                  <Icon name="Eye" className="w-5 h-5" />
                  View Rooms
                </a>
                <Link
                  to="/enquire"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white border-2 border-[#B8C1FF] text-[#B8C1FF] rounded-full font-semibold text-lg hover:bg-[#B8C1FF] hover:text-white transition-all duration-300 active:scale-95"
                >
                  <Icon name="MessageCircle" className="w-5 h-5" />
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Rooms Grid Section */}
        <section
          id="rooms"
          ref={el => sectionRefs.current.rooms = el}
          className="py-16 md:py-24 bg-gradient-to-b from-white to-[#FFFBFE]"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 md:mb-16">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#7ED9D0]/20 text-[#4ABFB0] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.rooms ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="Home" className="w-4 h-4" />
                Our Rooms
              </span>
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible.rooms ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Room Types &{' '}
                <span className="bg-gradient-to-r from-[#7ED9D0] to-[#B8C1FF] bg-clip-text text-transparent">Pricing</span>
              </h2>
              <p
                className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible.rooms ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Each room is designed with your comfort in mind. Browse our options and find the one that fits your needs.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
              {rooms.map((room, index) => (
                <div
                  key={room.id}
                  className={`group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-transparent ${isVisible.rooms ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${300 + index * 150}ms` }}
                >
                  {/* Image Carousel */}
                  <div className="relative overflow-hidden">
                    <div className="aspect-[4/3] relative">
                      <img
                        src={room.images[activeImageIndex[room.id] || 0]}
                        alt={`${room.name} view`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://placehold.co/800x600/B8C1FF/ffffff?text=Room';
                        }}
                      />
                    </div>
                    
                    {/* Navigation Arrows */}
                    <button
                      onClick={() => handlePrevImage(room.id, room.images.length)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white hover:scale-110 transition-all duration-300 active:scale-95 opacity-0 group-hover:opacity-100"
                      aria-label="Previous image"
                    >
                      <Icon name="ChevronLeft" className="w-5 h-5 text-gray-800" />
                    </button>
                    <button
                      onClick={() => handleNextImage(room.id, room.images.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white hover:scale-110 transition-all duration-300 active:scale-95 opacity-0 group-hover:opacity-100"
                      aria-label="Next image"
                    >
                      <Icon name="ChevronRight" className="w-5 h-5 text-gray-800" />
                    </button>

                    {/* Image Indicators */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                      {room.images.map((_, imgIndex) => (
                        <button
                          key={imgIndex}
                          onClick={() => setActiveImageIndex(prev => ({ ...prev, [room.id]: imgIndex }))}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${(activeImageIndex[room.id] || 0) === imgIndex ? 'w-6 bg-white' : 'bg-white/60 hover:bg-white/80'}`}
                          aria-label={`View image ${imgIndex + 1}`}
                        />
                      ))}
                    </div>

                    {/* Badge */}
                    <div
                      className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-white text-xs font-semibold shadow-lg"
                      style={{ backgroundColor: room.badgeColor }}
                    >
                      {room.badge}
                    </div>
                  </div>

                  {/* Room Details */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900">{room.name}</h3>
                      <span className="flex items-center gap-1 text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                        <Icon name="Users" className="w-4 h-4" />
                        {room.capacity}
                      </span>
                    </div>

                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{room.description}</p>

                    {/* Amenities */}
                    <div className="grid grid-cols-2 gap-2 mb-6">
                      {room.amenities.slice(0, 6).map((amenity) => (
                        <div
                          key={amenity.name}
                          className="flex items-center gap-2 text-sm text-gray-600"
                        >
                          <Icon name={amenity.icon} className="w-4 h-4 text-[#7ED9D0]" />
                          <span className="truncate">{amenity.name}</span>
                        </div>
                      ))}
                    </div>

                    {/* Pricing */}
                    <div className="border-t border-gray-100 pt-4">
                      <div className="flex items-baseline justify-between mb-4">
                        <div>
                          <span className="text-3xl font-bold text-[#B8C1FF]">{room.monthlyRent}</span>
                          <span className="text-gray-500 text-sm">/month</span>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500">Security Deposit</p>
                          <p className="font-semibold text-gray-700">{room.securityDeposit}</p>
                        </div>
                      </div>

                      <Link
                        to="/enquire"
                        className="block w-full py-3.5 bg-gradient-to-r from-[#B8C1FF] to-[#9BA8FF] text-white rounded-2xl font-semibold text-center hover:shadow-lg hover:shadow-[#B8C1FF]/30 transition-all duration-300 active:scale-95"
                      >
                        Book This Room
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Amenities Comparison Section */}
        <section
          ref={el => sectionRefs.current.comparison = el}
          className="py-16 md:py-24 bg-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 md:mb-16">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#F7C8D0]/20 text-[#E8A0AA] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.comparison ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="LayoutGrid" className="w-4 h-4" />
                Compare
              </span>
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible.comparison ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Amenities{' '}
                <span className="bg-gradient-to-r from-[#F7C8D0] to-[#B8C1FF] bg-clip-text text-transparent">Comparison</span>
              </h2>
              <p
                className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible.comparison ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Compare features across all room types to make an informed decision
              </p>
            </div>

            <div
              className={`overflow-x-auto transition-all duration-700 delay-300 ${isVisible.comparison ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className="min-w-[600px] bg-gradient-to-br from-white to-[#FFFBFE] rounded-3xl shadow-lg overflow-hidden border border-gray-100">
                {/* Table Header */}
                <div className="grid grid-cols-4 bg-gradient-to-r from-[#B8C1FF] to-[#9BA8FF] text-white">
                  <div className="p-4 md:p-6 font-semibold">Feature</div>
                  <div className="p-4 md:p-6 font-semibold text-center">Single</div>
                  <div className="p-4 md:p-6 font-semibold text-center bg-white/10">Double</div>
                  <div className="p-4 md:p-6 font-semibold text-center">Triple</div>
                </div>

                {/* Table Body */}
                {comparisonFeatures.map((row, index) => (
                  <div
                    key={row.feature}
                    className={`grid grid-cols-4 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'} ${index === comparisonFeatures.length - 1 ? 'font-semibold text-[#B8C1FF]' : ''}`}
                  >
                    <div className="p-4 md:p-5 text-gray-700 font-medium flex items-center gap-2">
                      {index === comparisonFeatures.length - 1 && <Icon name="Tag" className="w-4 h-4" />}
                      {row.feature}
                    </div>
                    <div className="p-4 md:p-5 text-center text-gray-600">{row.single}</div>
                    <div className="p-4 md:p-5 text-center text-gray-600 bg-[#7ED9D0]/5">{row.double}</div>
                    <div className="p-4 md:p-5 text-center text-gray-600">{row.triple}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing & Notes Section */}
        <section
          ref={el => sectionRefs.current.pricing = el}
          className="py-16 md:py-24 bg-gradient-to-b from-[#FFFBFE] to-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 md:mb-16">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#B8C1FF]/20 text-[#6B7AE8] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.pricing ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="FileText" className="w-4 h-4" />
                Important Information
              </span>
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible.pricing ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Pricing{' '}
                <span className="bg-gradient-to-r from-[#B8C1FF] to-[#7ED9D0] bg-clip-text text-transparent">& Policies</span>
              </h2>
              <p
                className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible.pricing ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Transparent pricing with no hidden charges. Here's everything you need to know.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pricingNotes.map((note, index) => (
                <div
                  key={note.title}
                  className={`p-6 bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-transparent hover:-translate-y-2 ${isVisible.pricing ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${note.color}20` }}
                  >
                    <Icon name={note.icon} className="w-7 h-7" style={{ color: note.color }} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{note.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{note.description}</p>
                </div>
              ))}
            </div>

            {/* Included Services Banner */}
            <div
              className={`mt-12 p-6 md:p-8 bg-gradient-to-r from-[#B8C1FF]/10 via-[#F7C8D0]/10 to-[#7ED9D0]/10 rounded-3xl border border-[#B8C1FF]/20 transition-all duration-700 delay-500 ${isVisible.pricing ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Icon name="Gift" className="w-6 h-6 text-[#B8C1FF]" />
                All Rooms Include
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {[
                  { icon: 'Wifi', name: 'High-Speed Wi-Fi' },
                  { icon: 'Droplets', name: 'Hot Water 24/7' },
                  { icon: 'Sparkles', name: 'Daily Housekeeping' },
                  { icon: 'Utensils', name: '3 Meals/Day' },
                  { icon: 'Zap', name: 'Power Backup' },
                  { icon: 'Shield', name: '24/7 Security' }
                ].map((item) => (
                  <div key={item.name} className="flex items-center gap-3 p-3 bg-white rounded-2xl">
                    <div className="w-10 h-10 rounded-xl bg-[#7ED9D0]/20 flex items-center justify-center flex-shrink-0">
                      <Icon name={item.icon} className="w-5 h-5 text-[#7ED9D0]" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section
          ref={el => sectionRefs.current.faq = el}
          className="py-16 md:py-24 bg-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 md:mb-16">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#7ED9D0]/20 text-[#4ABFB0] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.faq ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="HelpCircle" className="w-4 h-4" />
                Have Questions?
              </span>
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible.faq ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Frequently Asked{' '}
                <span className="bg-gradient-to-r from-[#7ED9D0] to-[#F7C8D0] bg-clip-text text-transparent">Questions</span>
              </h2>
              <p
                className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible.faq ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Find answers to common questions about our rooms and policies
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className={`mb-4 transition-all duration-700 ${isVisible.faq ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className={`w-full p-5 md:p-6 bg-gradient-to-r rounded-2xl text-left transition-all duration-300 ${expandedFaq === index ? 'from-[#B8C1FF]/10 to-[#F7C8D0]/10 shadow-lg' : 'from-gray-50 to-gray-50 hover:from-[#B8C1FF]/5 hover:to-[#F7C8D0]/5'}`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-semibold text-gray-900">{faq.question}</span>
                      <div
                        className={`w-8 h-8 rounded-full bg-[#B8C1FF]/20 flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${expandedFaq === index ? 'rotate-180' : ''}`}
                      >
                        <Icon name="ChevronDown" className="w-5 h-5 text-[#B8C1FF]" />
                      </div>
                    </div>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${expandedFaq === index ? 'max-h-96 mt-4' : 'max-h-0'}`}
                    >
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  </button>
                </div>
              ))}
            </div>

            {/* Contact CTA */}
            <div
              className={`mt-12 text-center transition-all duration-700 delay-700 ${isVisible.faq ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <p className="text-gray-600 mb-4">Still have questions? We're here to help!</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#B8C1FF] text-white rounded-full font-semibold hover:bg-[#9BA8FF] hover:scale-[1.02] transition-all duration-300 active:scale-95 shadow-lg shadow-[#B8C1FF]/30"
                >
                  <Icon name="MessageCircle" className="w-5 h-5" />
                  Contact Us
                </Link>
                <a
                  href="tel:+919876543210"
                  className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#7ED9D0] text-[#7ED9D0] rounded-full font-semibold hover:bg-[#7ED9D0] hover:text-white transition-all duration-300 active:scale-95"
                >
                  <Icon name="Phone" className="w-5 h-5" />
                  Call Now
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

export default RoomsAccommodation;