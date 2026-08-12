import spellingBeeWinners from './assets/images/spellingBee_winners.jpg';
import visitaRecyproco from './assets/images/visitaDe_recyproco.jpg';
import scienceFairWinners from './assets/images/scienceFair_winners.jpg';

export type Language = 'es' | 'en';

export const translations = {
  es: {
    nav: {
      home: 'Inicio',
      about: 'Sobre Nosotros',
      mission: 'Misión y Visión',
      history: 'Historia',
      programs: 'Programas Académicos',
      robotics: 'Robótica',
      activities: 'Actividades',
      library: 'Librería y Laboratorio',
      books: 'Libros y Planes',
      staff: 'Staff',
      news: 'Novedades',
      payments: 'Pagos',
      prices: 'Uniformes y Pagos',
      cafeteria: 'Cafetería',
      contact: 'Contacto',
    },
    hero: {
      title: 'Little Kings Bilingual School',
      slogan: 'Educando con valores, tecnología y propósito desde 2003',
      subtitle: 'Formando líderes del mañana con excelencia académica y principios sólidos',
      cta: 'Conócenos',
    },
    mission: {
      title: 'Misión y Visión',
      missionTitle: 'Nuestra Misión',
      missionText:
        'Somos una institución que forma alumnos conscientes de sus responsabilidades, capaces de resolver sus problemas y desenvolverse en la sociedad. Orientamos y dirigimos la labor educativa mejorando eficazmente el proceso enseñanza-aprendizaje.',
      visionTitle: 'Nuestra Visión',
      visionText:
        'Ser una institución conocida por presentar a la sociedad individuos con valores que sirvan a la patria con dignidad y eficiencia para enaltecer el nombre del país, su familia y el centro educativo donde está formándose.',
    },
    history: {
      title: 'Nuestra Historia',
      text: 'La escuela fue establecida en el año 2003 por nuestra fundadora Lic. Maricela Victoria Hernández. Inició con 9 estudiantes de preescolar y actualmente contamos con más de 120 estudiantes.',
      library:
        'Contamos con una librería amplia con espacio para que los estudiantes lean si lo desean, y un laboratorio de cómputo donde se imparten las clases de robótica.',
      founder: 'Fundadora: Lic. Maricela Victoria Hernández',
      year: 'Fundada en 2003',
      students: 'Más de 120 estudiantes',
    },
    programs: {
      title: 'Programas Académicos',
      subtitle: 'Calendario escolar: Febrero a Noviembre',
      cycle1: {
        title: 'Primer Ciclo',
        description:
          'Preescolar y primeros grados. Enfoque en el desarrollo de habilidades básicas, introducción al bilingüismo y formación de valores fundamentales.',
      },
      cycle2: {
        title: 'Segundo Ciclo',
        description:
          'Desarrollo académico intermedio con énfasis en bilingüismo. Fortalecimiento de competencias en ambos idiomas y desarrollo del pensamiento crítico.',
      },
      cycle3: {
        title: 'Tercer Ciclo',
        description:
          'Preparación integral para educación secundaria, con proyectos y robótica. Enfoque en liderazgo, innovación y excelencia académica.',
      },
    },
    robotics: {
      title: 'Robótica',
      subtitle: 'Tecnología e Innovación',
      description:
        'En nuestras clases de Robótica, los estudiantes trabajan con programación visual basada en bloques y robots físicos. Fomentamos el trabajo en equipo, la resolución de problemas y la creatividad.',
      feature1: 'Programación visual basada en bloques',
      feature2: 'Robots físicos y práctica hands-on',
      feature3: 'Trabajo en equipo y creatividad',
      feature4: 'Resolución de problemas reales',
    },
    activities: {
      title: 'Actividades Extracurriculares',
      subtitle: 'Desarrollo integral más allá del aula',
      karate: {
        title: 'Karate',
        description:
          'Los padres pueden inscribir a sus hijos en clases de karate, promoviendo disciplina, respeto y desarrollo físico.',
      },
      music: {
        title: 'Música',
        description:
          'Si se forman grupos numerosos, se abrirán clases de instrumentos musicales como violín, piano, batería, canto y guitarra.',
      },
      instruments: 'Violín • Piano • Batería • Canto • Guitarra',
    },
    libraryLab: {
      title: 'Librería y Laboratorio',
      libraryTitle: 'Librería',
      libraryDescription:
        'La escuela cuenta con una librería amplia y acogedora donde los estudiantes pueden leer libremente, fomentando el amor por la lectura y el aprendizaje autónomo.',
      labTitle: 'Laboratorio de Cómputo',
      labDescription:
        'Contamos con un laboratorio de cómputo moderno equipado para las clases de robótica y tecnología, donde los estudiantes desarrollan habilidades digitales.',
    },
    books: {
      title: 'Libros y Planes Académicos',
      subtitle: 'Material educativo y recursos digitales',
      description:
        'Utilizamos los mejores recursos educativos para garantizar un aprendizaje de calidad en todos los niveles.',
      santillana: 'Plataforma Santillana',
      santillanaDesc:
        'Accede a los libros digitales y sube tus trabajos a través de nuestra plataforma educativa Santillana.',
      accessPlatform: 'Acceder a Plataforma',
    },
    staff: {
      title: 'Conoce al Equipo',
      subtitle: 'Profesionales apasionados por educar con valores y excelencia',
      description:
        'Nuestro equipo docente está comprometido con la formación integral de nuestros estudiantes, combinando experiencia, dedicación y amor por la enseñanza.',
    },
    news: {
      title: 'Novedades y Actividades',
      subtitle: 'Mantente informado sobre nuestros eventos y logros',
      viewMore: 'Ver más detalles',
    },
    payments: {
      title: 'Información de Pagos',
      subtitle: 'Nuevo Link de Pago Institucional',
      description:
        'Realiza tus pagos escolares y mensualidades de forma rápida y segura a través de nuestro nuevo enlace de pago institucional.',
      instruction: 'Por favor enviar comprobante al correo institucional o por WhatsApp.',
      buttonText: 'Ir al Link de Pago',
      close: 'Cerrar',
    },
    uniforms: {
      title: 'Uniformes Escolares',
      subtitle: 'Galería visual de los uniformes de la institución',
      daily: 'Uniforme Diario',
      pe: 'Uniforme de Educación Física',
      primary: 'Primaria',
      secondary: 'Secundaria',
      dailyPrimary: 'Uniforme Diario (Primaria)',
      dailySecondary: 'Uniforme Diario (Secundaria)',
      pePrimary: 'Uniforme de P.E. (Primaria)',
      peSecondary: 'Uniforme de P.E. (Secundaria)',
      description: 'Descripción',
      dailyPrimaryDesc: 'Camisa institucional, pantalón azul y calcetas amarillas.',
      dailySecondaryDesc: 'Camisa institucional, pantalón azul y calcetas blancas.',
      pePrimaryDesc: 'Buzo deportivo y camiseta institucional con escudo.',
      peSecondaryDesc: 'Buzo deportivo y camiseta institucional con escudo.',
      inquire: 'Consultar',
      close: 'Cerrar',
    },
    cafeteria: {
      title: 'Menú de Cafetería',
      subtitle: 'Alimentación saludable y balanceada',
      description:
        'Ofrecemos opciones nutritivas y deliciosas para nuestros estudiantes durante el horario escolar.',
      coming: 'Menú disponible próximamente',
    },
    contact: {
      title: 'Contáctanos',
      subtitle: 'Estamos aquí para ayudarte',
      address: 'San Pedro Sula, 21101 Puerto Cortés, Honduras',
      phone: '(+504) 9533-0131',
      email: 'lkbs.sji@gmail.com',
      hours: 'Horario de Atención',
      hoursText: 'Lunes a Viernes de 7:00 a.m. a 2:00 p.m.',
      whatsapp: 'Enviar mensaje por WhatsApp',
      addressLabel: 'Dirección',
      phoneLabel: 'Teléfono',
    },
    footer: {
      copyright: '© 2025 Little Kings Bilingual School. Todos los derechos reservados.',
      tagline: 'Formando líderes con valores desde 2003',
      followUs: 'Síguenos',
    },
    dark: {
      toggle: 'Cambiar modo oscuro',
      light: 'Modo claro',
      dark: 'Modo oscuro',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      mission: 'Mission & Vision',
      history: 'History',
      programs: 'Academic Programs',
      robotics: 'Robotics',
      activities: 'Activities',
      library: 'Library & Lab',
      books: 'Books & Plans',
      staff: 'Staff',
      news: 'News',
      payments: 'Payments',
      prices: 'Uniforms & Payments',
      cafeteria: 'Cafeteria',
      contact: 'Contact',
    },
    hero: {
      title: 'Little Kings Bilingual School',
      slogan: 'Educating with values, technology and purpose since 2003',
      subtitle: "Forming tomorrow's leaders with academic excellence and solid principles",
      cta: 'Learn More',
    },
    mission: {
      title: 'Mission & Vision',
      missionTitle: 'Our Mission',
      missionText:
        'We are an institution that forms students aware of their responsibilities, capable of solving their problems and functioning in society. We guide and direct educational work by effectively improving the teaching-learning process.',
      visionTitle: 'Our Vision',
      visionText:
        'To be an institution known for presenting to society individuals with values who serve the country with dignity and efficiency to enhance the name of the country, their family and the educational center where they are being formed.',
    },
    history: {
      title: 'Our History',
      text: 'The school was founded in 2003 by our founder Lic. Maricela Victoria Hernández. It started with 9 preschool students and currently we have more than 120 students.',
      library:
        'We have a large library with space for students to read if they wish, and a computer lab where robotics classes are taught.',
      founder: 'Founder: Lic. Maricela Victoria Hernández',
      year: 'Founded in 2003',
      students: 'More than 120 students',
    },
    programs: {
      title: 'Academic Programs',
      subtitle: 'School calendar: February to November',
      cycle1: {
        title: 'First Cycle',
        description:
          'Preschool and first grades. Focus on developing basic skills, introduction to bilingualism and formation of fundamental values.',
      },
      cycle2: {
        title: 'Second Cycle',
        description:
          'Intermediate academic development with emphasis on bilingualism. Strengthening competencies in both languages and development of critical thinking.',
      },
      cycle3: {
        title: 'Third Cycle',
        description:
          'Comprehensive preparation for secondary education, with projects and robotics. Focus on leadership, innovation and academic excellence.',
      },
    },
    robotics: {
      title: 'Robotics',
      subtitle: 'Technology & Innovation',
      description:
        'In our Robotics classes, students work with block-based visual programming and physical robots. We foster teamwork, problem solving and creativity.',
      feature1: 'Block-based visual programming',
      feature2: 'Physical robots and hands-on practice',
      feature3: 'Teamwork and creativity',
      feature4: 'Real-world problem solving',
    },
    activities: {
      title: 'Extracurricular Activities',
      subtitle: 'Comprehensive development beyond the classroom',
      karate: {
        title: 'Karate',
        description:
          'Parents can enroll their children in karate classes, promoting discipline, respect and physical development.',
      },
      music: {
        title: 'Music',
        description:
          'If large groups are formed, classes will be opened for musical instruments such as violin, piano, drums, singing and guitar.',
      },
      instruments: 'Violin • Piano • Drums • Singing • Guitar',
    },
    libraryLab: {
      title: 'Library & Laboratory',
      libraryTitle: 'Library',
      libraryDescription:
        'The school has a large and welcoming library where students can read freely, fostering a love of reading and autonomous learning.',
      labTitle: 'Computer Lab',
      labDescription:
        'We have a modern computer lab equipped for robotics and technology classes, where students develop digital skills.',
    },
    books: {
      title: 'Books and Academic Plans',
      subtitle: 'Educational materials and digital resources',
      description:
        'We use the best educational resources to ensure quality learning at all levels.',
      santillana: 'Santillana Platform',
      santillanaDesc:
        'Access digital books and upload your assignments through our Santillana educational platform.',
      accessPlatform: 'Access Platform',
    },
    staff: {
      title: 'Meet the Team',
      subtitle: 'Professionals passionate about educating with values and excellence',
      description:
        'Our teaching team is committed to the comprehensive education of our students, combining experience, dedication and love for teaching.',
    },
    news: {
      title: 'News and Activities',
      subtitle: 'Stay informed about our events and achievements',
      viewMore: 'View more details',
    },
    payments: {
      title: 'Payment Information',
      subtitle: 'New Institutional Payment Link',
      description:
        'Make your school payments and monthly tuition quickly and securely through our new institutional payment link.',
      instruction: 'Please send proof of payment to the institutional email or via WhatsApp.',
      buttonText: 'Go to Payment Link',
      close: 'Close',
    },
    uniforms: {
      title: 'School Uniforms',
      subtitle: 'Visual gallery of the institution uniforms',
      daily: 'Daily Uniform',
      pe: 'Physical Education Uniform',
      primary: 'Primary',
      secondary: 'Secondary',
      dailyPrimary: 'Daily Uniform (Primary)',
      dailySecondary: 'Daily Uniform (Secondary)',
      pePrimary: 'P.E. Uniform (Primary)',
      peSecondary: 'P.E. Uniform (Secondary)',
      description: 'Description',
      dailyPrimaryDesc: 'Institutional shirt, blue pants and yellow socks.',
      dailySecondaryDesc: 'Institutional shirt, blue pants and white socks.',
      pePrimaryDesc: 'P.E. sweatsuit and institutional shirt with crest.',
      peSecondaryDesc: 'P.E. sweatsuit and institutional shirt with crest.',
      inquire: 'Inquire',
      close: 'Close',
    },
    cafeteria: {
      title: 'Cafeteria Menu',
      subtitle: 'Healthy and balanced nutrition',
      description:
        'We offer nutritious and delicious options for our students during school hours.',
      coming: 'Menu available soon',
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'We are here to help you',
      address: 'San Pedro Sula, 21101 Puerto Cortés, Honduras',
      phone: '(+504) 9533-0131',
      email: 'lkbs.sji@gmail.com',
      hours: 'Office Hours',
      hoursText: 'Monday to Friday from 7:00 a.m. to 2:00 p.m.',
      whatsapp: 'Send WhatsApp message',
      addressLabel: 'Address',
      phoneLabel: 'Phone',
    },
    footer: {
      copyright: '© 2025 Little Kings Bilingual School. All rights reserved.',
      tagline: 'Forming leaders with values since 2003',
      followUs: 'Follow Us',
    },
    dark: {
      toggle: 'Toggle dark mode',
      light: 'Light mode',
      dark: 'Dark mode',
    },
  },
} as const;

export const newsItems = [
  {
    id: 1,
    title: '¡Ganadores del Spelling Bee 2026!',
    titleEn: 'Spelling Bee Winners 2026!',
    description:
      'Felicitamos a nuestros talentosos estudiantes por su destacada participación en la competencia de deletreo en inglés. En Little Kings Bilingual School potenciamos el dominio del idioma inglés desde temprana edad con excelencia académica.',
    descriptionEn:
      'We congratulate our talented students for their outstanding performance in the English spelling competition. At Little Kings Bilingual School, we foster English language mastery from an early age with academic excellence.',
    date: '2026-08-07',
    image: spellingBeeWinners,
  },
  {
    id: 2,
    title: 'Visita Educativa de RECYPROCO',
    titleEn: 'Educational Visit from RECYPROCO',
    description:
      '¡Nuestro planeta nos necesita! Recibimos a la empresa RECYPROCO para educar y acompañar a los líderes ambientales del futuro, reafirmando nuestro compromiso con la formación en valores y el cuidado del medio ambiente.',
    descriptionEn:
      'Our planet needs us! We hosted RECYPROCO to educate and support the environmental leaders of the future, reaffirming our commitment to value-based education and caring for the environment.',
    date: '2026-08-06',
    image: visitaRecyproco,
  },
  {
    id: 3,
    title: 'Feria de Ciencias e Innovación',
    titleEn: 'Science and Innovation Fair',
    description:
      'Orgullosos de nuestros jóvenes científicos. Los estudiantes demostraron su creatividad, pensamiento crítico y pasión por la investigación a través de innovadores proyectos de ciencia y tecnología.',
    descriptionEn:
      'Proud of our young scientists. Students demonstrated their creativity, critical thinking, and passion for research through innovative science and technology projects.',
    date: '2026-06-05',
    image: scienceFairWinners,
  },
];

// Uniform gallery — visual cards with placeholder image paths
export const uniformCards = [
  {
    id: 'daily-primary',
    titleKey: 'dailyPrimary',
    descKey: 'dailyPrimaryDesc',
    image: '/assets/uniforme-diario-primaria.jpg',
    badgeEs: 'Primaria',
    badgeEn: 'Primary',
  },
  {
    id: 'daily-secondary',
    titleKey: 'dailySecondary',
    descKey: 'dailySecondaryDesc',
    image: '/assets/uniforme-diario-secundaria.jpg',
    badgeEs: 'Secundaria',
    badgeEn: 'Secondary',
  },
  {
    id: 'pe-primary',
    titleKey: 'pePrimary',
    descKey: 'pePrimaryDesc',
    image: '/assets/uniforme-pe-primaria.jpg',
    badgeEs: 'Primaria',
    badgeEn: 'Primary',
  },
  {
    id: 'pe-secondary',
    titleKey: 'peSecondary',
    descKey: 'peSecondaryDesc',
    image: '/assets/uniforme-pe-secundaria.jpg',
    badgeEs: 'Secundaria',
    badgeEn: 'Secondary',
  },
];
