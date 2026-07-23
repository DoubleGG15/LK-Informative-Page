import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../data';

const MENU_COLORS = ['#ADBBDA', '#3D52A0', '#ADBBDA', '#3D52A0'];
const ACCENT = '#FFCC33';

interface MenuItem {
  labelEs: string;
  labelEn: string;
  to: string;
  sub?: { labelEs: string; labelEn: string; anchor: string }[];
}

const menuItems: MenuItem[] = [
  {
    labelEs: 'Inicio',
    labelEn: 'Home',
    to: '/',
  },
  {
    labelEs: 'Académico',
    labelEn: 'Academics',
    to: '/academics',
    sub: [
      { labelEs: 'Programas', labelEn: 'Programs', anchor: 'programs' },
      { labelEs: 'Robótica', labelEn: 'Robotics', anchor: 'robotics' },
      { labelEs: 'Librería & Lab', labelEn: 'Library & Lab', anchor: 'library' },
      { labelEs: 'Santillana', labelEn: 'Santillana', anchor: 'santillana' },
    ],
  },
  {
    labelEs: 'Admisiones',
    labelEn: 'Admissions',
    to: '/admissions',
    sub: [
      { labelEs: 'Precios', labelEn: 'Prices', anchor: 'prices' },
      { labelEs: 'Uniformes', labelEn: 'Uniforms', anchor: 'uniforms' },
      { labelEs: 'Pagos', labelEn: 'Payments', anchor: 'payments' },
    ],
  },
  {
    labelEs: 'Contacto',
    labelEn: 'Contact',
    to: '/contact',
  },
];

interface StaggeredMenuProps {
  isFixed?: boolean;
}

export default function StaggeredMenu({ isFixed = false }: StaggeredMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const { language } = useApp();
  const t = translations[language];
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const getLabel = (item: MenuItem) =>
    language === 'es' ? item.labelEs : item.labelEn;

  const getSubLabel = (s: NonNullable<MenuItem['sub']>[0]) =>
    language === 'es' ? s.labelEs : s.labelEn;

  const overlay = (
    <>
      {/* Overlay backdrop */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-[100] transition-opacity duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        } bg-black/40 backdrop-blur-sm`}
      />

      {/* Staggered panel */}
      <div
        className={`fixed inset-y-0 right-0 z-[101] flex transition-all duration-500 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ width: 'min(480px, 100vw)' }}
      >
        {/* Stacked color strips */}
        {MENU_COLORS.map((color, i) => (
          <div
            key={i}
            className="absolute inset-y-0 transition-all duration-500"
            style={{
              backgroundColor: color,
              left: `${i * 6}px`,
              right: 0,
              transitionDelay: isOpen ? `${i * 50}ms` : `${(MENU_COLORS.length - 1 - i) * 50}ms`,
              transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
            }}
          />
        ))}

        {/* Main panel */}
        <div
          className="absolute inset-y-0 right-0 w-full bg-white dark:bg-gray-900 shadow-2xl flex flex-col overflow-y-auto transition-transform duration-500"
          style={{
            transitionDelay: isOpen ? '150ms' : '0ms',
            transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100 dark:border-gray-700">
            <img src="/logo.blazon.jpg" alt="Little Kings Logo" className="h-12 w-auto" />
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="Close menu"
            >
              <X className="h-6 w-6 text-gray-600 dark:text-gray-300" />
            </button>
          </div>

          {/* Nav items */}
          <nav className="flex-1 px-8 py-8">
            <ul className="space-y-2">
              {menuItems.map((item, idx) => (
                <li
                  key={item.to}
                  className="transition-all duration-500"
                  style={{
                    transitionDelay: isOpen ? `${200 + idx * 80}ms` : '0ms',
                    opacity: isOpen ? 1 : 0,
                    transform: isOpen ? 'translateX(0)' : 'translateX(40px)',
                  }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  <Link
                    to={item.to}
                    className="group flex items-center justify-between py-3 px-4 rounded-xl transition-all duration-200 hover:bg-[#3D52A0]/5 dark:hover:bg-[#3D52A0]/20"
                    onClick={() => setIsOpen(false)}
                  >
                    <span
                      className="text-3xl font-black tracking-tight transition-colors duration-200"
                      style={{
                        color: hoveredIdx === idx ? ACCENT : '#3D52A0',
                      }}
                    >
                      {getLabel(item)}
                    </span>
                    <span
                      className="text-xs font-bold px-2 py-1 rounded-full transition-all duration-200"
                      style={{
                        backgroundColor: hoveredIdx === idx ? ACCENT : '#ADBBDA',
                        color: hoveredIdx === idx ? '#3D52A0' : '#fff',
                      }}
                    >
                      0{idx + 1}
                    </span>
                  </Link>

                  {/* Sub-links */}
                  {item.sub && (
                    <ul className="pl-6 mt-1 space-y-1">
                      {item.sub.map((s) => (
                        <li key={s.anchor}>
                          <Link
                            to={`${item.to}#${s.anchor}`}
                            onClick={() => {
                              setIsOpen(false);
                              setTimeout(() => {
                                document.getElementById(s.anchor)?.scrollIntoView({ behavior: 'smooth' });
                              }, 100);
                            }}
                            className="block text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-[#3D52A0] dark:hover:text-[#FFCC33] transition-colors py-1"
                          >
                            — {getSubLabel(s)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Footer strip */}
          <div
            className="px-8 py-6 border-t border-gray-100 dark:border-gray-700 transition-all duration-500"
            style={{
              transitionDelay: isOpen ? '600ms' : '0ms',
              opacity: isOpen ? 1 : 0,
            }}
          >
            <p className="text-xs text-gray-400 dark:text-gray-500">
              {language === 'es' ? 'Formando líderes desde 2003' : 'Forming leaders since 2003'}
            </p>
            <p
              className="text-lg font-bold mt-1"
              style={{ color: ACCENT }}
            >
              Little Kings Bilingual School
            </p>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Trigger button — stays in the navbar flow */}
      <button
        onClick={() => setIsOpen(true)}
        aria-label={t.nav.home}
        className="flex flex-col gap-1.5 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group"
      >
        <span className="block w-6 h-0.5 bg-[#3D52A0] dark:bg-[#7091E6] group-hover:bg-[#FFCC33] transition-colors" />
        <span className="block w-4 h-0.5 bg-[#3D52A0] dark:bg-[#7091E6] group-hover:bg-[#FFCC33] transition-colors" />
        <span className="block w-6 h-0.5 bg-[#3D52A0] dark:bg-[#7091E6] group-hover:bg-[#FFCC33] transition-colors" />
      </button>

      {/* Overlay + panel rendered via portal to escape nav stacking context */}
      {isFixed ? createPortal(overlay, document.body) : overlay}
    </>
  );
}
