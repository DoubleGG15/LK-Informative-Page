import { Link } from 'react-router-dom';
import { BookOpen, Facebook, Instagram, MessageCircle, Phone, Mail, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../data';

export default function Footer() {
  const { language } = useApp();
  const t = translations[language];

  const openWhatsApp = () => window.open('https://wa.me/50495330131', '_blank');

  return (
    <footer className="bg-gradient-to-r from-[#3D52A0] to-[#7091E6] dark:from-gray-800 dark:to-gray-700 text-white py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#FFCC33] to-[#ADBBDA] rounded-lg flex items-center justify-center">
                <BookOpen className="h-7 w-7 text-[#3D52A0]" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">Little Kings</span>
                <p className="text-sm text-white/80">Bilingual School</p>
              </div>
            </div>
            <p className="text-white/80 text-sm">{t.footer.tagline}</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">{t.contact.title}</h4>
            <div className="space-y-2 text-sm text-white/80">
              <p className="flex items-center gap-2"><Phone className="h-4 w-4" />{t.contact.phone}</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4" />{t.contact.email}</p>
              <p className="flex items-center gap-2"><Clock className="h-4 w-4" />{t.contact.hoursText}</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">{t.footer.followUs}</h4>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/littlekingsbs" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="https://www.instagram.com/littlekings_stjude" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <button onClick={openWhatsApp} className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <MessageCircle className="h-6 w-6" />
              </button>
            </div>
            <Link to="/contact" className="inline-block mt-4 text-sm text-white/80 hover:text-[#FFCC33] transition-colors">
              {t.nav.contact} →
            </Link>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-white/60">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
