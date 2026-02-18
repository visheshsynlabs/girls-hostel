import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const [enquiries, setEnquiries] = useState([
    { id: 1, name: 'Priya Sharma', email: 'priya@email.com', phone: '9876543210', roomType: 'Single', date: '2024-01-15', status: 'new', message: 'Looking for accommodation near college' },
    { id: 2, name: 'Ananya Reddy', email: 'ananya@email.com', phone: '9876543211', roomType: 'Double', date: '2024-01-14', status: 'contacted', message: 'Need room from February' },
    { id: 3, name: 'Meera Patel', email: 'meera@email.com', phone: '9876543212', roomType: 'Triple', date: '2024-01-13', status: 'new', message: 'Budget friendly option needed' },
    { id: 4, name: 'Kavitha Nair', email: 'kavitha@email.com', phone: '9876543213', roomType: 'Single', date: '2024-01-12', status: 'converted', message: 'Working professional' },
    { id: 5, name: 'Sneha Gupta', email: 'sneha@email.com', phone: '9876543214', roomType: 'Double', date: '2024-01-11', status: 'new', message: 'CA student' }
  ]);

  const [visits, setVisits] = useState([
    { id: 1, name: 'Divya Krishnan', phone: '9876543220', date: '2024-01-20', time: '10:00 AM', status: 'scheduled' },
    { id: 2, name: 'Nisha Mehta', phone: '9876543221', date: '2024-01-21', time: '2:00 PM', status: 'scheduled' },
    { id: 3, name: 'Riya Sharma', phone: '9876543222', date: '2024-01-19', time: '11:00 AM', status: 'completed' },
    { id: 4, name: 'Pooja Iyer', phone: '9876543223', date: '2024-01-22', time: '4:00 PM', status: 'scheduled' }
  ]);

  const [rooms, setRooms] = useState([
    { id: 1, type: 'Single', total: 20, occupied: 18, available: 2, price: 12000 },
    { id: 2, type: 'Double', total: 30, occupied: 25, available: 5, price: 8000 },
    { id: 3, type: 'Triple', total: 15, occupied: 12, available: 3, price: 6000 }
  ]);

  const [gallery, setGallery] = useState([
    { id: 1, url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop&auto=format', category: 'Rooms', title: 'Single Room' },
    { id: 2, url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=300&fit=crop&auto=format', category: 'Rooms', title: 'Double Room' },
    { id: 3, url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop&auto=format', category: 'Dining', title: 'Dining Hall' },
    { id: 4, url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop&auto=format', category: 'Study', title: 'Study Room' }
  ]);

  const [testimonials, setTestimonials] = useState([
    { id: 1, name: 'Priya Sharma', role: 'Student', rating: 5, feedback: 'Amazing place to stay!', date: '2024-01-10', approved: true },
    { id: 2, name: 'Mrs. Sunita Reddy', role: 'Parent', rating: 5, feedback: 'Very safe for my daughter', date: '2024-01-08', approved: true },
    { id: 3, name: 'Meera Patel', role: 'Student', rating: 4, feedback: 'Good facilities and food', date: '2024-01-05', approved: false }
  ]);

  const [mealPlan, setMealPlan] = useState({
    monday: { breakfast: 'Idli, Sambar, Chutney', lunch: 'Rice, Dal, Aloo Gobi', dinner: 'Jeera Rice, Rajma' },
    tuesday: { breakfast: 'Poha, Jalebi', lunch: 'Rice, Sambar, Bhindi', dinner: 'Pulao, Chole' },
    wednesday: { breakfast: 'Upma, Chutney', lunch: 'Rice, Kadhi, Mix Veg', dinner: 'Fried Rice, Manchurian' },
    thursday: { breakfast: 'Paratha, Curd', lunch: 'Rice, Dal, Baingan', dinner: 'Roti, Dal Makhani' },
    friday: { breakfast: 'Dosa, Sambar', lunch: 'Biryani, Raita', dinner: 'Pav Bhaji' },
    saturday: { breakfast: 'Chole Bhature', lunch: 'Rice, Dal, Paneer', dinner: 'Pizza, Pasta' },
    sunday: { breakfast: 'Puri, Aloo', lunch: 'Special Thali', dinner: 'Chinese Combo' }
  });

  const [editingMeal, setEditingMeal] = useState(null);
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [newGalleryCategory, setNewGalleryCategory] = useState('Rooms');
  const [newGalleryTitle, setNewGalleryTitle] = useState('');

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'enquiries', label: 'Enquiries', icon: 'MessageSquare' },
    { id: 'visits', label: 'Visits', icon: 'Calendar' },
    { id: 'rooms', label: 'Room Availability', icon: 'Bed' },
    { id: 'gallery', label: 'Gallery', icon: 'Image' },
    { id: 'meals', label: 'Meal Plan', icon: 'Utensils' },
    { id: 'testimonials', label: 'Testimonials', icon: 'MessageCircle' }
  ];

  const stats = [
    { label: 'New Enquiries', value: enquiries.filter(e => e.status === 'new').length, icon: 'MessageSquare', color: '#B8C1FF', trend: '+12%' },
    { label: 'Upcoming Visits', value: visits.filter(v => v.status === 'scheduled').length, icon: 'Calendar', color: '#7ED9D0', trend: '+5%' },
    { label: 'Rooms Available', value: rooms.reduce((acc, r) => acc + r.available, 0), icon: 'Bed', color: '#F7C8D0', trend: '-2' },
    { label: 'Total Residents', value: rooms.reduce((acc, r) => acc + r.occupied, 0), icon: 'Users', color: '#B8C1FF', trend: '+8' }
  ];

  useEffect(() => {
    const isAuth = localStorage.getItem('adminAuth');
    if (!isAuth) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const displayToast = (message) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/admin/login');
  };

  const updateEnquiryStatus = (id, status) => {
    setEnquiries(prev => prev.map(e => e.id === id ? { ...e, status } : e));
    displayToast('Enquiry status updated');
  };

  const deleteEnquiry = (id) => {
    setEnquiries(prev => prev.filter(e => e.id !== id));
    displayToast('Enquiry deleted');
  };

  const updateVisitStatus = (id, status) => {
    setVisits(prev => prev.map(v => v.id === id ? { ...v, status } : v));
    displayToast('Visit status updated');
  };

  const updateRoomAvailability = (id, field, value) => {
    setRooms(prev => prev.map(r => {
      if (r.id === id) {
        const newRoom = { ...r, [field]: parseInt(value) || 0 };
        newRoom.available = newRoom.total - newRoom.occupied;
        return newRoom;
      }
      return r;
    }));
    displayToast('Room availability updated');
  };

  const addGalleryImage = () => {
    if (newGalleryUrl && newGalleryTitle) {
      setGallery(prev => [...prev, {
        id: Date.now(),
        url: newGalleryUrl,
        category: newGalleryCategory,
        title: newGalleryTitle
      }]);
      setNewGalleryUrl('');
      setNewGalleryTitle('');
      displayToast('Image added to gallery');
    }
  };

  const deleteGalleryImage = (id) => {
    setGallery(prev => prev.filter(g => g.id !== id));
    displayToast('Image deleted');
  };

  const updateMealPlan = (day, meal, value) => {
    setMealPlan(prev => ({
      ...prev,
      [day]: { ...prev[day], [meal]: value }
    }));
  };

  const saveMealPlan = () => {
    setEditingMeal(null);
    displayToast('Meal plan saved');
  };

  const toggleTestimonialApproval = (id) => {
    setTestimonials(prev => prev.map(t => t.id === id ? { ...t, approved: !t.approved } : t));
    displayToast('Testimonial status updated');
  };

  const deleteTestimonial = (id) => {
    setTestimonials(prev => prev.filter(t => t.id !== id));
    displayToast('Testimonial deleted');
  };

  const filteredEnquiries = enquiries.filter(e =>
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FFFBFE] font-['Roboto',sans-serif] flex">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 bg-white rounded-xl shadow-xl border border-gray-100 p-4 flex items-center gap-3 animate-slide-in">
          <div className="w-8 h-8 rounded-full bg-[#7ED9D0]/20 flex items-center justify-center">
            <Icon name="Check" className="w-4 h-4 text-[#7ED9D0]" />
          </div>
          <span className="text-gray-700 font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-100 transform transition-transform duration-300 lg:transform-none ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#B8C1FF] to-[#F7C8D0] flex items-center justify-center">
              <Icon name="Shield" className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-gray-900">SafeNest</h1>
              <p className="text-xs text-gray-500">Admin Panel</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-1">
          {sidebarItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveSection(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${activeSection === item.id ? 'bg-gradient-to-r from-[#B8C1FF]/20 to-[#F7C8D0]/20 text-[#6B7AE8]' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <Icon name={item.icon} className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-colors"
          >
            <Icon name="LogOut" className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-h-screen">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-100 px-4 lg:px-8 py-4 sticky top-0 z-30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <Icon name="Menu" className="w-6 h-6 text-gray-600" />
              </button>
              <div>
                <h2 className="text-xl font-bold text-gray-900 capitalize">{activeSection}</h2>
                <p className="text-sm text-gray-500">Manage your PG operations</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="hidden md:flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-[#B8C1FF] transition-colors"
              >
                <Icon name="ExternalLink" className="w-4 h-4" />
                <span className="text-sm">View Site</span>
              </Link>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#B8C1FF] to-[#F7C8D0] flex items-center justify-center">
                  <span className="text-white font-semibold">A</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="p-4 lg:p-8">
          {/* Overview Section */}
          {activeSection === 'overview' && (
            <div className="space-y-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${stat.color}20` }}
                      >
                        <Icon name={stat.icon} className="w-6 h-6" style={{ color: stat.color }} />
                      </div>
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${stat.trend.startsWith('+') ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                        {stat.trend}
                      </span>
                    </div>
                    <div className="mt-4">
                      <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                      <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Enquiries */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900">Recent Enquiries</h3>
                    <button
                      onClick={() => setActiveSection('enquiries')}
                      className="text-sm text-[#B8C1FF] hover:underline"
                    >
                      View All
                    </button>
                  </div>
                  <div className="space-y-3">
                    {enquiries.slice(0, 4).map(enquiry => (
                      <div key={enquiry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#B8C1FF] to-[#F7C8D0] flex items-center justify-center">
                            <span className="text-white font-semibold text-sm">{enquiry.name.charAt(0)}</span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 text-sm">{enquiry.name}</p>
                            <p className="text-xs text-gray-500">{enquiry.roomType} Room</p>
                          </div>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${enquiry.status === 'new' ? 'bg-blue-100 text-blue-600' : enquiry.status === 'contacted' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'}`}>
                          {enquiry.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Upcoming Visits */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900">Upcoming Visits</h3>
                    <button
                      onClick={() => setActiveSection('visits')}
                      className="text-sm text-[#B8C1FF] hover:underline"
                    >
                      View All
                    </button>
                  </div>
                  <div className="space-y-3">
                    {visits.filter(v => v.status === 'scheduled').slice(0, 4).map(visit => (
                      <div key={visit.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#7ED9D0]/20 flex items-center justify-center">
                            <Icon name="Calendar" className="w-5 h-5 text-[#7ED9D0]" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 text-sm">{visit.name}</p>
                            <p className="text-xs text-gray-500">{visit.date} at {visit.time}</p>
                          </div>
                        </div>
                        <Icon name="ChevronRight" className="w-4 h-4 text-gray-400" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Enquiries Section */}
          {activeSection === 'enquiries' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h3 className="font-bold text-gray-900">All Enquiries</h3>
                  <div className="relative">
                    <Icon name="Search" className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search enquiries..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:border-[#B8C1FF] focus:ring-2 focus:ring-[#B8C1FF]/20 outline-none transition-all w-full sm:w-64"
                    />
                  </div>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Contact</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Room</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredEnquiries.map(enquiry => (
                      <tr key={enquiry.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#B8C1FF] to-[#F7C8D0] flex items-center justify-center">
                              <span className="text-white font-semibold text-xs">{enquiry.name.charAt(0)}</span>
                            </div>
                            <span className="font-medium text-gray-900">{enquiry.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-sm text-gray-900">{enquiry.email}</p>
                            <p className="text-xs text-gray-500">{enquiry.phone}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">{enquiry.roomType}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{enquiry.date}</td>
                        <td className="px-6 py-4">
                          <select
                            value={enquiry.status}
                            onChange={(e) => updateEnquiryStatus(enquiry.id, e.target.value)}
                            className={`text-xs px-3 py-1.5 rounded-full border-0 font-medium ${enquiry.status === 'new' ? 'bg-blue-100 text-blue-600' : enquiry.status === 'contacted' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'}`}
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="converted">Converted</option>
                          </select>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => deleteEnquiry(enquiry.id)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Icon name="Trash2" className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Visits Section */}
          {activeSection === 'visits' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h3 className="font-bold text-gray-900">Scheduled Visits</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Visitor</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Phone</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Time</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {visits.map(visit => (
                      <tr key={visit.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-900">{visit.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{visit.phone}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{visit.date}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{visit.time}</td>
                        <td className="px-6 py-4">
                          <span className={`text-xs px-3 py-1.5 rounded-full font-medium ${visit.status === 'scheduled' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
                            {visit.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {visit.status === 'scheduled' && (
                            <button
                              onClick={() => updateVisitStatus(visit.id, 'completed')}
                              className="px-3 py-1.5 bg-[#7ED9D0]/10 text-[#7ED9D0] rounded-lg text-sm font-medium hover:bg-[#7ED9D0]/20 transition-colors"
                            >
                              Mark Complete
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Rooms Section */}
          {activeSection === 'rooms' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {rooms.map(room => (
                  <div key={room.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-gray-900">{room.type} Room</h3>
                      <span className="text-lg font-bold text-[#B8C1FF]">₹{room.price.toLocaleString()}</span>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm text-gray-500 block mb-1">Total Rooms</label>
                        <input
                          type="number"
                          value={room.total}
                          onChange={(e) => updateRoomAvailability(room.id, 'total', e.target.value)}
                          className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-[#B8C1FF] focus:ring-2 focus:ring-[#B8C1FF]/20 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-sm text-gray-500 block mb-1">Occupied</label>
                        <input
                          type="number"
                          value={room.occupied}
                          onChange={(e) => updateRoomAvailability(room.id, 'occupied', e.target.value)}
                          className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:border-[#B8C1FF] focus:ring-2 focus:ring-[#B8C1FF]/20 outline-none"
                        />
                      </div>
                      <div className="p-4 bg-[#7ED9D0]/10 rounded-xl">
                        <p className="text-sm text-gray-600">Available</p>
                        <p className="text-2xl font-bold text-[#7ED9D0]">{room.available}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Gallery Section */}
          {activeSection === 'gallery' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">Add New Image</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <input
                    type="text"
                    placeholder="Image URL"
                    value={newGalleryUrl}
                    onChange={(e) => setNewGalleryUrl(e.target.value)}
                    className="px-4 py-2 border border-gray-200 rounded-xl focus:border-[#B8C1FF] focus:ring-2 focus:ring-[#B8C1FF]/20 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Title"
                    value={newGalleryTitle}
                    onChange={(e) => setNewGalleryTitle(e.target.value)}
                    className="px-4 py-2 border border-gray-200 rounded-xl focus:border-[#B8C1FF] focus:ring-2 focus:ring-[#B8C1FF]/20 outline-none"
                  />
                  <select
                    value={newGalleryCategory}
                    onChange={(e) => setNewGalleryCategory(e.target.value)}
                    className="px-4 py-2 border border-gray-200 rounded-xl focus:border-[#B8C1FF] focus:ring-2 focus:ring-[#B8C1FF]/20 outline-none bg-white"
                  >
                    <option>Rooms</option>
                    <option>Dining</option>
                    <option>Study</option>
                    <option>Entrance</option>
                    <option>Surroundings</option>
                  </select>
                  <button
                    onClick={addGalleryImage}
                    className="px-4 py-2 bg-[#B8C1FF] text-white rounded-xl font-medium hover:bg-[#9BA8FF] transition-colors flex items-center justify-center gap-2"
                  >
                    <Icon name="Plus" className="w-4 h-4" />
                    Add Image
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {gallery.map(image => (
                  <div key={image.id} className="group relative rounded-2xl overflow-hidden bg-gray-100">
                    <img
                      src={image.url}
                      alt={image.title}
                      className="w-full aspect-square object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/400x400/B8C1FF/ffffff?text=Image';
                      }}
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                      <p className="text-white font-medium text-sm">{image.title}</p>
                      <p className="text-white/70 text-xs">{image.category}</p>
                      <button
                        onClick={() => deleteGalleryImage(image.id)}
                        className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                      >
                        <Icon name="Trash2" className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Meal Plan Section */}
          {activeSection === 'meals' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-bold text-gray-900">Weekly Meal Plan</h3>
                <button
                  onClick={saveMealPlan}
                  className="px-4 py-2 bg-[#7ED9D0] text-white rounded-xl font-medium hover:bg-[#5FC9C0] transition-colors flex items-center gap-2"
                >
                  <Icon name="Save" className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Day</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Breakfast</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Lunch</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Dinner</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {Object.entries(mealPlan).map(([day, meals]) => (
                      <tr key={day} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900 capitalize">{day}</td>
                        <td className="px-6 py-4">
                          <input
                            type="text"
                            value={meals.breakfast}
                            onChange={(e) => updateMealPlan(day, 'breakfast', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-[#B8C1FF] focus:ring-2 focus:ring-[#B8C1FF]/20 outline-none"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <input
                            type="text"
                            value={meals.lunch}
                            onChange={(e) => updateMealPlan(day, 'lunch', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-[#B8C1FF] focus:ring-2 focus:ring-[#B8C1FF]/20 outline-none"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <input
                            type="text"
                            value={meals.dinner}
                            onChange={(e) => updateMealPlan(day, 'dinner', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-[#B8C1FF] focus:ring-2 focus:ring-[#B8C1FF]/20 outline-none"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Testimonials Section */}
          {activeSection === 'testimonials' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h3 className="font-bold text-gray-900">Manage Testimonials</h3>
              </div>
              <div className="divide-y divide-gray-100">
                {testimonials.map(testimonial => (
                  <div key={testimonial.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#B8C1FF] to-[#F7C8D0] flex items-center justify-center">
                          <span className="text-white font-semibold">{testimonial.name.charAt(0)}</span>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{testimonial.name}</h4>
                          <p className="text-sm text-gray-500">{testimonial.role}</p>
                          <div className="flex items-center gap-1 mt-1">
                            {[...Array(5)].map((_, i) => (
                              <Icon
                                key={i}
                                name="Star"
                                className={`w-4 h-4 ${i < testimonial.rating ? 'text-amber-400 fill-current' : 'text-gray-300'}`}
                              />
                            ))}
                          </div>
                          <p className="text-gray-600 mt-2 text-sm">"{testimonial.feedback}"</p>
                          <p className="text-xs text-gray-400 mt-2">{testimonial.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleTestimonialApproval(testimonial.id)}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${testimonial.approved ? 'bg-green-100 text-green-600 hover:bg-green-200' : 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200'}`}
                        >
                          {testimonial.approved ? 'Approved' : 'Pending'}
                        </button>
                        <button
                          onClick={() => deleteTestimonial(testimonial.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Icon name="Trash2" className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <style>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;