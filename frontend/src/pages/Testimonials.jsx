import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const Testimonials = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [isVisible, setIsVisible] = useState({});
  const sectionRefs = useRef({});

  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      role: 'Student',
      course: 'B.Tech, 3rd Year',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&auto=format',
      rating: 5,
      feedback: 'SafeNest PG has been my home for the past 2 years. The security here is exceptional, and I feel completely safe even when I have to study late nights. The food is delicious and reminds me of home cooking.',
      date: '2024-01-15',
      verified: true
    },
    {
      id: 2,
      name: 'Mrs. Sunita Reddy',
      role: 'Parent',
      relation: "Mother of Ananya (Resident)",
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&auto=format',
      rating: 5,
      feedback: 'As a parent, nothing is more important than my daughter\'s safety. SafeNest gives me complete peace of mind. The warden keeps us informed about everything, and the 24/7 CCTV monitoring is reassuring.',
      date: '2024-01-10',
      verified: true
    },
    {
      id: 3,
      name: 'Meera Patel',
      role: 'Student',
      course: 'MBA, 2nd Year',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&auto=format',
      rating: 5,
      feedback: 'The facilities here are top-notch. High-speed WiFi, AC rooms, and the study room has been a blessing for my exam preparations. The staff is very helpful and treats us like family.',
      date: '2024-01-05',
      verified: true
    },
    {
      id: 4,
      name: 'Mr. Rajesh Kumar',
      role: 'Parent',
      relation: "Father of Sneha (Resident)",
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&auto=format',
      rating: 5,
      feedback: 'I visited multiple PGs before choosing SafeNest for my daughter. The cleanliness, security measures, and the all-female staff made it an easy decision. Highly recommended for parents looking for safe accommodation.',
      date: '2023-12-28',
      verified: true
    },
    {
      id: 5,
      name: 'Ananya Reddy',
      role: 'Student',
      course: 'MBBS, 4th Year',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&auto=format',
      rating: 4,
      feedback: 'Being a medical student with irregular hours, I needed a place that understands my schedule. SafeNest has been very accommodating. The late-night permission process is smooth, and security is always alert.',
      date: '2023-12-20',
      verified: true
    },
    {
      id: 6,
      name: 'Mrs. Lakshmi Iyer',
      role: 'Parent',
      relation: "Mother of Kavya (Resident)",
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&auto=format',
      rating: 5,
      feedback: 'The weekly menu variety is excellent, and they even accommodate my daughter\'s Jain food requirements. The management is very responsive to feedback and continuously improves their services.',
      date: '2023-12-15',
      verified: true
    },
    {
      id: 7,
      name: 'Sneha Gupta',
      role: 'Student',
      course: 'CA Articleship',
      image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=150&h=150&fit=crop&auto=format',
      rating: 5,
      feedback: 'I\'ve been staying here for 6 months and couldn\'t be happier. The location is perfect - close to my office and the metro station. The room is spacious and well-maintained.',
      date: '2023-12-10',
      verified: true
    },
    {
      id: 8,
      name: 'Kavitha Nair',
      role: 'Student',
      course: 'Working Professional',
      image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&auto=format',
      rating: 4,
      feedback: 'As a working professional, I appreciate the peaceful environment after a long day at work. The common areas are well-maintained, and the evening snacks with tea are a nice touch.',
      date: '2023-12-05',
      verified: true
    },
    {
      id: 9,
      name: 'Mr. Venkat Rao',
      role: 'Parent',
      relation: "Father of Divya (Resident)",
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&auto=format',
      rating: 5,
      feedback: 'The biometric entry system and visitor management gave me confidence that my daughter is in safe hands. The management maintains excellent communication with parents.',
      date: '2023-11-28',
      verified: true
    },
    {
      id: 10,
      name: 'Divya Krishnan',
      role: 'Student',
      course: 'B.Sc Nursing, 2nd Year',
      image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&auto=format',
      rating: 5,
      feedback: 'The best decision I made was choosing SafeNest. The warden aunty is like a mother to all of us. She ensures we eat properly and takes care of us when we\'re unwell.',
      date: '2023-11-20',
      verified: true
    },
    {
      id: 11,
      name: 'Nisha Mehta',
      role: 'Student',
      course: 'LLB, Final Year',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&auto=format',
      rating: 4,
      feedback: 'Great value for money. The double sharing room is comfortable, and my roommate has become my best friend. The study room with AC is perfect for exam preparations.',
      date: '2023-11-15',
      verified: true
    },
    {
      id: 12,
      name: 'Mrs. Padma Sharma',
      role: 'Parent',
      relation: "Mother of Riya (Resident)",
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&auto=format',
      rating: 5,
      feedback: 'I live in another city and was worried about my daughter staying alone. SafeNest\'s regular updates and the caring staff have made this distance bearable. Thank you for taking such good care of her!',
      date: '2023-11-10',
      verified: true
    }
  ];

  const filters = [
    { id: 'all', label: 'All Reviews', icon: 'LayoutGrid' },
    { id: 'Student', label: 'Students', icon: 'GraduationCap' },
    { id: 'Parent', label: 'Parents', icon: 'Users' }
  ];

  const filteredTestimonials = activeFilter === 'all'
    ? testimonials
    : testimonials.filter(t => t.role === activeFilter);

  const totalReviews = testimonials.length;
  const averageRating = (testimonials.reduce((acc, t) => acc + t.rating, 0) / totalReviews).toFixed(1);
  const ratingDistribution = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: testimonials.filter(t => t.rating === star).length,
    percentage: (testimonials.filter(t => t.rating === star).length / totalReviews) * 100
  }));

  useEffect(() => {
    const observers = {};
    const sections = ['hero', 'summary', 'grid'];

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

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Icon
        key={index}
        name="Star"
        className={`w-4 h-4 ${index < rating ? 'text-amber-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-[#FFFBFE] font-['Roboto',sans-serif]">
      <Header />

      <main>
        {/* Hero Section */}
        <section
          ref={el => sectionRefs.current.hero = el}
          className="relative pt-24 pb-12 md:pt-32 md:pb-16 overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=600&fit=crop&auto=format"
              alt="Happy community"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/1920x600/B8C1FF/ffffff?text=Testimonials';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-white/80" />
          </div>

          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-[#B8C1FF]/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-[#F7C8D0]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-3xl text-center mx-auto">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#F7C8D0]/20 text-[#E8A0AA] rounded-full text-sm font-medium mb-6 transition-all duration-700 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="MessageSquareQuote" className="w-4 h-4" />
                What People Say
              </span>

              <h1
                className={`text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 transition-all duration-700 delay-100 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Real Stories,{' '}
                <span className="bg-gradient-to-r from-[#B8C1FF] to-[#F7C8D0] bg-clip-text text-transparent">
                  Real Trust
                </span>
              </h1>

              <p
                className={`text-lg md:text-xl text-gray-600 leading-relaxed transition-all duration-700 delay-200 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Hear from our residents and their parents about their experience at SafeNest PG. Their trust is our greatest achievement.
              </p>
            </div>
          </div>
        </section>

        {/* Ratings Summary Section */}
        <section
          ref={el => sectionRefs.current.summary = el}
          className="py-12 md:py-16 bg-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div
              className={`max-w-4xl mx-auto bg-gradient-to-br from-white to-[#FFFBFE] rounded-3xl shadow-lg border border-gray-100 p-6 md:p-10 transition-all duration-700 ${isVisible.summary ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                {/* Average Rating */}
                <div className="text-center md:text-left">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Overall Rating</h2>
                  <div className="flex flex-col md:flex-row items-center md:items-end gap-4">
                    <div className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-[#B8C1FF] to-[#F7C8D0] bg-clip-text text-transparent">
                      {averageRating}
                    </div>
                    <div className="flex flex-col items-center md:items-start gap-2">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Icon
                            key={i}
                            name="Star"
                            className={`w-6 h-6 ${i < Math.round(parseFloat(averageRating)) ? 'text-amber-400 fill-current' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                      <p className="text-gray-500 text-sm">
                        Based on <span className="font-semibold text-gray-700">{totalReviews}</span> reviews
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-3">
                    <div className="flex items-center gap-2 px-4 py-2 bg-[#7ED9D0]/10 rounded-full">
                      <Icon name="BadgeCheck" className="w-4 h-4 text-[#7ED9D0]" />
                      <span className="text-sm font-medium text-gray-700">100% Verified</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-[#B8C1FF]/10 rounded-full">
                      <Icon name="ThumbsUp" className="w-4 h-4 text-[#B8C1FF]" />
                      <span className="text-sm font-medium text-gray-700">Highly Recommended</span>
                    </div>
                  </div>
                </div>

                {/* Rating Distribution */}
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Rating Distribution</h2>
                  <div className="space-y-3">
                    {ratingDistribution.map(({ star, count, percentage }) => (
                      <div key={star} className="flex items-center gap-3">
                        <div className="flex items-center gap-1 w-12">
                          <span className="text-sm font-medium text-gray-700">{star}</span>
                          <Icon name="Star" className="w-4 h-4 text-amber-400 fill-current" />
                        </div>
                        <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#B8C1FF] to-[#F7C8D0] rounded-full transition-all duration-1000"
                            style={{ width: isVisible.summary ? `${percentage}%` : '0%' }}
                          />
                        </div>
                        <span className="text-sm text-gray-500 w-8">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Grid Section */}
        <section
          ref={el => sectionRefs.current.grid = el}
          className="py-16 md:py-24 bg-gradient-to-b from-[#FFFBFE] to-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-10">
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 ${isVisible.grid ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                All{' '}
                <span className="bg-gradient-to-r from-[#B8C1FF] to-[#7ED9D0] bg-clip-text text-transparent">Reviews</span>
              </h2>
              <p
                className={`text-gray-600 max-w-2xl mx-auto text-lg mb-8 transition-all duration-700 delay-100 ${isVisible.grid ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Filter by reviewer type to see what matters most to you
              </p>

              {/* Filter Tabs */}
              <div
                className={`flex flex-wrap justify-center gap-3 transition-all duration-700 delay-200 ${isVisible.grid ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${activeFilter === filter.id
                      ? 'bg-gradient-to-r from-[#B8C1FF] to-[#F7C8D0] text-white shadow-lg shadow-[#B8C1FF]/30'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                  >
                    <Icon name={filter.icon} className="w-4 h-4" />
                    {filter.label}
                    {filter.id !== 'all' && (
                      <span className={`text-xs px-2 py-0.5 rounded-full ${activeFilter === filter.id ? 'bg-white/20' : 'bg-gray-200'}`}>
                        {testimonials.filter(t => t.role === filter.id).length}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTestimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`group bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-transparent hover:-translate-y-2 overflow-hidden ${isVisible.grid ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${300 + (index % 6) * 100}ms` }}
                >
                  <div className="p-6">
                    {/* Rating & Verified Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1">
                        {renderStars(testimonial.rating)}
                      </div>
                      {testimonial.verified && (
                        <span className="flex items-center gap-1 text-xs text-[#7ED9D0] bg-[#7ED9D0]/10 px-2 py-1 rounded-full">
                          <Icon name="BadgeCheck" className="w-3 h-3" />
                          Verified
                        </span>
                      )}
                    </div>

                    {/* Feedback */}
                    <p className="text-gray-700 leading-relaxed mb-6 line-clamp-4">
                      "{testimonial.feedback}"
                    </p>

                    {/* Author Info */}
                    <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-[#B8C1FF]/30"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = `https://placehold.co/150x150/B8C1FF/ffffff?text=${testimonial.name.charAt(0)}`;
                        }}
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                        <p className="text-sm text-gray-500">
                          {testimonial.role === 'Student' ? testimonial.course : testimonial.relation}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full ${testimonial.role === 'Student'
                          ? 'bg-[#B8C1FF]/10 text-[#6B7AE8]'
                          : 'bg-[#F7C8D0]/10 text-[#E8A0AA]'}`}
                      >
                        {testimonial.role}
                      </span>
                    </div>

                    {/* Date */}
                    <p className="text-xs text-gray-400 mt-3 flex items-center gap-1">
                      <Icon name="Calendar" className="w-3 h-3" />
                      {formatDate(testimonial.date)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* No Results */}
            {filteredTestimonials.length === 0 && (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-4">
                  <Icon name="MessageSquareOff" className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No reviews found</h3>
                <p className="text-gray-600">Try selecting a different filter</p>
              </div>
            )}

            {/* CTA Section */}
            <div
              className={`mt-16 p-8 md:p-12 bg-gradient-to-r from-[#B8C1FF] to-[#F7C8D0] rounded-3xl shadow-xl text-white text-center transition-all duration-700 delay-500 ${isVisible.grid ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Join Our Happy Family</h3>
              <p className="text-white/90 mb-8 max-w-2xl mx-auto">
                Experience the SafeNest difference for yourself. Schedule a visit and see why so many students and parents trust us.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#B8C1FF] rounded-full font-semibold hover:bg-gray-100 hover:scale-[1.02] transition-all duration-300 active:scale-95"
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

export default Testimonials;