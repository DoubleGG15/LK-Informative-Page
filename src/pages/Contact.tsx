import { useEffect, useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../data';
import { supabase } from '../lib/supabase';

export default function Contact() {
  const { language } = useApp();
  const t = translations[language];
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSubmitMessage(t.contact.form.error);
      return;
    }
    setIsSubmitting(true);
    setSubmitMessage('');
    try {
      const { error } = await supabase.from('contact_messages').insert({
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
      });
      if (error) throw error;
      setSubmitMessage(t.contact.form.success);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitMessage(''), 5000);
    } catch {
      setSubmitMessage(t.contact.form.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const openWhatsApp = () => window.open('https://wa.me/50495330131', '_blank');

  return (
    <div className="pt-20">
      <section id="contact" className="py-20 bg-[#3D52A0] dark:bg-gray-800 fade-in transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">{t.contact.title}</h2>
          <p className="text-center text-lg text-[#FFCC33] mb-16">{t.contact.subtitle}</p>
          <div className="grid md:grid-cols-2 gap-12">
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
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <iframe src="https://maps.google.com/maps?q=15.8477,-87.9519&t=&z=16&ie=UTF8&iwloc=&output=embed" width="100%" height="256" className="rounded-t-xl" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="School location"></iframe>
                <a href="https://maps.app.goo.gl/3veFD2nZ4izDBUx69" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center space-x-2 w-full py-3 bg-[#FFCC33] text-[#3D52A0] font-semibold hover:bg-[#FFCC33]/90 transition-colors">
                  <MapPin className="h-5 w-5" />
                  <span>{language === 'es' ? 'Ver en Google Maps' : 'View on Google Maps'}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
              {[
                { id: 'name', label: t.contact.form.name, type: 'text' },
                { id: 'email', label: t.contact.form.email, type: 'email' },
              ].map((f) => (
                <div key={f.id} className="mb-6">
                  <label htmlFor={f.id} className="block text-sm font-semibold text-[#3D52A0] dark:text-[#7091E6] mb-2">{f.label}</label>
                  <input
                    type={f.type}
                    id={f.id}
                    value={formData[f.id as 'name' | 'email']}
                    onChange={(e) => setFormData({ ...formData, [f.id]: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-[#3D52A0] focus:border-transparent outline-none transition-all"
                  />
                </div>
              ))}
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-semibold text-[#3D52A0] dark:text-[#7091E6] mb-2">{t.contact.form.message}</label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-[#3D52A0] focus:border-transparent outline-none transition-all resize-none"
                ></textarea>
              </div>
              <button type="submit" disabled={isSubmitting} className="w-full px-8 py-4 bg-gradient-to-r from-[#3D52A0] to-[#FFCC33] text-white font-semibold rounded-lg hover:shadow-xl transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2">
                {isSubmitting && <Loader2 className="h-5 w-5 animate-spin" />}
                <span>{isSubmitting ? t.contact.form.sending : t.contact.form.submit}</span>
              </button>
              {submitMessage && (
                <p className={`mt-4 text-center font-semibold ${submitMessage === t.contact.form.success ? 'text-green-600 dark:text-green-400' : 'text-red-400'}`}>{submitMessage}</p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
