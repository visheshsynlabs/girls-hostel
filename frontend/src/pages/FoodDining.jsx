import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const FoodDining = () => {
  const [selectedDay, setSelectedDay] = useState('monday');
  const [activeGalleryImage, setActiveGalleryImage] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const sectionRefs = useRef({});

  const weeklyMealPlan = {
    monday: {
      day: 'Monday',
      breakfast: { items: ['Idli with Sambar & Chutney', 'Fresh Fruit', 'Tea/Coffee'], time: '7:30 AM - 9:30 AM' },
      lunch: { items: ['Steamed Rice', 'Dal Tadka', 'Aloo Gobi', 'Roti', 'Salad', 'Buttermilk'], time: '12:30 PM - 2:30 PM' },
      dinner: { items: ['Jeera Rice', 'Rajma Masala', 'Chapati', 'Cucumber Raita'], time: '7:30 PM - 9:30 PM' }
    },
    tuesday: {
      day: 'Tuesday',
      breakfast: { items: ['Poha with Sev & Onion', 'Banana', 'Tea/Coffee'], time: '7:30 AM - 9:30 AM' },
      lunch: { items: ['Steamed Rice', 'Sambar', 'Bhindi Masala', 'Roti', 'Pickle', 'Curd'], time: '12:30 PM - 2:30 PM' },
      dinner: { items: ['Vegetable Pulao', 'Paneer Butter Masala', 'Naan', 'Salad'], time: '7:30 PM - 9:30 PM' }
    },
    wednesday: {
      day: 'Wednesday',
      breakfast: { items: ['Upma with Chutney', 'Boiled Egg/Sprouts', 'Tea/Coffee'], time: '7:30 AM - 9:30 AM' },
      lunch: { items: ['Steamed Rice', 'Kadhi Pakora', 'Mixed Veg', 'Roti', 'Papad', 'Salad'], time: '12:30 PM - 2:30 PM' },
      dinner: { items: ['Plain Rice', 'Chole Masala', 'Bhatura', 'Onion Salad'], time: '7:30 PM - 9:30 PM' }
    },
    thursday: {
      day: 'Thursday',
      breakfast: { items: ['Aloo Paratha with Curd', 'Pickle', 'Tea/Coffee'], time: '7:30 AM - 9:30 AM' },
      lunch: { items: ['Steamed Rice', 'Arhar Dal', 'Baingan Bharta', 'Roti', 'Salad', 'Lassi'], time: '12:30 PM - 2:30 PM' },
      dinner: { items: ['Fried Rice', 'Veg Manchurian', 'Soup', 'Spring Roll'], time: '7:30 PM - 9:30 PM' }
    },
    friday: {
      day: 'Friday',
      breakfast: { items: ['Dosa with Sambar & Chutney', 'Fresh Juice', 'Tea/Coffee'], time: '7:30 AM - 9:30 AM' },
      lunch: { items: ['Steamed Rice', 'Dal Fry', 'Palak Paneer', 'Roti', 'Raita', 'Sweet'], time: '12:30 PM - 2:30 PM' },
      dinner: { items: ['Biryani (Veg)', 'Mirchi Ka Salan', 'Raita', 'Gulab Jamun'], time: '7:30 PM - 9:30 PM' }
    },
    saturday: {
      day: 'Saturday',
      breakfast: { items: ['Chole Bhature', 'Onion Salad', 'Tea/Coffee'], time: '7:30 AM - 9:30 AM' },
      lunch: { items: ['Steamed Rice', 'Moong Dal', 'Matar Paneer', 'Roti', 'Salad', 'Buttermilk'], time: '12:30 PM - 2:30 PM' },
      dinner: { items: ['Pav Bhaji', 'Masala Papad', 'Ice Cream'], time: '7:30 PM - 9:30 PM' }
    },
    sunday: {
      day: 'Sunday',
      breakfast: { items: ['Puri with Aloo Sabzi', 'Halwa', 'Tea/Coffee'], time: '8:00 AM - 10:00 AM' },
      lunch: { items: ['Special Thali', 'Paneer Tikka', 'Dal Makhani', 'Naan', 'Rice', 'Dessert'], time: '12:30 PM - 2:30 PM' },
      dinner: { items: ['Pizza/Pasta', 'Garlic Bread', 'Soup', 'Brownie'], time: '7:30 PM - 9:30 PM' }
    }
  };

  const days = [
    { key: 'monday', label: 'Mon' },
    { key: 'tuesday', label: 'Tue' },
    { key: 'wednesday', label: 'Wed' },
    { key: 'thursday', label: 'Thu' },
    { key: 'friday', label: 'Fri' },
    { key: 'saturday', label: 'Sat' },
    { key: 'sunday', label: 'Sun' }
  ];

  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop&auto=format',
      title: 'Dining Hall',
      description: 'Spacious and well-lit dining area'
    },
    {
      url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop&auto=format',
      title: 'Fresh Meals',
      description: 'Nutritious and delicious home-style cooking'
    },
    {
      url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop&auto=format',
      title: 'Variety Menu',
      description: 'Wide range of vegetarian dishes'
    },
    {
      url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop&auto=format',
      title: 'Clean Kitchen',
      description: 'Hygienic food preparation area'
    },
    {
      url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop&auto=format',
      title: 'Beverage Station',
      description: 'Tea, coffee, and refreshments available'
    },
    {
      url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&h=600&fit=crop&auto=format',
      title: 'Comfortable Seating',
      description: 'Modern dining furniture and ambiance'
    }
  ];

  const hygieneFeatures = [
    {
      icon: 'Droplets',
      title: 'RO Purified Water',
      description: 'Multi-stage RO water purification system ensures safe drinking water for cooking and consumption.',
      color: '#7ED9D0'
    },
    {
      icon: 'Sparkles',
      title: 'Sanitized Kitchen',
      description: 'Daily deep cleaning and sanitization of all cooking areas, utensils, and surfaces.',
      color: '#B8C1FF'
    },
    {
      icon: 'Leaf',
      title: 'Fresh Ingredients',
      description: 'Fresh vegetables and groceries sourced daily from trusted local vendors.',
      color: '#7ED9D0'
    },
    {
      icon: 'ChefHat',
      title: 'Trained Staff',
      description: 'Experienced cooks trained in food safety and hygienic preparation methods.',
      color: '#F7C8D0'
    },
    {
      icon: 'ThermometerSun',
      title: 'Temperature Control',
      description: 'Proper food storage with refrigeration to maintain freshness and prevent spoilage.',
      color: '#B8C1FF'
    },
    {
      icon: 'ShieldCheck',
      title: 'Quality Checked',
      description: 'Regular quality inspections and taste testing to ensure consistent food standards.',
      color: '#F7C8D0'
    }
  ];

  const mealTimings = [
    {
      meal: 'Breakfast',
      time: '7:30 AM - 9:30 AM',
      icon: 'Sun',
      description: 'Start your day with a nutritious breakfast',
      color: '#FFB347'
    },
    {
      meal: 'Lunch',
      time: '12:30 PM - 2:30 PM',
      icon: 'Utensils',
      description: 'Wholesome afternoon meal to keep you energized',
      color: '#7ED9D0'
    },
    {
      meal: 'Evening Snacks',
      time: '5:00 PM - 6:00 PM',
      icon: 'Coffee',
      description: 'Tea/Coffee with light refreshments',
      color: '#B8C1FF'
    },
    {
      meal: 'Dinner',
      time: '7:30 PM - 9:30 PM',
      icon: 'Moon',
      description: 'Delicious dinner to end your day',
      color: '#F7C8D0'
    }
  ];

  useEffect(() => {
    const observers = {};
    const sections = ['hero', 'mealPlan', 'gallery', 'hygiene', 'timings'];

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
      setActiveGalleryImage(prev => (prev + 1) % galleryImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [galleryImages.length]);

  const currentMeal = weeklyMealPlan[selectedDay];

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
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&h=1080&fit=crop&auto=format"
              alt="Delicious food spread"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/1920x1080/F7C8D0/ffffff?text=Food+%26+Dining';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-white/70" />
          </div>

          <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-[#F7C8D0]/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-[#7ED9D0]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-3xl">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#F7C8D0]/20 text-[#E8A0AA] rounded-full text-sm font-medium mb-6 transition-all duration-700 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="Utensils" className="w-4 h-4" />
                Nutritious & Delicious
              </span>

              <h1
                className={`text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 transition-all duration-700 delay-100 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Home-Style{' '}
                <span className="bg-gradient-to-r from-[#F7C8D0] to-[#B8C1FF] bg-clip-text text-transparent">
                  Food & Dining
                </span>
              </h1>

              <p
                className={`text-lg md:text-xl text-gray-600 mb-8 leading-relaxed transition-all duration-700 delay-200 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Enjoy delicious, nutritious, and hygienic home-cooked meals prepared with love. Our diverse menu ensures you never miss the taste of home.
              </p>

              <div
                className={`flex flex-wrap gap-4 mb-8 transition-all duration-700 delay-300 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                {['100% Vegetarian', 'Fresh Ingredients', 'RO Water', 'No MSG'].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 shadow-sm border border-gray-100"
                  >
                    <Icon name="Check" className="w-4 h-4 text-[#7ED9D0]" />
                    {tag}
                  </span>
                ))}
              </div>

              <div
                className={`flex flex-wrap gap-4 transition-all duration-700 delay-400 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <a
                  href="#meal-plan"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#F7C8D0] text-white rounded-full font-semibold text-lg hover:bg-[#E8A0AA] hover:scale-[1.02] transition-all duration-300 active:scale-95 shadow-lg shadow-[#F7C8D0]/30"
                >
                  <Icon name="Calendar" className="w-5 h-5" />
                  View Menu
                </a>
                <Link
                  to="/enquire"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white border-2 border-[#B8C1FF] text-[#B8C1FF] rounded-full font-semibold text-lg hover:bg-[#B8C1FF] hover:text-white transition-all duration-300 active:scale-95"
                >
                  <Icon name="MessageCircle" className="w-5 h-5" />
                  Enquire Now
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Weekly Meal Plan Section */}
        <section
          id="meal-plan"
          ref={el => sectionRefs.current.mealPlan = el}
          className="py-16 md:py-24 bg-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#B8C1FF]/20 text-[#6B7AE8] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.mealPlan ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="CalendarDays" className="w-4 h-4" />
                Weekly Schedule
              </span>
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible.mealPlan ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Weekly{' '}
                <span className="bg-gradient-to-r from-[#B8C1FF] to-[#F7C8D0] bg-clip-text text-transparent">Meal Plan</span>
              </h2>
              <p
                className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible.mealPlan ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                A balanced and varied menu throughout the week to keep your taste buds happy
              </p>
            </div>

            {/* Day Selector */}
            <div
              className={`flex flex-wrap justify-center gap-2 md:gap-3 mb-10 transition-all duration-700 delay-300 ${isVisible.mealPlan ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              {days.map((day) => (
                <button
                  key={day.key}
                  onClick={() => setSelectedDay(day.key)}
                  className={`px-4 md:px-6 py-2.5 md:py-3 rounded-full font-semibold transition-all duration-300 ${selectedDay === day.key
                    ? 'bg-gradient-to-r from-[#B8C1FF] to-[#F7C8D0] text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  {day.label}
                </button>
              ))}
            </div>

            {/* Meal Cards */}
            <div
              className={`grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 transition-all duration-700 delay-400 ${isVisible.mealPlan ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              {/* Breakfast */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-amber-100/50 hover:-translate-y-2">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center">
                    <Icon name="Sun" className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Breakfast</h3>
                    <p className="text-sm text-gray-500">{currentMeal.breakfast.time}</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {currentMeal.breakfast.items.map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Lunch */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-green-100/50 hover:-translate-y-2">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7ED9D0] to-emerald-400 flex items-center justify-center">
                    <Icon name="Salad" className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Lunch</h3>
                    <p className="text-sm text-gray-500">{currentMeal.lunch.time}</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {currentMeal.lunch.items.map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-[#7ED9D0]" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dinner */}
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-indigo-100/50 hover:-translate-y-2">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#B8C1FF] to-purple-400 flex items-center justify-center">
                    <Icon name="Moon" className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Dinner</h3>
                    <p className="text-sm text-gray-500">{currentMeal.dinner.time}</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {currentMeal.dinner.items.map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-[#B8C1FF]" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Special Note */}
            <div
              className={`mt-10 p-6 bg-gradient-to-r from-[#F7C8D0]/10 to-[#B8C1FF]/10 rounded-2xl border border-[#F7C8D0]/20 transition-all duration-700 delay-500 ${isVisible.mealPlan ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#F7C8D0]/20 flex items-center justify-center flex-shrink-0">
                  <Icon name="Info" className="w-5 h-5 text-[#F7C8D0]" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Special Dietary Requirements?</h4>
                  <p className="text-gray-600 text-sm">We accommodate Jain food, no-onion-garlic preferences, and other dietary needs. Please inform us during registration.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dining Gallery Section */}
        <section
          ref={el => sectionRefs.current.gallery = el}
          className="py-16 md:py-24 bg-gradient-to-b from-[#FFFBFE] to-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#7ED9D0]/20 text-[#4ABFB0] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.gallery ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="Camera" className="w-4 h-4" />
                Photo Gallery
              </span>
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible.gallery ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Dining{' '}
                <span className="bg-gradient-to-r from-[#7ED9D0] to-[#B8C1FF] bg-clip-text text-transparent">Gallery</span>
              </h2>
              <p
                className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible.gallery ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Take a look at our dining facilities and the delicious meals we serve
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              {/* Main Image */}
              <div
                className={`relative rounded-3xl overflow-hidden shadow-xl transition-all duration-700 delay-300 ${isVisible.gallery ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <div className="aspect-[4/3]">
                  <img
                    src={galleryImages[activeGalleryImage].url}
                    alt={galleryImages[activeGalleryImage].title}
                    className="w-full h-full object-cover transition-all duration-700"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/800x600/7ED9D0/ffffff?text=Dining+Gallery';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-white text-2xl font-bold mb-1">{galleryImages[activeGalleryImage].title}</h3>
                    <p className="text-white/80">{galleryImages[activeGalleryImage].description}</p>
                  </div>
                </div>

                {/* Image Navigation */}
                <div className="absolute bottom-6 right-6 flex gap-2">
                  {galleryImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveGalleryImage(index)}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${activeGalleryImage === index ? 'w-8 bg-white' : 'bg-white/50 hover:bg-white/70'}`}
                      aria-label={`View image ${index + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Thumbnail Grid */}
              <div
                className={`grid grid-cols-2 gap-4 transition-all duration-700 delay-400 ${isVisible.gallery ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                {galleryImages.slice(0, 4).map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveGalleryImage(index)}
                    className={`relative rounded-2xl overflow-hidden group transition-all duration-300 ${activeGalleryImage === index ? 'ring-4 ring-[#B8C1FF] ring-offset-2' : ''}`}
                  >
                    <div className="aspect-square">
                      <img
                        src={image.url}
                        alt={image.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://placehold.co/400x400/B8C1FF/ffffff?text=Image';
                        }}
                      />
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <Icon name="ZoomIn" className="w-8 h-8 text-white" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Hygiene & Cooking Practices Section */}
        <section
          ref={el => sectionRefs.current.hygiene = el}
          className="py-16 md:py-24 bg-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 md:mb-16">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#B8C1FF]/20 text-[#6B7AE8] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.hygiene ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="ShieldCheck" className="w-4 h-4" />
                Quality Assured
              </span>
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible.hygiene ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Hygiene &{' '}
                <span className="bg-gradient-to-r from-[#B8C1FF] to-[#7ED9D0] bg-clip-text text-transparent">Cooking Practices</span>
              </h2>
              <p
                className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible.hygiene ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                We take food safety seriously with strict hygiene protocols at every step
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {hygieneFeatures.map((feature, index) => (
                <div
                  key={feature.title}
                  className={`group p-6 bg-gradient-to-br from-white to-[#FFFBFE] rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-transparent hover:-translate-y-2 ${isVisible.hygiene ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${feature.color}20` }}
                  >
                    <Icon name={feature.icon} className="w-7 h-7" style={{ color: feature.color }} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* Trust Badges */}
            <div
              className={`mt-12 flex flex-wrap justify-center gap-4 transition-all duration-700 delay-600 ${isVisible.hygiene ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              {[
                { icon: 'Award', text: 'FSSAI Compliant' },
                { icon: 'BadgeCheck', text: 'Quality Certified' },
                { icon: 'Heart', text: 'Made with Love' },
                { icon: 'Leaf', text: '100% Vegetarian' }
              ].map((badge) => (
                <div
                  key={badge.text}
                  className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-[#B8C1FF]/10 to-[#7ED9D0]/10 rounded-full border border-[#B8C1FF]/20"
                >
                  <Icon name={badge.icon} className="w-5 h-5 text-[#B8C1FF]" />
                  <span className="font-medium text-gray-700">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Meal Timings Section */}
        <section
          ref={el => sectionRefs.current.timings = el}
          className="py-16 md:py-24 bg-gradient-to-br from-[#B8C1FF]/5 via-[#F7C8D0]/5 to-[#7ED9D0]/5"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12 md:mb-16">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#F7C8D0]/20 text-[#E8A0AA] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.timings ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="Clock" className="w-4 h-4" />
                Schedule
              </span>
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible.timings ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Meal{' '}
                <span className="bg-gradient-to-r from-[#F7C8D0] to-[#B8C1FF] bg-clip-text text-transparent">Timings</span>
              </h2>
              <p
                className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible.timings ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Four meals a day to keep you energized throughout
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {mealTimings.map((timing, index) => (
                <div
                  key={timing.meal}
                  className={`group p-6 bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 text-center hover:-translate-y-2 ${isVisible.timings ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div
                    className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                    style={{ backgroundColor: `${timing.color}20` }}
                  >
                    <Icon name={timing.icon} className="w-8 h-8" style={{ color: timing.color }} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-xl mb-2">{timing.meal}</h3>
                  <p
                    className="text-lg font-semibold mb-2"
                    style={{ color: timing.color }}
                  >
                    {timing.time}
                  </p>
                  <p className="text-gray-500 text-sm">{timing.description}</p>
                </div>
              ))}
            </div>

            {/* CTA Banner */}
            <div
              className={`mt-16 p-8 md:p-12 bg-gradient-to-r from-[#F7C8D0] to-[#B8C1FF] rounded-3xl shadow-xl text-white text-center transition-all duration-700 delay-600 ${isVisible.timings ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Taste Our Delicious Food?</h3>
              <p className="text-white/90 mb-8 max-w-2xl mx-auto">
                Visit us for a free meal tasting and experience the quality of our home-style cooking firsthand.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/enquire"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#B8C1FF] rounded-full font-semibold hover:bg-gray-100 hover:scale-[1.02] transition-all duration-300 active:scale-95"
                >
                  <Icon name="Calendar" className="w-5 h-5" />
                  Book Free Tasting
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

export default FoodDining;