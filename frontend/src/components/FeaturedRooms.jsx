import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

const FeaturedRooms = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const rooms = [
    {
      id: 1,
      name: 'Single Occupancy',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop&auto=format',
      price: '₹12,000',
      period: '/month',
      amenities: ['AC Room', 'Attached Bathroom', 'Study Table', 'Wardrobe'],
      badge: 'Most Private',
      badgeColor: '#B8C1FF'
    },
    {
      id: 2,
      name: 'Double Sharing',
      image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=600&h=400&fit=crop&auto=format',
      price: '₹8,000',
      period: '/month',
      amenities: ['AC Room', 'Shared Bathroom', 'Study Table', 'Wardrobe'],
      badge: 'Popular Choice',
      badgeColor: '#7ED9D0'
    },
    {
      id: 3,
      name: 'Triple Sharing',
      image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&h=400&fit=crop&auto=format',
      price: '₹6,000',
      period: '/month',
      amenities: ['AC Room', 'Shared Bathroom', 'Study Table', 'Locker'],
      badge: 'Budget Friendly',
      badgeColor: '#F7C8D0'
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
    <section ref={sectionRef} className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <span
            className={`inline-flex items-center gap-2 px-4 py-2 bg-[#B8C1FF]/20 text-[#6B7AE8] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            <Icon name="Bed" className="w-4 h-4" />
            Accommodation Options
          </span>
          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            Choose Your{' '}
            <span className="bg-gradient-to-r from-[#B8C1FF] to-[#F7C8D0] bg-clip-text text-transparent">Perfect Room</span>
          </h2>
          <p
            className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            From private rooms to budget-friendly shared spaces, find what suits you best
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {rooms.map((room, index) => (
            <div
              key={room.id}
              className={`group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-transparent hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${300 + index * 150}ms` }}
            >
              <div className="relative overflow-hidden">
                <div className="aspect-[4/3]">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/600x400/B8C1FF/ffffff?text=Room+Image';
                    }}
                  />
                </div>
                <div
                  className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-white text-xs font-semibold"
                  style={{ backgroundColor: room.badgeColor }}
                >
                  {room.badge}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{room.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl font-bold text-[#B8C1FF]">{room.price}</span>
                  <span className="text-gray-500 text-sm">{room.period}</span>
                </div>

                <div className="space-y-2 mb-6">
                  {room.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2 text-gray-600 text-sm">
                      <Icon name="Check" className="w-4 h-4 text-[#7ED9D0]" />
                      {amenity}
                    </div>
                  ))}
                </div>

                <Link
                  to={`/rooms/${room.id}`}
                  className="block w-full py-3 bg-gray-100 text-gray-700 rounded-2xl font-semibold text-center hover:bg-[#B8C1FF] hover:text-white transition-all duration-300 active:scale-95"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#B8C1FF] text-white rounded-full font-semibold text-lg hover:bg-[#9BA8FF] hover:scale-[1.02] transition-all duration-300 active:scale-95 shadow-lg shadow-[#B8C1FF]/30"
          >
            View All Rooms
            <Icon name="ArrowRight" className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedRooms;