import { Link } from 'react-router-dom';
import Icon from './Icon';

const Footer = () => {
  const quickLinks = [
    { name: 'Rooms', path: '/rooms' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  const supportLinks = [
    { name: 'FAQ', path: '/faq' },
    { name: 'Terms & Conditions', path: '/terms' },
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Refund Policy', path: '/refund' }
  ];

  const socialLinks = [
    { name: 'Facebook', icon: 'Facebook' },
    { name: 'Instagram', icon: 'Instagram' },
    { name: 'Twitter', icon: 'Twitter' },
    { name: 'Youtube', icon: 'Youtube' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#B8C1FF] to-[#F7C8D0] flex items-center justify-center">
                <Icon name="Home" className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg">SafeNest PG</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              A safe, comfortable, and caring home for girls. We provide the best living experience with top-notch facilities and 24/7 security.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#B8C1FF] transition-colors duration-300"
                  aria-label={social.name}
                >
                  <Icon name={social.icon} className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-[#B8C1FF] transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Support</h4>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-[#B8C1FF] transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Icon name="MapPin" className="w-5 h-5 text-[#B8C1FF] flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">123 Safe Street, MG Road, Bangalore - 560001</span>
              </li>
              <li className="flex items-center gap-3">
                <Icon name="Phone" className="w-5 h-5 text-[#B8C1FF] flex-shrink-0" />
                <span className="text-gray-400 text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Icon name="Mail" className="w-5 h-5 text-[#B8C1FF] flex-shrink-0" />
                <span className="text-gray-400 text-sm">hello@safenestpg.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© 2024 SafeNest PG. All rights reserved.</p>
          <p className="text-gray-500 text-sm">Made with <Icon name="Heart" className="w-4 h-4 inline text-[#F7C8D0]" /> for girls safety</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;