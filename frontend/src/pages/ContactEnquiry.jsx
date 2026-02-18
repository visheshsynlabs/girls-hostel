import { useState, useEffect, useRef } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Icon from '../components/Icon';

const ContactEnquiry = () => {
  const [activeTab, setActiveTab] = useState('enquiry');
  const [isVisible, setIsVisible] = useState({});
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const sectionRefs = useRef({});

  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    phone: '',
    email: '',
    roomPreference: '',
    message: ''
  });

  const [visitForm, setVisitForm] = useState({
    name: '',
    phone: '',
    email: '',
    preferredDate: '',
    timeSlot: '',
    notes: ''
  });

  const [enquiryErrors, setEnquiryErrors] = useState({});
  const [visitErrors, setVisitErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactDetails = [
    {
      icon: 'Phone',
      title: 'Call Us',
      value: '+91 98765 43210',
      subtext: 'Mon-Sat, 9AM to 8PM',
      href: 'tel:+919876543210',
      color: '#B8C1FF'
    },
    {
      icon: 'MessageCircle',
      title: 'WhatsApp',
      value: '+91 98765 43210',
      subtext: 'Quick response guaranteed',
      href: 'https://wa.me/919876543210',
      color: '#7ED9D0'
    },
    {
      icon: 'Mail',
      title: 'Email Us',
      value: 'hello@safenestpg.com',
      subtext: 'We reply within 24 hours',
      href: 'mailto:hello@safenestpg.com',
      color: '#F7C8D0'
    },
    {
      icon: 'MapPin',
      title: 'Visit Us',
      value: '123 Safe Street, MG Road',
      subtext: 'Bangalore - 560001',
      href: 'https://maps.google.com',
      color: '#B8C1FF'
    }
  ];

  const roomOptions = [
    { value: '', label: 'Select Room Type' },
    { value: 'single', label: 'Single Occupancy - ₹12,000/month' },
    { value: 'double', label: 'Double Sharing - ₹8,000/month' },
    { value: 'triple', label: 'Triple Sharing - ₹6,000/month' }
  ];

  const timeSlots = [
    { value: '', label: 'Select Time Slot' },
    { value: '10:00-11:00', label: '10:00 AM - 11:00 AM' },
    { value: '11:00-12:00', label: '11:00 AM - 12:00 PM' },
    { value: '12:00-13:00', label: '12:00 PM - 1:00 PM' },
    { value: '14:00-15:00', label: '2:00 PM - 3:00 PM' },
    { value: '15:00-16:00', label: '3:00 PM - 4:00 PM' },
    { value: '16:00-17:00', label: '4:00 PM - 5:00 PM' },
    { value: '17:00-18:00', label: '5:00 PM - 6:00 PM' }
  ];

  useEffect(() => {
    const observers = {};
    const sections = ['hero', 'contact', 'forms', 'map'];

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

  const displayToast = (message) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 5000);
  };

  const validateEnquiryForm = () => {
    const errors = {};
    if (!enquiryForm.name.trim()) errors.name = 'Name is required';
    if (!enquiryForm.phone.trim()) errors.phone = 'Phone is required';
    else if (!/^[0-9]{10}$/.test(enquiryForm.phone)) errors.phone = 'Enter valid 10-digit phone';
    if (!enquiryForm.email.trim()) errors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(enquiryForm.email)) errors.email = 'Enter valid email';
    if (!enquiryForm.roomPreference) errors.roomPreference = 'Please select room type';
    setEnquiryErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateVisitForm = () => {
    const errors = {};
    if (!visitForm.name.trim()) errors.name = 'Name is required';
    if (!visitForm.phone.trim()) errors.phone = 'Phone is required';
    else if (!/^[0-9]{10}$/.test(visitForm.phone)) errors.phone = 'Enter valid 10-digit phone';
    if (!visitForm.email.trim()) errors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(visitForm.email)) errors.email = 'Enter valid email';
    if (!visitForm.preferredDate) errors.preferredDate = 'Please select a date';
    if (!visitForm.timeSlot) errors.timeSlot = 'Please select time slot';
    setVisitErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    if (!validateEnquiryForm()) return;

    setIsSubmitting(true);
    
    // TODO: connect API endpoint
    // const response = await fetch('/api/enquiry', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(enquiryForm)
    // });

    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    displayToast('Thank you for your enquiry! We will contact you within 24 hours. A confirmation email has been sent to ' + enquiryForm.email);
    setEnquiryForm({ name: '', phone: '', email: '', roomPreference: '', message: '' });
  };

  const handleVisitSubmit = async (e) => {
    e.preventDefault();
    if (!validateVisitForm()) return;

    setIsSubmitting(true);
    
    // TODO: connect API endpoint
    // const response = await fetch('/api/schedule-visit', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(visitForm)
    // });

    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    displayToast('Visit scheduled successfully! We look forward to meeting you. A confirmation email has been sent to ' + visitForm.email);
    setVisitForm({ name: '', phone: '', email: '', preferredDate: '', timeSlot: '', notes: '' });
  };

  const handleEnquiryChange = (e) => {
    const { name, value } = e.target;
    setEnquiryForm(prev => ({ ...prev, [name]: value }));
    if (enquiryErrors[name]) {
      setEnquiryErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleVisitChange = (e) => {
    const { name, value } = e.target;
    setVisitForm(prev => ({ ...prev, [name]: value }));
    if (visitErrors[name]) {
      setVisitErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const getMinDate = () => {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    return today.toISOString().split('T')[0];
  };

  return (
    <div className="min-h-screen bg-[#FFFBFE] font-['Roboto',sans-serif]">
      <Header />

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-24 right-4 z-50 max-w-md animate-in slide-in-from-right">
          <div className="bg-white rounded-2xl shadow-2xl border border-[#7ED9D0]/30 p-4 flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-[#7ED9D0]/20 flex items-center justify-center flex-shrink-0">
              <Icon name="CheckCircle" className="w-5 h-5 text-[#7ED9D0]" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-900 mb-1">Success!</p>
              <p className="text-sm text-gray-600">{toastMessage}</p>
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <Icon name="X" className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      <main>
        {/* Hero Section */}
        <section
          ref={el => sectionRefs.current.hero = el}
          className="relative pt-24 pb-12 md:pt-32 md:pb-16 overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&h=600&fit=crop&auto=format"
              alt="Contact us"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/1920x600/B8C1FF/ffffff?text=Contact+Us';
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
                <Icon name="MessageSquare" className="w-4 h-4" />
                Get in Touch
              </span>

              <h1
                className={`text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 transition-all duration-700 delay-100 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Contact &{' '}
                <span className="bg-gradient-to-r from-[#B8C1FF] to-[#F7C8D0] bg-clip-text text-transparent">
                  Enquiry
                </span>
              </h1>

              <p
                className={`text-lg md:text-xl text-gray-600 leading-relaxed transition-all duration-700 delay-200 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Have questions? We're here to help. Reach out to us or schedule a visit to experience SafeNest PG firsthand.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Details Section */}
        <section
          ref={el => sectionRefs.current.contact = el}
          className="py-12 md:py-16 bg-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {contactDetails.map((contact, index) => (
                <a
                  key={contact.title}
                  href={contact.href}
                  target={contact.href.startsWith('http') ? '_blank' : undefined}
                  rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`group p-6 bg-gradient-to-br from-white to-[#FFFBFE] rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-transparent hover:-translate-y-2 ${isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${contact.color}20` }}
                  >
                    <Icon name={contact.icon} className="w-7 h-7" style={{ color: contact.color }} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{contact.title}</h3>
                  <p className="text-[#6B7AE8] font-medium mb-1">{contact.value}</p>
                  <p className="text-gray-500 text-sm">{contact.subtext}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Forms Section */}
        <section
          ref={el => sectionRefs.current.forms = el}
          className="py-16 md:py-24 bg-gradient-to-b from-[#FFFBFE] to-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto">
              {/* Tab Switcher */}
              <div
                className={`flex p-1.5 bg-gray-100 rounded-2xl mb-8 transition-all duration-700 ${isVisible.forms ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <button
                  onClick={() => setActiveTab('enquiry')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold transition-all duration-300 ${activeTab === 'enquiry' ? 'bg-white text-[#B8C1FF] shadow-md' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  <Icon name="MessageCircle" className="w-5 h-5" />
                  Send Enquiry
                </button>
                <button
                  onClick={() => setActiveTab('visit')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold transition-all duration-300 ${activeTab === 'visit' ? 'bg-white text-[#7ED9D0] shadow-md' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  <Icon name="Calendar" className="w-5 h-5" />
                  Schedule Visit
                </button>
              </div>

              {/* Enquiry Form */}
              {activeTab === 'enquiry' && (
                <div
                  className={`bg-white rounded-3xl shadow-lg border border-gray-100 p-6 md:p-8 transition-all duration-700 delay-100 ${isVisible.forms ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#B8C1FF]/20 flex items-center justify-center">
                      <Icon name="Send" className="w-6 h-6 text-[#B8C1FF]" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Send an Enquiry</h2>
                      <p className="text-gray-500 text-sm">We'll respond within 24 hours</p>
                    </div>
                  </div>

                  <form onSubmit={handleEnquirySubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={enquiryForm.name}
                          onChange={handleEnquiryChange}
                          placeholder="Enter your name"
                          className={`w-full px-4 py-3.5 rounded-xl border ${enquiryErrors.name ? 'border-red-300 bg-red-50' : 'border-gray-200'} focus:border-[#B8C1FF] focus:ring-2 focus:ring-[#B8C1FF]/20 outline-none transition-all`}
                        />
                        {enquiryErrors.name && <p className="text-red-500 text-xs mt-1">{enquiryErrors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={enquiryForm.phone}
                          onChange={handleEnquiryChange}
                          placeholder="10-digit mobile number"
                          className={`w-full px-4 py-3.5 rounded-xl border ${enquiryErrors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200'} focus:border-[#B8C1FF] focus:ring-2 focus:ring-[#B8C1FF]/20 outline-none transition-all`}
                        />
                        {enquiryErrors.phone && <p className="text-red-500 text-xs mt-1">{enquiryErrors.phone}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          value={enquiryForm.email}
                          onChange={handleEnquiryChange}
                          placeholder="your@email.com"
                          className={`w-full px-4 py-3.5 rounded-xl border ${enquiryErrors.email ? 'border-red-300 bg-red-50' : 'border-gray-200'} focus:border-[#B8C1FF] focus:ring-2 focus:ring-[#B8C1FF]/20 outline-none transition-all`}
                        />
                        {enquiryErrors.email && <p className="text-red-500 text-xs mt-1">{enquiryErrors.email}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Room Preference *</label>
                        <select
                          name="roomPreference"
                          value={enquiryForm.roomPreference}
                          onChange={handleEnquiryChange}
                          className={`w-full px-4 py-3.5 rounded-xl border ${enquiryErrors.roomPreference ? 'border-red-300 bg-red-50' : 'border-gray-200'} focus:border-[#B8C1FF] focus:ring-2 focus:ring-[#B8C1FF]/20 outline-none transition-all bg-white`}
                        >
                          {roomOptions.map(option => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                          ))}
                        </select>
                        {enquiryErrors.roomPreference && <p className="text-red-500 text-xs mt-1">{enquiryErrors.roomPreference}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
                      <textarea
                        name="message"
                        value={enquiryForm.message}
                        onChange={handleEnquiryChange}
                        rows={4}
                        placeholder="Tell us about your requirements, move-in date, or any questions..."
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-[#B8C1FF] focus:ring-2 focus:ring-[#B8C1FF]/20 outline-none transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-gradient-to-r from-[#B8C1FF] to-[#9BA8FF] text-white rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-[#B8C1FF]/30 transition-all duration-300 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Icon name="Send" className="w-5 h-5" />
                          Send Enquiry
                        </>
                      )}
                    </button>
                  </form>
                </div>
              )}

              {/* Visit Form */}
              {activeTab === 'visit' && (
                <div
                  className={`bg-white rounded-3xl shadow-lg border border-gray-100 p-6 md:p-8 transition-all duration-700 delay-100 ${isVisible.forms ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#7ED9D0]/20 flex items-center justify-center">
                      <Icon name="CalendarCheck" className="w-6 h-6 text-[#7ED9D0]" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Schedule a Visit</h2>
                      <p className="text-gray-500 text-sm">Experience our facilities firsthand</p>
                    </div>
                  </div>

                  <form onSubmit={handleVisitSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={visitForm.name}
                          onChange={handleVisitChange}
                          placeholder="Enter your name"
                          className={`w-full px-4 py-3.5 rounded-xl border ${visitErrors.name ? 'border-red-300 bg-red-50' : 'border-gray-200'} focus:border-[#7ED9D0] focus:ring-2 focus:ring-[#7ED9D0]/20 outline-none transition-all`}
                        />
                        {visitErrors.name && <p className="text-red-500 text-xs mt-1">{visitErrors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={visitForm.phone}
                          onChange={handleVisitChange}
                          placeholder="10-digit mobile number"
                          className={`w-full px-4 py-3.5 rounded-xl border ${visitErrors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200'} focus:border-[#7ED9D0] focus:ring-2 focus:ring-[#7ED9D0]/20 outline-none transition-all`}
                        />
                        {visitErrors.phone && <p className="text-red-500 text-xs mt-1">{visitErrors.phone}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={visitForm.email}
                        onChange={handleVisitChange}
                        placeholder="your@email.com"
                        className={`w-full px-4 py-3.5 rounded-xl border ${visitErrors.email ? 'border-red-300 bg-red-50' : 'border-gray-200'} focus:border-[#7ED9D0] focus:ring-2 focus:ring-[#7ED9D0]/20 outline-none transition-all`}
                      />
                      {visitErrors.email && <p className="text-red-500 text-xs mt-1">{visitErrors.email}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date *</label>
                        <input
                          type="date"
                          name="preferredDate"
                          value={visitForm.preferredDate}
                          onChange={handleVisitChange}
                          min={getMinDate()}
                          className={`w-full px-4 py-3.5 rounded-xl border ${visitErrors.preferredDate ? 'border-red-300 bg-red-50' : 'border-gray-200'} focus:border-[#7ED9D0] focus:ring-2 focus:ring-[#7ED9D0]/20 outline-none transition-all`}
                        />
                        {visitErrors.preferredDate && <p className="text-red-500 text-xs mt-1">{visitErrors.preferredDate}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Time Slot *</label>
                        <select
                          name="timeSlot"
                          value={visitForm.timeSlot}
                          onChange={handleVisitChange}
                          className={`w-full px-4 py-3.5 rounded-xl border ${visitErrors.timeSlot ? 'border-red-300 bg-red-50' : 'border-gray-200'} focus:border-[#7ED9D0] focus:ring-2 focus:ring-[#7ED9D0]/20 outline-none transition-all bg-white`}
                        >
                          {timeSlots.map(slot => (
                            <option key={slot.value} value={slot.value}>{slot.label}</option>
                          ))}
                        </select>
                        {visitErrors.timeSlot && <p className="text-red-500 text-xs mt-1">{visitErrors.timeSlot}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
                      <textarea
                        name="notes"
                        value={visitForm.notes}
                        onChange={handleVisitChange}
                        rows={3}
                        placeholder="Any specific requirements or questions for the visit..."
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-[#7ED9D0] focus:ring-2 focus:ring-[#7ED9D0]/20 outline-none transition-all resize-none"
                      />
                    </div>

                    <div className="p-4 bg-[#7ED9D0]/10 rounded-xl">
                      <div className="flex items-start gap-3">
                        <Icon name="Info" className="w-5 h-5 text-[#7ED9D0] mt-0.5" />
                        <p className="text-sm text-gray-600">
                          Our team will confirm your visit via phone/email. Please bring a valid ID proof during your visit.
                        </p>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-gradient-to-r from-[#7ED9D0] to-[#5FC9C0] text-white rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-[#7ED9D0]/30 transition-all duration-300 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Scheduling...
                        </>
                      ) : (
                        <>
                          <Icon name="CalendarCheck" className="w-5 h-5" />
                          Schedule Visit
                        </>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section
          ref={el => sectionRefs.current.map = el}
          className="py-16 md:py-24 bg-white"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 bg-[#F7C8D0]/20 text-[#E8A0AA] rounded-full text-sm font-medium mb-4 transition-all duration-700 ${isVisible.map ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                <Icon name="MapPin" className="w-4 h-4" />
                Our Location
              </span>
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 delay-100 ${isVisible.map ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Find Us{' '}
                <span className="bg-gradient-to-r from-[#F7C8D0] to-[#B8C1FF] bg-clip-text text-transparent">Here</span>
              </h2>
              <p
                className={`text-gray-600 max-w-2xl mx-auto text-lg transition-all duration-700 delay-200 ${isVisible.map ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Conveniently located in the heart of the city, easily accessible by public transport
              </p>
            </div>

            <div
              className={`grid grid-cols-1 lg:grid-cols-3 gap-8 transition-all duration-700 delay-300 ${isVisible.map ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              {/* Address Card */}
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-gradient-to-br from-white to-[#FFFBFE] rounded-3xl p-6 shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
                    <Icon name="Building" className="w-5 h-5 text-[#B8C1FF]" />
                    Address
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    SafeNest Girls PG<br />
                    123 Safe Street, MG Road<br />
                    Near Metro Station<br />
                    Bangalore - 560001<br />
                    Karnataka, India
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#B8C1FF] font-medium hover:text-[#9BA8FF] transition-colors"
                  >
                    <Icon name="Navigation" className="w-4 h-4" />
                    Get Directions
                  </a>
                </div>

                <div className="bg-gradient-to-br from-white to-[#FFFBFE] rounded-3xl p-6 shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
                    <Icon name="Clock" className="w-5 h-5 text-[#7ED9D0]" />
                    Office Hours
                  </h3>
                  <div className="space-y-2 text-gray-600">
                    <div className="flex justify-between">
                      <span>Monday - Saturday</span>
                      <span className="font-medium">9:00 AM - 8:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="font-medium">10:00 AM - 4:00 PM</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-white to-[#FFFBFE] rounded-3xl p-6 shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
                    <Icon name="Landmark" className="w-5 h-5 text-[#F7C8D0]" />
                    Nearby Landmarks
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center gap-2">
                      <Icon name="Train" className="w-4 h-4 text-gray-400" />
                      200m from Metro Station
                    </li>
                    <li className="flex items-center gap-2">
                      <Icon name="GraduationCap" className="w-4 h-4 text-gray-400" />
                      0.5 km from XYZ College
                    </li>
                    <li className="flex items-center gap-2">
                      <Icon name="Hospital" className="w-4 h-4 text-gray-400" />
                      1 km from City Hospital
                    </li>
                  </ul>
                </div>
              </div>

              {/* Map */}
              <div className="lg:col-span-2 rounded-3xl overflow-hidden shadow-xl h-[400px] lg:h-auto">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9852225095584!2d77.59456231482192!3d12.971598990855432!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sMG%20Road%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1633072825747!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '400px' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SafeNest PG Location"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        @keyframes slide-in-from-right {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-in.slide-in-from-right {
          animation: slide-in-from-right 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ContactEnquiry;