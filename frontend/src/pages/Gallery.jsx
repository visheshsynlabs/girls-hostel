import { useState, useEffect, useRef, useCallback } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState({});
  const [isVisible, setIsVisible] = useState({});
  const sectionRefs = useRef({});
  const observerRef = useRef(null);

  const filters = [
    { id: 'all', label: 'All', icon: 'LayoutGrid' },
    { id: 'rooms', label: 'Rooms', icon: 'Bed' },
    { id: 'dining', label: 'Dining', icon: 'Utensils' },
    { id: 'study', label: 'Study', icon: 'BookOpen' },
    { id: 'entrance', label: 'Entrance', icon: 'DoorOpen' },
    { id: 'surroundings', label: 'Surroundings', icon: 'Trees' }
  ];

  const galleryImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=600&fit=crop&auto=format',
      thumbnail: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop&auto=format',
      category: 'rooms',
      title: 'Single Occupancy Room',
      caption: 'Spacious single room with study desk and wardrobe',
      size: 'large'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&h=600&fit=crop&auto=format',
      thumbnail: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=300&fit=crop&auto=format',
      category: 'rooms',
      title: 'Double Sharing Room',
      caption: 'Comfortable twin-sharing accommodation with ample storage',
      size: 'medium'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop&auto=format',
      thumbnail: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop&auto=format',
      category: 'dining',
      title: 'Dining Hall',
      caption: 'Spacious dining area with comfortable seating for all residents',
      size: 'large'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop&auto=format',
      thumbnail: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop&auto=format',
      category: 'dining',
      title: 'Fresh Meals',
      caption: 'Delicious home-cooked vegetarian meals served daily',
      size: 'small'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&auto=format',
      thumbnail: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop&auto=format',
      category: 'study',
      title: 'Study Room',
      caption: 'Quiet study area with individual desks and good lighting',
      size: 'medium'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop&auto=format',
      thumbnail: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=300&fit=crop&auto=format',
      category: 'study',
      title: 'Reading Corner',
      caption: 'Cozy corner for reading and self-study',
      size: 'small'
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop&auto=format',
      thumbnail: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=300&fit=crop&auto=format',
      category: 'entrance',
      title: 'Main Entrance',
      caption: 'Secure main entrance with 24/7 security guard',
      size: 'large'
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop&auto=format',
      thumbnail: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop&auto=format',
      category: 'rooms',
      title: 'Triple Sharing Room',
      caption: 'Budget-friendly triple sharing with personal lockers',
      size: 'medium'
    },
    {
      id: 9,
      src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&auto=format',
      category: 'surroundings',
      title: 'Garden View',
      caption: 'Beautiful garden area for relaxation and fresh air',
      size: 'large'
    },
    {
      id: 10,
      src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=600&fit=crop&auto=format',
      thumbnail: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&h=300&fit=crop&auto=format',
      category: 'surroundings',
      title: 'Terrace Garden',
      caption: 'Rooftop terrace with greenery and seating',
      size: 'medium'
    },
    {
      id: 11,
      src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop&auto=format',
      thumbnail: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop&auto=format',
      category: 'dining',
      title: 'Kitchen Area',
      caption: 'Modern kitchen with hygienic food preparation',
      size: 'small'
    },
    {
      id: 12,
      src: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&h=600&fit=crop&auto=format',
      thumbnail: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=400&h=300&fit=crop&auto=format',
      category: 'rooms',
      title: 'Room Interior',
      caption: 'Well-furnished room with AC and natural lighting',
      size: 'medium'
    },
    {
      id: 13,
      src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop&auto=format',
      thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop&auto=format',
      category: 'study',
      title: 'Group Study Area',
      caption: 'Common area for group discussions and study sessions',
      size: 'large'
    },
    {
      id: 14,
      src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&auto=format',
      thumbnail: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&auto=format',
      category: 'rooms',
      title: 'Room Details',
      caption: 'Quality bedding and comfortable furniture',
      size: 'small'
    },
    {
      id: 15,
      src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&h=600&fit=crop&auto=format',
      thumbnail: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop&auto=format',
      category: 'dining',
      title: 'Common Lounge',
      caption: 'Comfortable lounge area with TV and seating',
      size: 'medium'
    },
    {
      id: 16,
      src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&h=600&fit=crop&auto=format',
      thumbnail: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&h=300&fit=crop&auto=format',
      category: 'surroundings',
      title: 'Neighborhood View',
      caption: 'Safe and peaceful residential neighborhood',
      size: 'large'
    },
    {
      id: 17,
      src: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop&auto=format',
      thumbnail: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=300&fit=crop&auto=format',
      category: 'entrance',
      title: 'Reception Area',
      caption: 'Welcoming reception with 24/7 staff assistance',
      size: 'medium'
    },
    {
      id: 18,
      src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop&auto=format',
      thumbnail: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop&auto=format',
      category: 'dining',
      title: 'Special Meals',
      caption: 'Weekend special thali with variety of dishes',
      size: 'small'
    }
  ];

  const filteredImages = activeFilter === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeFilter);

  const openLightbox = useCallback((index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    document.body.style.overflow = 'auto';
  }, []);

  const navigateLightbox = useCallback((direction) => {
    setLightboxIndex(prev => {
      if (direction === 'next') {
        return (prev + 1) % filteredImages.length;
      }
      return prev === 0 ? filteredImages.length - 1 : prev - 1;
    });
  }, [filteredImages.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') navigateLightbox('next');
      if (e.key === 'ArrowLeft') navigateLightbox('prev');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, closeLightbox, navigateLightbox]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(prev => ({ ...prev, hero: true }));
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRefs.current.hero) {
      observer.observe(sectionRefs.current.hero);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const imageId = entry.target.dataset.imageId;
            setLoadedImages(prev => ({ ...prev, [imageId]: true }));
          }
        });
      },
      { rootMargin: '100px', threshold: 0.1 }
    );

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const imageRef = useCallback((node) => {
    if (node && observerRef.current) {
      observerRef.current.observe(node);
    }
  }, []);

  const getGridClass = (size, index) => {
    const baseClass = 'relative overflow-hidden rounded-3xl cursor-pointer group';
    if (size === 'large') {
      return `${baseClass} col-span-1 md:col-span-2 row-span-2`;
    }
    if (size === 'medium') {
      return `${baseClass} col-span-1 row-span-1 md:row-span-2`;
    }
    return `${baseClass} col-span-1 row-span-1`;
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
              src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1920&h=600&fit=crop&auto=format"
              alt="Gallery hero"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/1920x600/B8C1FF/ffffff?text=Gallery';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-white/80" />
          </div>

          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-[#B8C1FF]/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-[#F7C8D0]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-3xl text-center mx-auto">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#B8C1FF]/20 text-[#6B7AE8] rounded-full text-sm font-medium mb-6 transition-all duration-700 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="Camera" className="w-4 h-4" />
                Photo Gallery
              </span>

              <h1
                className={`text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 transition-all duration-700 delay-100 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Explore Our{' '}
                <span className="bg-gradient-to-r from-[#B8C1FF] to-[#F7C8D0] bg-clip-text text-transparent">
                  Beautiful Spaces
                </span>
              </h1>

              <p
                className={`text-lg md:text-xl text-gray-600 leading-relaxed transition-all duration-700 delay-200 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Take a virtual tour of our PG accommodation through high-quality images of rooms, dining areas, study spaces, and surroundings.
              </p>
            </div>
          </div>
        </section>

        {/* Filter Controls */}
        <section className="py-8 bg-white sticky top-16 md:top-20 z-30 border-b border-gray-100 shadow-sm">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-wrap justify-center gap-2 md:gap-3">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`inline-flex items-center gap-2 px-4 md:px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${activeFilter === filter.id
                    ? 'bg-gradient-to-r from-[#B8C1FF] to-[#F7C8D0] text-white shadow-lg shadow-[#B8C1FF]/30 scale-105'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:scale-[1.02]'}`}
                >
                  <Icon name={filter.icon} className="w-4 h-4" />
                  <span className="hidden sm:inline">{filter.label}</span>
                  <span className="sm:hidden">{filter.label.slice(0, 3)}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Masonry Grid */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-white to-[#FFFBFE]">
          <div className="container mx-auto px-4 md:px-6">
            {/* Results Count */}
            <div className="flex items-center justify-between mb-8">
              <p className="text-gray-600">
                Showing <span className="font-semibold text-gray-900">{filteredImages.length}</span> images
                {activeFilter !== 'all' && (
                  <span> in <span className="font-semibold text-[#B8C1FF] capitalize">{activeFilter}</span></span>
                )}
              </p>
              <button
                onClick={() => setActiveFilter('all')}
                className={`text-sm text-[#B8C1FF] hover:underline transition-opacity ${activeFilter === 'all' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
              >
                Clear filter
              </button>
            </div>

            {/* Masonry Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[250px]">
              {filteredImages.map((image, index) => (
                <div
                  key={image.id}
                  ref={imageRef}
                  data-image-id={image.id}
                  className={getGridClass(image.size, index)}
                  onClick={() => openLightbox(index)}
                  style={{
                    animationDelay: `${index * 50}ms`
                  }}
                >
                  <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                  {loadedImages[image.id] && (
                    <>
                      <img
                        src={image.thumbnail}
                        alt={image.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = `https://placehold.co/800x600/B8C1FF/ffffff?text=${encodeURIComponent(image.title)}`;
                        }}
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
                      <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium text-white w-fit mb-2">
                          <Icon name={filters.find(f => f.id === image.category)?.icon || 'Image'} className="w-3 h-3" />
                          {image.category.charAt(0).toUpperCase() + image.category.slice(1)}
                        </span>
                        <h3 className="text-white font-bold text-lg md:text-xl mb-1">{image.title}</h3>
                        <p className="text-white/80 text-sm line-clamp-2">{image.caption}</p>
                      </div>
                      <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                        <Icon name="ZoomIn" className="w-5 h-5 text-white" />
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>

            {/* Empty State */}
            {filteredImages.length === 0 && (
              <div className="text-center py-16">
                <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-4">
                  <Icon name="ImageOff" className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No images found</h3>
                <p className="text-gray-600 mb-4">Try selecting a different category</p>
                <button
                  onClick={() => setActiveFilter('all')}
                  className="px-6 py-2.5 bg-[#B8C1FF] text-white rounded-full font-medium hover:bg-[#9BA8FF] transition-colors"
                >
                  View All Images
                </button>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="p-8 md:p-12 bg-gradient-to-r from-[#B8C1FF] to-[#F7C8D0] rounded-3xl shadow-xl text-white text-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Want to See More?</h3>
              <p className="text-white/90 mb-8 max-w-2xl mx-auto">
                Schedule a visit to experience our facilities in person. We'd love to show you around!
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="/enquire"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#B8C1FF] rounded-full font-semibold hover:bg-gray-100 hover:scale-[1.02] transition-all duration-300 active:scale-95"
                >
                  <Icon name="Calendar" className="w-5 h-5" />
                  Schedule a Visit
                </a>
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

      {/* Lightbox Modal */}
      {lightboxOpen && filteredImages[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Close lightbox"
          >
            <Icon name="X" className="w-6 h-6" />
          </button>

          {/* Navigation - Previous */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateLightbox('prev');
            }}
            className="absolute left-4 md:left-8 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Previous image"
          >
            <Icon name="ChevronLeft" className="w-6 h-6" />
          </button>

          {/* Navigation - Next */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateLightbox('next');
            }}
            className="absolute right-4 md:right-8 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Next image"
          >
            <Icon name="ChevronRight" className="w-6 h-6" />
          </button>

          {/* Main Image Container */}
          <div
            className="relative max-w-5xl max-h-[85vh] mx-4 md:mx-8"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredImages[lightboxIndex].src}
              alt={filteredImages[lightboxIndex].title}
              className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://placehold.co/1200x800/B8C1FF/ffffff?text=${encodeURIComponent(filteredImages[lightboxIndex].title)}`;
              }}
            />

            {/* Image Info */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-2xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium text-white mb-2">
                    <Icon name={filters.find(f => f.id === filteredImages[lightboxIndex].category)?.icon || 'Image'} className="w-3 h-3" />
                    {filteredImages[lightboxIndex].category.charAt(0).toUpperCase() + filteredImages[lightboxIndex].category.slice(1)}
                  </span>
                  <h3 className="text-white font-bold text-xl md:text-2xl mb-1">
                    {filteredImages[lightboxIndex].title}
                  </h3>
                  <p className="text-white/80 text-sm md:text-base">
                    {filteredImages[lightboxIndex].caption}
                  </p>
                </div>
                <div className="text-white/60 text-sm whitespace-nowrap">
                  {lightboxIndex + 1} / {filteredImages.length}
                </div>
              </div>
            </div>
          </div>

          {/* Thumbnail Strip */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full max-w-[90vw] overflow-x-auto">
            {filteredImages.slice(Math.max(0, lightboxIndex - 3), Math.min(filteredImages.length, lightboxIndex + 4)).map((img, idx) => {
              const actualIndex = Math.max(0, lightboxIndex - 3) + idx;
              return (
                <button
                  key={img.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(actualIndex);
                  }}
                  className={`w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 transition-all duration-200 ${actualIndex === lightboxIndex ? 'ring-2 ring-white scale-110' : 'opacity-60 hover:opacity-100'}`}
                >
                  <img
                    src={img.thumbnail}
                    alt={img.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/100x100/B8C1FF/ffffff?text=Img';
                    }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Gallery;