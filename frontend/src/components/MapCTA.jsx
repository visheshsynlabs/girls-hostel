import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

const MapCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          <div
            className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#7ED9D0]/20 text-[#4ABFB0] rounded-full text-sm font-medium mb-4">
              <Icon name="MapPin" className="w-4 h-4" />
              Find Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Visit Our{' '}
              <span className="bg-gradient-to-r from-[#7ED9D0] to-[#B8C1FF] bg-clip-text text-transparent">Location</span>
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Conveniently located in the heart of the city, with easy access to major colleges, hospitals, and transport hubs.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4 p-4 bg-[#FFFBFE] rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-[#B8C1FF]/20 flex items-center justify-center flex-shrink-0">
                  <Icon name="MapPin" className="w-5 h-5 text-[#B8C1FF]" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Address</h4>
                  <p className="text-gray-600 text-sm">123 Safe Street, MG Road, Near Metro Station, Bangalore - 560001</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-[#FFFBFE] rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-[#F7C8D0]/20 flex items-center justify-center flex-shrink-0">
                  <Icon name="Navigation" className="w-5 h-5 text-[#F7C8D0]" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Nearby Landmarks</h4>
                  <p className="text-gray-600 text-sm">0.5 km from XYZ College • 1 km from City Hospital • 200m from Metro</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-[#FFFBFE] rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-[#7ED9D0]/20 flex items-center justify-center flex-shrink-0">
                  <Icon name="Clock" className="w-5 h-5 text-[#7ED9D0]" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Visit Timings</h4>
                  <p className="text-gray-600 text-sm">Mon - Sat: 9:00 AM - 7:00 PM • Sunday: 10:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#B8C1FF] text-white rounded-full font-semibold hover:bg-[#9BA8FF] hover:scale-[1.02] transition-all duration-300 active:scale-95"
              >
                <Icon name="Navigation" className="w-5 h-5" />
                Get Directions
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-[#B8C1FF] text-[#B8C1FF] rounded-full font-semibold hover:bg-[#B8C1FF] hover:text-white transition-all duration-300 active:scale-95"
              >
                <Icon name="Phone" className="w-5 h-5" />
                Contact Us
              </Link>
            </div>
          </div>

          <div
            className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl h-[400px] md:h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9852225095584!2d77.59456231482192!3d12.971598990855432!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sMG%20Road%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1633072825747!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SafeNest PG Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapCTA;