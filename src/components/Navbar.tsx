import { Sun, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { translations } from '../data';
import StaggeredMenu from './StaggeredMenu';

export default function Navbar() {
  const { language, setLanguage, isDark, toggleDark } = useApp();
  const t = translations[language];

  return (
    <nav className="fixed top-0 w-full bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm shadow-md z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo + name */}
          <Link to="/" className="flex items-center space-x-3 group">
            <img
              src="/logo.blazon.jpg"
              alt="Little Kings Logo"
              className="h-12 w-12 rounded-lg shadow-md group-hover:scale-110 transition-transform"
            />
            <div className="hidden sm:block">
              <span className="block text-lg font-bold text-[#3D52A0] dark:text-[#7091E6] leading-tight">
                Little Kings
              </span>
              <span className="block text-xs text-gray-600 dark:text-gray-400 leading-tight">
                Bilingual School
              </span>
            </div>
          </Link>

          {/* Right side controls */}
          <div className="flex items-center space-x-3">
            {/* Language toggle */}
            <div className="flex items-center rounded-full bg-gray-100 dark:bg-gray-700 p-1">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 rounded-full text-sm font-bold transition-all ${
                  language === 'en'
                    ? 'bg-[#3D52A0] text-white shadow'
                    : 'text-gray-500 dark:text-gray-400 hover:text-[#3D52A0]'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('es')}
                className={`px-3 py-1.5 rounded-full text-sm font-bold transition-all ${
                  language === 'es'
                    ? 'bg-[#3D52A0] text-white shadow'
                    : 'text-gray-500 dark:text-gray-400 hover:text-[#3D52A0]'
                }`}
              >
                ES
              </button>
            </div>

            {/* Dark mode toggle */}
            <button
              onClick={toggleDark}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              aria-label={t.dark.toggle}
              title={isDark ? t.dark.light : t.dark.dark}
            >
              {isDark ? <Sun className="h-5 w-5 text-[#FFCC33]" /> : <Moon className="h-5 w-5 text-[#3D52A0]" />}
            </button>

            {/* Staggered menu trigger */}
            <StaggeredMenu isFixed />
          </div>
        </div>
      </div>
    </nav>
  );
}
