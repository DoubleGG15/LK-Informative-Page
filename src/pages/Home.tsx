import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, BookOpen, Target, Heart, Award, Users, Newspaper } from 'lucide-react';
import heroBg from '../assets/images/students_homepage_background_Image.jpeg';
import { useApp } from '../context/AppContext';
import { translations, newsItems } from '../data';

export default function Home() {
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

  return (
    <>
      {/* Hero */}
      <section
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center pt-20"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-[#3D52A0]/75 dark:bg-gray-900/85 mix-blend-multiply"></div>
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto py-20">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[#3D52A0] to-[#FFCC33] rounded-2xl flex items-center justify-center transform hover:scale-110 transition-transform shadow-2xl">
            <BookOpen className="h-14 w-14 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 drop-shadow-lg">
            {t.hero.title}
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-white mb-4 font-semibold drop-shadow-lg">
            {t.hero.slogan}
          </p>
          <p className="text-lg md:text-xl text-white mb-8 max-w-3xl mx-auto drop-shadow">
            {t.hero.subtitle}
          </p>
          <Link
            to="/academics"
            className="inline-flex items-center space-x-2 px-8 py-3 bg-[#FFCC33] text-[#3D52A0] font-bold rounded-xl shadow-[0_5px_0_0_#b48c18] hover:shadow-[0_15px_30px_rgba(255,204,51,0.4)] hover:-translate-y-2 transition-all duration-300"
          >
            <span>{t.hero.cta}</span>
            <ChevronDown className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Mission & Vision */}
      <section id="mission" className="py-20 bg-white dark:bg-gray-900 fade-in transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#3D52A0] dark:text-[#7091E6] mb-16">
            {t.mission.title}
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#3D52A0] to-[#7091E6] p-8 md:p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow text-white">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold">{t.mission.missionTitle}</h3>
              </div>
              <p className="text-lg leading-relaxed text-white">{t.mission.missionText}</p>
            </div>
            <div className="bg-gradient-to-br from-[#ADBBDA] to-[#FFCC33] p-8 md:p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 bg-white/50 rounded-full">
                  <Heart className="h-8 w-8 text-[#3D52A0]" />
                </div>
                <h3 className="text-3xl font-bold text-[#3D52A0]">{t.mission.visionTitle}</h3>
              </div>
              <p className="text-lg text-gray-800 leading-relaxed">{t.mission.visionText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section id="history" className="py-20 bg-gradient-to-br from-[#ADBBDA]/30 to-[#FFCC33]/20 dark:from-gray-800 dark:to-gray-700 fade-in transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#3D52A0] dark:text-[#7091E6] mb-16">
            {t.history.title}
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <p className="text-lg text-gray-700 dark:text-gray-200 leading-relaxed mb-6">{t.history.text}</p>
              <p className="text-lg text-gray-700 dark:text-gray-200 leading-relaxed mb-8">{t.history.library}</p>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center border-t-4 border-[#3D52A0]">
                  <Award className="h-8 w-8 text-[#3D52A0] mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{t.history.year}</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center border-t-4 border-[#FFCC33]">
                  <Users className="h-8 w-8 text-[#FFCC33] mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{t.history.students}</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center border-t-4 border-[#ADBBDA]">
                  <Heart className="h-8 w-8 text-[#ADBBDA] mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">21 {language === 'es' ? 'años' : 'years'}</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-2xl">
                <div className="relative h-80 rounded-xl overflow-hidden mb-6 bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                  <img src="/founder-photo.jpg" alt={t.history.founder} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400 dark:text-gray-500 pointer-events-none">
                    <Users className="h-20 w-20 opacity-40" />
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-[#3D52A0] dark:text-[#7091E6] mb-2">{t.history.founder}</p>
                  <p className="text-gray-600 dark:text-gray-400">{language === 'es' ? 'Visión, dedicación y compromiso' : 'Vision, dedication and commitment'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News */}
      <section id="news" className="py-20 bg-white dark:bg-gray-900 fade-in transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#3D52A0] dark:text-[#7091E6] mb-4">{t.news.title}</h2>
          <p className="text-center text-lg text-gray-600 dark:text-gray-400 mb-16">{t.news.subtitle}</p>
          <div className="grid md:grid-cols-3 gap-8">
            {newsItems.map((item) => (
              <div key={item.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow overflow-hidden border-t-4 border-[#FFCC33]">
                <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-gray-700">
                  <img
                    src={item.image}
                    alt={language === 'es' ? item.title : item.titleEn}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <Newspaper className="h-5 w-5 text-[#3D52A0]" />
                    <span className="text-sm text-gray-500 dark:text-gray-400">{item.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#3D52A0] dark:text-[#7091E6] mb-3">{language === 'es' ? item.title : item.titleEn}</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{language === 'es' ? item.description : item.descriptionEn}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
