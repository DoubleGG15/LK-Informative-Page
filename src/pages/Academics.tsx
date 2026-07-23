import { useEffect } from 'react';
import { Bot, BookOpen, Library, Microscope, GraduationCap, Target, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../data';

export default function Academics() {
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
    <div className="pt-20">
      {/* Programs */}
      <section id="programs" className="py-20 bg-white dark:bg-gray-900 fade-in transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#3D52A0] dark:text-[#7091E6] mb-4">{t.programs.title}</h2>
          <p className="text-center text-lg text-[#FFCC33] font-semibold mb-16">{t.programs.subtitle}</p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { cycle: t.programs.cycle1, border: 'border-[#3D52A0]', bg: 'from-[#3D52A0]/10 to-[#3D52A0]/20 dark:from-[#3D52A0]/20 dark:to-[#3D52A0]/30', icon: <GraduationCap className="h-8 w-8 text-white" />, iconBg: 'bg-[#3D52A0]' },
              { cycle: t.programs.cycle2, border: 'border-[#ADBBDA]', bg: 'from-[#ADBBDA]/30 to-[#ADBBDA]/50 dark:from-[#ADBBDA]/20 dark:to-[#ADBBDA]/30', icon: <BookOpen className="h-8 w-8 text-white" />, iconBg: 'bg-[#ADBBDA]' },
              { cycle: t.programs.cycle3, border: 'border-[#FFCC33]', bg: 'from-[#FFCC33]/20 to-[#FFCC33]/30 dark:from-[#FFCC33]/10 dark:to-[#FFCC33]/20', icon: <Target className="h-8 w-8 text-[#3D52A0]" />, iconBg: 'bg-[#FFCC33]' },
            ].map((c, i) => (
              <div key={i} className={`bg-gradient-to-br ${c.bg} p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border-t-4 ${c.border}`}>
                <div className={`p-4 ${c.iconBg} rounded-full w-16 h-16 flex items-center justify-center mb-6`}>{c.icon}</div>
                <h3 className="text-2xl font-bold text-[#3D52A0] dark:text-[#7091E6] mb-4">{c.cycle.title}</h3>
                <p className="text-gray-700 dark:text-gray-200 leading-relaxed">{c.cycle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Robotics */}
      <section id="robotics" className="py-20 bg-[#3D52A0] dark:bg-[#1e293b] text-white fade-in transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block p-4 bg-white/10 backdrop-blur-sm rounded-2xl mb-6">
              <Bot className="h-16 w-16 text-[#FFCC33] mx-auto" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">{t.robotics.title}</h2>
            <p className="text-xl text-[#FFCC33]">{t.robotics.subtitle}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg leading-relaxed mb-8">{t.robotics.description}</p>
              <div className="space-y-4">
                {[t.robotics.feature1, t.robotics.feature2, t.robotics.feature3, t.robotics.feature4].map((f, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <div className="p-2 bg-[#FFCC33] rounded-lg mt-1">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <p className="text-lg">{f}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="relative h-48 rounded-xl overflow-hidden shadow-2xl bg-gray-200 dark:bg-gray-700">
                  <img
                    src={`/robotics-${n}.jpg`}
                    alt={`Robotics ${n}`}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center text-white/40 pointer-events-none">
                    <Bot className="h-12 w-12" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Library & Lab */}
      <section id="library" className="py-20 bg-gradient-to-br from-[#ADBBDA]/20 to-[#FFCC33]/10 dark:from-gray-800 dark:to-gray-700 fade-in transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#3D52A0] dark:text-[#7091E6] mb-16">{t.libraryLab.title}</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {[
              { title: t.libraryLab.libraryTitle, desc: t.libraryLab.libraryDescription, border: 'border-[#ADBBDA]', icon: <Library className="h-10 w-10 text-white" />, iconBg: 'bg-[#ADBBDA]', img: 'https://images.pexels.com/photos/2898170/pexels-photo-2898170.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Library' },
              { title: t.libraryLab.labTitle, desc: t.libraryLab.labDescription, border: 'border-[#3D52A0]', icon: <Microscope className="h-10 w-10 text-white" />, iconBg: 'bg-[#3D52A0]', img: 'https://images.pexels.com/photos/5905918/pexels-photo-5905918.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Computer Lab' },
            ].map((card, i) => (
              <div key={i} className={`bg-white dark:bg-gray-800 p-10 rounded-2xl shadow-xl border-t-4 ${card.border}`}>
                <div className="flex items-center space-x-3 mb-6">
                  <div className={`p-4 ${card.iconBg} rounded-full`}>{card.icon}</div>
                  <h3 className="text-3xl font-bold text-[#3D52A0] dark:text-[#7091E6]">{card.title}</h3>
                </div>
                <p className="text-lg text-gray-700 dark:text-gray-200 leading-relaxed mb-6">{card.desc}</p>
                <div className="relative h-64 rounded-xl overflow-hidden shadow-lg">
                  <img src={card.img} alt={card.alt} className="w-full h-full object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Santillana Platform */}
      <section id="santillana" className="py-20 bg-white dark:bg-gray-900 fade-in transition-colors">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#3D52A0] dark:text-[#7091E6] mb-4">{t.books.title}</h2>
          <p className="text-center text-lg text-gray-600 dark:text-gray-400 mb-16">{t.books.subtitle}</p>
          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            {/* Left: benefits */}
            <div className="bg-gradient-to-br from-[#ADBBDA]/20 to-[#FFCC33]/10 dark:from-gray-800 dark:to-gray-700 p-10 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-[#3D52A0] dark:text-[#7091E6] mb-6">{t.books.santillana}</h3>
              <p className="text-gray-700 dark:text-gray-200 leading-relaxed mb-6">{t.books.santillanaDesc}</p>
              <ul className="space-y-3">
                {[
                  language === 'es' ? 'Libros digitales interactivos' : 'Interactive digital books',
                  language === 'es' ? 'Subida de trabajos y tareas' : 'Assignment and homework submission',
                  language === 'es' ? 'Recursos multimedia por nivel' : 'Multimedia resources by level',
                  language === 'es' ? 'Acceso desde cualquier dispositivo' : 'Access from any device',
                ].map((b, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <div className="p-1.5 bg-[#FFCC33] rounded-lg mt-0.5">
                      <div className="w-2 h-2 bg-[#3D52A0] rounded-full"></div>
                    </div>
                    <span className="text-gray-700 dark:text-gray-200">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Right: access button */}
            <div className="bg-gradient-to-br from-[#3D52A0] to-[#7091E6] p-10 rounded-2xl shadow-lg text-white flex flex-col items-center justify-center text-center">
              <BookOpen className="h-20 w-20 text-[#FFCC33] mb-6" />
              <h3 className="text-2xl font-bold mb-4">{t.books.santillana}</h3>
              <p className="text-white/80 mb-8">{language === 'es' ? 'Ingresa a la plataforma con tus credenciales' : 'Log in to the platform with your credentials'}</p>
              <a
                href="https://www.santillana.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-8 py-4 bg-[#FFCC33] text-[#3D52A0] font-bold rounded-full hover:shadow-xl transform hover:scale-105 transition-all"
              >
                <span>{t.books.accessPlatform}</span>
                <ExternalLink className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
