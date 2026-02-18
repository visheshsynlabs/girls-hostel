import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

const FoodPreview = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeDay, setActiveDay] = useState(0);
  const sectionRef = useRef(null);

  const weeklyMenu = [
    {
      day: 'Monday',
      meals: {
        breakfast: 'Idli, Sambar, Chutney, Tea/Coffee',
        lunch: 'Rice, Dal, Paneer Curry, Roti, Salad',
        dinner: 'Jeera Rice, Rajma, Chapati, Curd'
      }
    },
    {
      day: 'Tuesday',
      meals: {
        breakfast: 'Poha, Jalebi, Milk, Fruits',
        lunch: 'Rice, Sambar, Aloo Gobi, Papad',
        dinner: 'Pulao, Chole, Raita, Sweet'
      }
    },
    {
      day: 'Wednesday',
      meals: {
        breakfast: 'Paratha, Curd, Pickle, Chai',
        lunch: 'Rice, Dal Tadka, Mix Veg, Roti',
        dinner: 'Fried Rice, Manchurian, Soup'
      }
    },
    {
      day: 'Thursday',
      meals: {
        breakfast: 'Upma, Coconut Chutney, Banana',
        lunch: 'Rice, Rasam, Bhindi Fry, Chapati',
        dinner: 'Roti, Dal Makhani, Paneer, Salad'
      }
    },
    {
      day: 'Friday',
      meals: {
        breakfast: 'Aloo Puri, Halwa, Chai',
        lunch: 'Biryani, Raita, Papad, Sweet',
        dinner: 'Roti, Kadhi, Aloo Matar, Rice'
      }
    },
    {
      day: 'Saturday',
      meals: {
        breakfast: 'Dosa, Sambar, Chutney, Coffee',
        lunch: 'Rice, Dal Fry, Cabbage Sabzi, Roti',
        dinner: 'Pav Bhaji, Buttermilk, Ice Cream'
      }
    },
    {
      day: 'Sunday',
      meals: {
        breakfast: 'Chole Bhature, Lassi, Fruits',
        lunch: 'Special Thali with 8 items',
        dinner: 'Pizza, Pasta, Soup, Dessert'
      }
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
    <section ref={sectionRef} className="py-16 md:py-24 bg-[#FFFBFE]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <span
              className={`inline-flex items-center gap-2 px-4 py-2 bg-[#F7C8D0]/20 text-[#E8A0AA] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <Icon name="ChefHat" className="w-4 h-4" />
              Delicious Food
            </span>
            <h2
              className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              Home-Cooked,{' '}
              <span className="bg-gradient-to-r from-[#F7C8D0] to-[#B8C1FF] bg-clip-text text-transparent">Nutritious Meals</span>
            </h2>
            <p
              className={`text-gray-600 text-lg mb-8 leading-relaxed transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              Enjoy delicious, balanced meals prepared fresh daily by our experienced kitchen staff. We cater to various dietary preferences.
            </p>

            <div className={`flex flex-wrap gap-4 mb-8 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              {['Vegetarian', 'Jain Food', 'North Indian', 'South Indian'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 border border-gray-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop&auto=format"
                alt="Healthy meal"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/800x600/F7C8D0/ffffff?text=Nutritious+Food';
                }}
              />
            </div>
          </div>

          <div className={`transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Icon name="Calendar" className="w-5 h-5 text-[#B8C1FF]" />
                Weekly Menu Preview
              </h3>

              <div className="flex flex-wrap gap-2 mb-6">
                {weeklyMenu.map((item, index) => (
                  <button
                    key={item.day}
                    onClick={() => setActiveDay(index)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeDay === index ? 'bg-[#B8C1FF] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                  >
                    {item.day.slice(0, 3)}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon name="Sun" className="w-5 h-5 text-amber-500" />
                    <span className="font-semibold text-gray-900">Breakfast</span>
                    <span className="text-xs text-gray-500 ml-auto">7:00 - 9:00 AM</span>
                  </div>
                  <p className="text-gray-600 text-sm">{weeklyMenu[activeDay].meals.breakfast}</p>
                </div>

                <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon name="Salad" className="w-5 h-5 text-green-500" />
                    <span className="font-semibold text-gray-900">Lunch</span>
                    <span className="text-xs text-gray-500 ml-auto">12:30 - 2:30 PM</span>
                  </div>
                  <p className="text-gray-600 text-sm">{weeklyMenu[activeDay].meals.lunch}</p>
                </div>

                <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon name="Moon" className="w-5 h-5 text-indigo-500" />
                    <span className="font-semibold text-gray-900">Dinner</span>
                    <span className="text-xs text-gray-500 ml-auto">7:30 - 9:30 PM</span>
                  </div>
                  <p className="text-gray-600 text-sm">{weeklyMenu[activeDay].meals.dinner}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FoodPreview;