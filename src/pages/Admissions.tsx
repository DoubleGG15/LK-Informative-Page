import { useEffect, useState } from 'react';
import { Shirt, ShoppingBag, CreditCard, CheckCircle2, XCircle, FileText, Download, Users, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations, dailyUniformBoys, dailyUniformGirls, peUniform, bookCosts, supplyGrades } from '../data';
import Modal from '../components/Modal';

type ModalType = 'payments' | 'dailyUniform' | 'peUniform' | 'books' | 'supplies' | null;

export default function Admissions() {
  const { language } = useApp();
  const t = translations[language];
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [selectedGrade, setSelectedGrade] = useState<string | null>(null);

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

  const levelBadge = (levels: readonly string[]) => {
    const hasSec = levels.includes('secondary');
    const hasPrim = levels.includes('preschool') || levels.includes('primary');
    if (hasSec && hasPrim) return null;
    if (hasSec) return language === 'es' ? 'Secundaria' : 'Secondary';
    if (hasPrim) return language === 'es' ? 'Preescolar/Primaria' : 'Preschool/Primary';
    return null;
  };

  return (
    <div className="pt-20">
      {/* Prices & Uniforms */}
      <section id="prices" className="py-20 bg-gradient-to-br from-[#ADBBDA]/20 to-[#FFCC33]/10 dark:from-gray-800 dark:to-gray-700 fade-in transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#3D52A0] dark:text-[#7091E6] mb-4">{t.prices.title}</h2>
          <p className="text-center text-lg text-gray-600 dark:text-gray-400 mb-16">{t.prices.subtitle}</p>

          <div id="uniforms" className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Uniforms card */}
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-[#FFCC33]">
              <div className="flex items-center space-x-3 mb-6">
                <Shirt className="h-10 w-10 text-[#FFCC33]" />
                <h3 className="text-2xl font-bold text-[#3D52A0] dark:text-[#7091E6]">{t.prices.uniforms}</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-[#ADBBDA]/10 dark:bg-[#ADBBDA]/20 rounded-lg">
                  <span className="font-semibold text-gray-700 dark:text-gray-200">{t.prices.daily}</span>
                  <button onClick={() => setActiveModal('dailyUniform')} className="px-4 py-1.5 bg-[#3D52A0] text-white text-sm font-bold rounded-full hover:bg-[#3D52A0]/90 transition-colors">
                    {t.prices.inquire}
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 bg-[#FFCC33]/10 dark:bg-[#FFCC33]/20 rounded-lg">
                  <span className="font-semibold text-gray-700 dark:text-gray-200">{t.prices.pe}</span>
                  <button onClick={() => setActiveModal('peUniform')} className="px-4 py-1.5 bg-[#3D52A0] text-white text-sm font-bold rounded-full hover:bg-[#3D52A0]/90 transition-colors">
                    {t.prices.inquire}
                  </button>
                </div>
              </div>
              <div className="mt-6 p-4 bg-[#3D52A0]/10 dark:bg-[#3D52A0]/20 rounded-lg">
                <p className="text-sm font-semibold text-[#3D52A0] dark:text-[#7091E6] mb-2">{t.prices.uniformRules}</p>
                <p className="text-sm text-gray-700 dark:text-gray-200">{t.prices.uniformText}</p>
              </div>
            </div>

            {/* Other costs card */}
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-[#3D52A0]">
              <div className="flex items-center space-x-3 mb-6">
                <ShoppingBag className="h-10 w-10 text-[#3D52A0]" />
                <h3 className="text-2xl font-bold text-[#3D52A0] dark:text-[#7091E6]">{t.prices.otherCosts}</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-[#3D52A0]/10 dark:bg-[#3D52A0]/20 rounded-lg">
                  <span className="font-semibold text-gray-700 dark:text-gray-200">{t.prices.books}</span>
                  <button onClick={() => setActiveModal('books')} className="px-4 py-1.5 bg-[#3D52A0] text-white text-sm font-bold rounded-full hover:bg-[#3D52A0]/90 transition-colors">
                    {t.prices.inquire}
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 bg-[#FFCC33]/20 dark:bg-[#FFCC33]/20 rounded-lg">
                  <span className="font-semibold text-gray-700 dark:text-gray-200">{t.prices.supplies}</span>
                  <button onClick={() => setActiveModal('supplies')} className="px-4 py-1.5 bg-[#3D52A0] text-white text-sm font-bold rounded-full hover:bg-[#3D52A0]/90 transition-colors">
                    {t.prices.inquire}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Payments inline card */}
          <div id="payments" className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-[#ADBBDA]">
            <div className="flex items-center space-x-3 mb-6">
              <CreditCard className="h-10 w-10 text-[#3D52A0]" />
              <h3 className="text-2xl font-bold text-[#3D52A0] dark:text-[#7091E6]">{t.payments.title}</h3>
            </div>
            <p className="text-gray-700 dark:text-gray-200 mb-4">{t.payments.description}</p>
            <button onClick={() => setActiveModal('payments')} className="px-6 py-3 bg-gradient-to-r from-[#3D52A0] to-[#FFCC33] text-white font-semibold rounded-lg hover:shadow-xl transition-all">
              {t.payments.subtitle}
            </button>
          </div>
        </div>
      </section>

      {/* Cafeteria */}
      <section id="cafeteria" className="py-20 bg-white dark:bg-gray-900 fade-in transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#3D52A0] dark:text-[#7091E6] mb-4">{t.cafeteria.title}</h2>
          <p className="text-center text-lg text-gray-600 dark:text-gray-400 mb-16">{t.cafeteria.subtitle}</p>
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-br from-[#FFCC33]/20 to-[#ADBBDA]/20 dark:from-gray-700 dark:to-gray-800 p-12 rounded-2xl shadow-xl text-center">
              <Shirt className="h-20 w-20 mx-auto mb-6 text-[#3D52A0] dark:text-[#7091E6]" />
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
        <div className="bg-gradient-to-br from-[#3D52A0]/10 to-[#FFCC33]/10 dark:from-gray-700 dark:to-gray-700 p-6 rounded-xl mb-6">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg text-center">
            <CreditCard className="h-16 w-16 text-[#3D52A0] dark:text-[#7091E6] mx-auto mb-4" />
            <h4 className="text-2xl font-bold text-[#3D52A0] dark:text-[#7091E6] mb-2">BAC</h4>
            <p className="text-gray-600 dark:text-gray-400 mb-6">{language === 'es' ? 'Cuenta de Ahorro' : 'Savings Account'}</p>
            <div className="bg-[#3D52A0]/10 dark:bg-gray-700 p-6 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{language === 'es' ? 'Número de Cuenta' : 'Account Number'}</p>
              <p className="text-3xl font-bold text-[#3D52A0] dark:text-[#7091E6] tracking-wider">XXXX-XXXX-XXXX</p>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">{language === 'es' ? 'Titular: Little Kings Bilingual School' : 'Account Holder: Little Kings Bilingual School'}</p>
            </div>
          </div>
        </div>
        <button onClick={() => setActiveModal(null)} className="w-full px-6 py-3 bg-gradient-to-r from-[#3D52A0] to-[#FFCC33] text-white font-semibold rounded-lg hover:shadow-xl transition-all">
          {t.payments.close}
        </button>
      </Modal>

      {/* Daily Uniform Modal */}
      <Modal isOpen={activeModal === 'dailyUniform'} onClose={() => setActiveModal(null)} title={t.prices.daily} maxWidth="max-w-4xl">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Boys */}
          <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Users className="h-6 w-6 text-[#3D52A0] dark:text-[#7091E6]" />
              <h3 className="text-xl font-bold text-[#3D52A0] dark:text-[#7091E6]">{t.prices.boys}</h3>
            </div>
            <div className="space-y-3">
              {dailyUniformBoys.map((u, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800 dark:text-gray-200">{u.item[language]}</p>
                      {levelBadge(u.levels) && (
                        <span className="inline-block mt-1 px-2 py-0.5 text-xs font-bold bg-[#3D52A0] text-white rounded-full">{levelBadge(u.levels)}</span>
                      )}
                    </div>
                    <span className={`font-bold whitespace-nowrap ${u.sold ? 'text-[#3D52A0] dark:text-[#7091E6]' : 'text-gray-400'}`}>{u.price}</span>
                  </div>
                  <div className="flex items-center mt-2">
                    {u.sold ? (
                      <span className="flex items-center text-xs text-green-600 dark:text-green-400"><CheckCircle2 className="h-4 w-4 mr-1" />{t.prices.soldBySchool}</span>
                    ) : (
                      <span className="flex items-center text-xs text-amber-600 dark:text-amber-400"><XCircle className="h-4 w-4 mr-1" />{t.prices.providedByParents}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-900/30 rounded-lg">
              <p className="text-xs text-amber-700 dark:text-amber-300">{t.prices.dailySocksNote}</p>
            </div>
          </div>

          {/* Girls */}
          <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="h-6 w-6 text-[#3D52A0] dark:text-[#7091E6]" />
              <h3 className="text-xl font-bold text-[#3D52A0] dark:text-[#7091E6]">{t.prices.girls}</h3>
            </div>
            <div className="space-y-3">
              {dailyUniformGirls.map((u, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800 dark:text-gray-200">{u.item[language]}</p>
                      {levelBadge(u.levels) && (
                        <span className="inline-block mt-1 px-2 py-0.5 text-xs font-bold bg-[#FFCC33] text-[#3D52A0] rounded-full">{levelBadge(u.levels)}</span>
                      )}
                    </div>
                    <span className={`font-bold whitespace-nowrap ${u.sold ? 'text-[#3D52A0] dark:text-[#7091E6]' : 'text-gray-400'}`}>{u.price}</span>
                  </div>
                  <div className="flex items-center mt-2">
                    {u.sold ? (
                      <span className="flex items-center text-xs text-green-600 dark:text-green-400"><CheckCircle2 className="h-4 w-4 mr-1" />{t.prices.soldBySchool}</span>
                    ) : (
                      <span className="flex items-center text-xs text-amber-600 dark:text-amber-400"><XCircle className="h-4 w-4 mr-1" />{t.prices.providedByParents}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-900/30 rounded-lg">
              <p className="text-xs text-amber-700 dark:text-amber-300">{t.prices.yellowSocksNote}</p>
            </div>
          </div>
        </div>
        <button onClick={() => setActiveModal(null)} className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-[#3D52A0] to-[#FFCC33] text-white font-semibold rounded-lg hover:shadow-xl transition-all">
          {t.prices.close}
        </button>
      </Modal>

      {/* PE Uniform Modal */}
      <Modal isOpen={activeModal === 'peUniform'} onClose={() => setActiveModal(null)} title={t.prices.pe}>
        <div className="space-y-6">
          {peUniform.map((u, i) => (
            <div key={i} className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-[#3D52A0] dark:text-[#7091E6]">{u.item[language]}</h3>
                {u.sold ? (
                  <span className="flex items-center text-sm text-green-600 dark:text-green-400"><CheckCircle2 className="h-4 w-4 mr-1" />{t.prices.soldBySchool}</span>
                ) : (
                  <span className="flex items-center text-sm text-amber-600 dark:text-amber-400"><XCircle className="h-4 w-4 mr-1" />{t.prices.providedByParents}</span>
                )}
              </div>
              {u.sold && u.priceList.length > 0 && (
                <div className="grid grid-cols-5 gap-2">
                  {u.priceList.map((row) => (
                    <div key={row.size} className="bg-white dark:bg-gray-800 rounded-lg p-3 text-center">
                      <p className="font-bold text-[#3D52A0] dark:text-[#7091E6] text-sm">{row.size}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{row.price}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="p-4 bg-[#3D52A0]/10 dark:bg-[#3D52A0]/20 rounded-lg">
            <p className="text-sm font-semibold text-[#3D52A0] dark:text-[#7091E6]">{t.prices.peSold}</p>
            <p className="text-sm text-gray-700 dark:text-gray-200 mt-1">{t.prices.peSocksNote}</p>
          </div>
        </div>
        <button onClick={() => setActiveModal(null)} className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-[#3D52A0] to-[#FFCC33] text-white font-semibold rounded-lg hover:shadow-xl transition-all">
          {t.prices.close}
        </button>
      </Modal>

      {/* Books Modal */}
      <Modal isOpen={activeModal === 'books'} onClose={() => setActiveModal(null)} title={t.prices.booksTitle}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#3D52A0] dark:bg-[#1e293b] text-white">
                <th className="px-4 py-3 text-left font-bold">{t.prices.level}</th>
                <th className="px-4 py-3 text-center font-bold">{t.prices.englishClasses}</th>
                <th className="px-4 py-3 text-center font-bold">{t.prices.spanishClasses}</th>
              </tr>
            </thead>
            <tbody>
              {bookCosts.map((b, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-700'}>
                  <td className="px-4 py-4 font-semibold text-gray-800 dark:text-gray-200">{b.level[language]}</td>
                  <td className="px-4 py-4 text-center text-[#3D52A0] dark:text-[#7091E6] font-bold">{b.english}</td>
                  <td className="px-4 py-4 text-center text-[#3D52A0] dark:text-[#7091E6] font-bold">{b.spanish}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button onClick={() => setActiveModal(null)} className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-[#3D52A0] to-[#FFCC33] text-white font-semibold rounded-lg hover:shadow-xl transition-all">
          {t.prices.close}
        </button>
      </Modal>

      {/* Supplies Modal */}
      <Modal isOpen={activeModal === 'supplies'} onClose={() => { setActiveModal(null); setSelectedGrade(null); }} title={t.prices.suppliesTitle} maxWidth="max-w-4xl">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-6">
          {supplyGrades.map((g) => (
            <button
              key={g.id}
              onClick={() => setSelectedGrade(g.id)}
              className={`p-4 rounded-xl font-semibold transition-all ${
                selectedGrade === g.id
                  ? 'bg-[#3D52A0] text-white shadow-lg scale-105'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-[#3D52A0]/10 dark:hover:bg-gray-600'
              }`}
            >
              {g.label[language]}
            </button>
          ))}
        </div>
        {selectedGrade ? (
          <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-8 text-center animate-fade-in">
            <FileText className="h-24 w-24 text-[#3D52A0] dark:text-[#7091E6] mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[#3D52A0] dark:text-[#7091E6] mb-2">
              {supplyGrades.find((g) => g.id === selectedGrade)?.label[language]}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">{language === 'es' ? 'Lista de útiles escolares' : 'School supplies list'}</p>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 mb-4 border-2 border-dashed border-gray-300 dark:border-gray-600">
              <FileText className="h-12 w-12 text-gray-300 dark:text-gray-500 mx-auto mb-2" />
              <p className="text-sm text-gray-400 dark:text-gray-500">PDF Placeholder</p>
            </div>
            <button className="inline-flex items-center space-x-2 px-6 py-3 bg-[#3D52A0] text-white font-semibold rounded-lg hover:bg-[#3D52A0]/90 transition-colors">
              <Download className="h-5 w-5" />
              <span>{t.prices.downloadPdf}</span>
            </button>
          </div>
        ) : (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8">{t.prices.selectGrade}</p>
        )}
        <button onClick={() => { setActiveModal(null); setSelectedGrade(null); }} className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-[#3D52A0] to-[#FFCC33] text-white font-semibold rounded-lg hover:shadow-xl transition-all">
          {t.prices.close}
        </button>
      </Modal>
    </div>
  );
}
