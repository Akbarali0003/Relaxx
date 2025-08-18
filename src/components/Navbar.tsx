import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { path: '/about', label: 'Biz haqimizda' },
    { path: '/news', label: 'Yangiliklar' },
    { path: '/location', label: 'Lokatsiya' },
    { path: '/signin', label: 'Sign In' },
    { path: '/xizmatlar', label: 'Xizmatlar' },
    { path: '/faq', label: 'FAQ' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all h-[85px] duration-500 ${
        isScrolled ? 'backdrop-blur-xl shadow-2xl' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold gradient-text hover:scale-110 transition-all duration-500"
        >
          Relax Cafe
        </Link>

        {/* Desktop menu */}
        <ul className="hidden md:flex items-center gap-6 text-lg font-semibold">
          {menuItems.map((item, idx) => (
            <li key={idx}>
              <Link
                to={item.path}
                className="hover:text-orange-500 transition"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded hover:bg-gray-800 transition"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu - slide down */}
      <div
        className={`md:hidden bg-gray-900 text-white overflow-hidden transition-all duration-500 ease-in-out ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col space-y-4 px-6 py-4">
          {menuItems.map((item, idx) => (
            <li key={idx}>
              <Link
                to={item.path}
                onClick={() => setOpen(false)}
                className="block hover:text-orange-400 transition"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
