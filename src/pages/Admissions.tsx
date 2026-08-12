import { useEffect, useState } from 'react';
import { Shirt, CreditCard, ExternalLink, Images } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations, uniformCards } from '../data';
import Modal from '../components/Modal';

type ModalType = 'payments' | null;

export default function Admissions() {
  const { language } = useApp();
  const t = translations[language];
  const [activeModal, setActiveModal] = useState<ModalType>(null);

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

  const openPaymentLink = () =>
    window.open('https://littlekings.edu.hn/payments', '_blank', 'noopener,noreferrer');

  return (
    <div className="pt-20">
      {/* Uniforms gallery */}
      <section id="uniforms" className="py-20 bg-gradient-to-br from-[#ADBBDA]/20 to-[#FFCC33]/10 dark:from-gray-800 dark:to-gray-700 fade-in transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#3D52A0] dark:text-[#7091E6] mb-4">
            {t.uniforms.title}
          </h2>
          <p className="text-center text-lg text-gray-600 dark:text-gray-400 mb-16">
            {t.uniforms.subtitle}
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {uniformCards.map((card) => (
              <div
                key={card.id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-[#FFCC33]"
              >
                <div className="relative h-64 overflow-hidden bg-gray-100 dark:bg-gray-700">
                  <img
                    src={card.image}
                    alt={t.uniforms[card.titleKey as keyof typeof t.uniforms] as string}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400 dark:text-gray-500 pointer-events-none">
                    <Shirt className="h-16 w-16 opacity-30" />
                  </div>
                  <span className="absolute top-3 left-3 px-3 py-1 text-xs font-bold bg-[#3D52A0] text-white rounded-full shadow-md">
                    {language === 'es' ? card.badgeEs : card.badgeEn}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#3D52A0] dark:text-[#7091E6] mb-2">
                    {t.uniforms[card.titleKey as keyof typeof t.uniforms] as string}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {t.uniforms[card.descKey as keyof typeof t.uniforms] as string}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payments section */}
      <section id="payments" className="py-20 bg-white dark:bg-gray-900 fade-in transition-colors">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#3D52A0] dark:text-[#7091E6] mb-4">
            {t.payments.title}
          </h2>
          <p className="text-center text-lg text-gray-600 dark:text-gray-400 mb-12">
            {t.payments.subtitle}
          </p>

          <div className="bg-gradient-to-br from-[#3D52A0]/10 to-[#FFCC33]/10 dark:from-gray-800 dark:to-gray-700 p-8 md:p-12 rounded-3xl shadow-xl border border-[#ADBBDA]/30">
            <div className="flex flex-col items-center text-center">
              <div className="p-4 bg-[#3D52A0] rounded-2xl mb-6 shadow-lg">
                <CreditCard className="h-12 w-12 text-white" />
              </div>
              <p className="text-lg text-gray-700 dark:text-gray-200 mb-2 max-w-xl">
                {t.payments.description}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 max-w-xl">
                {t.payments.instruction}
              </p>
              <button
                onClick={openPaymentLink}
                className="inline-flex items-center space-x-2 px-8 py-4 bg-[#FFCC33] text-[#3D52A0] font-bold rounded-xl shadow-[0_5px_0_0_#b48c18] hover:shadow-[0_15px_30px_rgba(255,204,51,0.4)] hover:-translate-y-2 transition-all duration-300"
              >
                <ExternalLink className="h-5 w-5" />
                <span>{t.payments.buttonText}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Cafeteria */}
      <section id="cafeteria" className="py-20 bg-gradient-to-br from-[#ADBBDA]/20 to-[#FFCC33]/10 dark:from-gray-800 dark:to-gray-700 fade-in transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#3D52A0] dark:text-[#7091E6] mb-4">
            {t.cafeteria.title}
          </h2>
          <p className="text-center text-lg text-gray-600 dark:text-gray-400 mb-16">
            {t.cafeteria.subtitle}
          </p>
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-br from-[#FFCC33]/20 to-[#ADBBDA]/20 dark:from-gray-700 dark:to-gray-800 p-12 rounded-2xl shadow-xl text-center">
              <Images className="h-20 w-20 mx-auto mb-6 text-[#3D52A0] dark:text-[#7091E6]" />
              <p className="text-lg text-gray-700 dark:text-gray-200 mb-4">{t.cafeteria.description}</p>
              <div className="inline-block px-6 py-3 bg-[#3D52A0] text-white rounded-full">{t.cafeteria.coming}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Payments Modal */}
      <Modal isOpen={activeModal === 'payments'} onClose={() => setActiveModal(null)} title={t.payments.title}>
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-[#3D52A0] dark:text-[#7091E6] mb-2">{t.payments.subtitle}</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">{t.payments.description}</p>
          <div className="bg-yellow-50 dark:bg-yellow-900/30 border-l-4 border-[#FFCC33] p-4 rounded">
            <p className="text-sm text-gray-800 dark:text-yellow-200 font-medium">{t.payments.instruction}</p>
          </div>
        </div>
        <div className="bg-gradient-to-br from-[#3D52A0]/10 to-[#FFCC33]/10 dark:from-gray-700 dark:to-gray-700 p-6 rounded-xl mb-6 text-center">
          <button
            onClick={openPaymentLink}
            className="inline-flex items-center space-x-2 px-8 py-4 bg-[#FFCC33] text-[#3D52A0] font-bold rounded-xl shadow-[0_5px_0_0_#b48c18] hover:shadow-[0_15px_30px_rgba(255,204,51,0.4)] hover:-translate-y-2 transition-all duration-300"
          >
            <ExternalLink className="h-5 w-5" />
            <span>{t.payments.buttonText}</span>
          </button>
        </div>
        <button onClick={() => setActiveModal(null)} className="w-full px-6 py-3 bg-gradient-to-r from-[#3D52A0] to-[#FFCC33] text-white font-semibold rounded-lg hover:shadow-xl transition-all">
          {t.payments.close}
        </button>
      </Modal>
    </div>
  );
}
