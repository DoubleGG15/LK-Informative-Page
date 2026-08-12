import { useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../data';

export default function Contact() {
  const { language } = useApp();
  const t = translations[language];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('fade-in-visible');
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openWhatsApp = () => window.open('https://wa.me/50495330131', '_blank', 'noopener,noreferrer');

  return (
    <div className="pt-20">
      <section id="contact" className="py-20 bg-[#3D52A0] dark:bg-gray-800 fade-in transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">{t.contact.title}</h2>
          <p className="text-center text-lg text-[#FFCC33] mb-16">{t.contact.subtitle}</p>
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div>
              <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg mb-8">
                <div className="space-y-6">
                  {[
                    { icon: <MapPin className="h-6 w-6 text-white" />, bg: 'bg-[#3D52A0]', label: t.contact.addressLabel, value: t.contact.address },
                    { icon: <Phone className="h-6 w-6 text-[#3D52A0]" />, bg: 'bg-[#FFCC33]', label: t.contact.phoneLabel, value: t.contact.phone },
                    { icon: <Mail className="h-6 w-6 text-white" />, bg: 'bg-[#ADBBDA]', label: 'Email', value: t.contact.email },
                    { icon: <Clock className="h-6 w-6 text-white" />, bg: 'bg-[#3D52A0]', label: t.contact.hours, value: t.contact.hoursText },
                  ].map((c, i) => (
                    <div key={i} className="flex items-start space-x-4">
                      <div className={`p-3 ${c.bg} rounded-full`}>{c.icon}</div>
                      <div>
                        <h3 className="font-semibold text-[#3D52A0] dark:text-[#7091E6] mb-1">{c.label}</h3>
                        <p className="text-gray-700 dark:text-gray-200">{c.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button onClick={openWhatsApp} className="w-full mt-6 px-6 py-4 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center space-x-2">
                  <MessageCircle className="h-5 w-5" />
                  <span>{t.contact.whatsapp}</span>
                </button>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg h-full min-h-[400px] flex flex-col">
              <iframe
                src="https://maps.google.com/maps?q=15.8477,-87.9519&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                className="rounded-t-xl flex-1"
                style={{ border: 0, minHeight: '300px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="School location"
              ></iframe>
              <a
                href="https://maps.app.goo.gl/3veFD2nZ4izDBUx69"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 w-full py-3 bg-[#FFCC33] text-[#3D52A0] font-semibold hover:bg-[#FFCC33]/90 transition-colors"
              >
                <MapPin className="h-5 w-5" />
                <span>{language === 'es' ? 'Ver en Google Maps' : 'View on Google Maps'}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
