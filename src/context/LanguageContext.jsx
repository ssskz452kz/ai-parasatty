import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    nav: {
      brand: "AI Парасатты",
      tagline: "NEXT-GEN ACADEMIC COGNITION",
      features: "Features",
      problem: "Challenges",
      demo: "AI Sandbox",
      technology: "Architecture",
      roadmap: "Roadmap",
      start: "Launch Platform"
    },
    hero: {
      platform: "AI LEARNING PLATFORM",
      title: "AI Парасатты",
      subtitle: "Next Generation AI Learning Platform",
      description: "Empowering global minds with multilingual artificial intelligence. Break educational boundaries through cognitive abstraction, neural summaries, and personalized academic intelligence.",
      btnSummary: "Try AI Summary",
      btnFeatures: "Explore AI Features",
      activeUsers: "50+ Pioneer Researchers",
      langTag: "EN CORE v4.1"
    },
    problem: {
      tag: "ACADEMIC BOUNDARIES",
      heading: "The Evolution of Academic Barriers",
      subheading: "Traditional education is built for a slower age. In the era of information explosion, students face severe cognitive bottlenecks.",
      cards: [
        {
          id: "overload",
          title: "Information Overload",
          desc: "Thousands of research papers are published daily. Scholars spend 70% of their time filtering rather than digesting key breakthroughs."
        },
        {
          id: "inefficient",
          title: "Inefficient Studying",
          desc: "Traditional rote learning and reading extensive textbooks block creative problem-solving and lower knowledge retention."
        },
        {
          id: "personalized",
          title: "Personalization Void",
          desc: "Fixed curriculums fail to adapt to individual student speed, cognitive styles, and localized learning patterns."
        },
        {
          id: "academic",
          title: "Academic Text Barriers",
          desc: "Dense, complex jargon in academic papers makes critical cross-disciplinary research inaccessible to early students."
        },
        {
          id: "language",
          title: "Language Segregation",
          desc: "Scientific research is heavily English-skewed. Local scholars in Kazakhstan and Central Asia miss critical knowledge access due to language limits."
        }
      ]
    },
    features: {
      tag: "COGNITIVE MODULES",
      heading: "Core AI Architectural Capabilities",
      subheading: "Designed as an elite modular ecosystem, our system processes, customizes, and translates academic intelligence seamlessly.",
      cards: [
        {
          id: "summary",
          icon: "brain",
          title: "AI Summary Engine",
          description: "Transforms dense, multi-page scientific papers into brief, hyper-focused structured digests instantly.",
          subFeatures: [
            "Recursive semantic compression",
            "Automatic key formula & metric identification",
            "Context-aware citation tracking",
            "Speed-reading structured layouts"
          ]
        },
        {
          id: "learning",
          icon: "zap",
          title: "Smart Learning Matrix",
          description: "An adaptive cognitive agent that scaffolds exam preparations and creates smart, personalized study tracks.",
          subFeatures: [
            "Tailored spaced-repetition schedules",
            "Holographic interactive query prompts",
            "Cross-disciplinary knowledge graphs",
            "Adaptive examination simulations"
          ]
        },
        {
          id: "multilingual",
          icon: "globe",
          title: "Multilingual Synthesizer",
          description: "Full Native high-performance NLP support across English, Russian, and Kazakh for high-fidelity regional translations.",
          subFeatures: [
            "Kazakh academic syntax optimization",
            "Cross-lingual conceptual mapping",
            "Cultural context preservations",
            "Real-time localized speech synthesis"
          ]
        },
        {
          id: "analytics",
          icon: "barChart",
          title: "AI Insights Dashboard",
          description: "Sophisticated data analytics visualizer measuring knowledge retention rates, study focus, and performance curves.",
          subFeatures: [
            "Cognitive load index monitoring",
            "Progress vector analysis",
            "Estimated retention tracking metrics",
            "Auto-generated intelligence reviews"
          ]
        }
      ]
    },
    demo: {
      tag: "INTERACTIVE COGNITIVE CORE",
      heading: "Live Neural Playground",
      subheading: "Input highly dense academic texts or choose a multilingual preset below to experience real-time neural summarization.",
      inputLabel: "Academic Input Workspace",
      btnGenerate: "Generate AI Summary",
      presetsLabel: "Select Academic Presets:",
      presets: [
        { name: "English: Quantum Computing Education", lang: "en" },
        { name: "Russian: Neural Network Architectures", lang: "ru" },
        { name: "Kazakh: Digitalizing Central Asian Culture", lang: "kk" }
      ],
      outputTitle: "Neural Abstraction Response",
      emptyState: "Awaiting academic document submission...",
      statusDetecting: "DETECTING COGNITIVE LANGUAGE MATRIX...",
      statusParsing: "RUNNING DEEP SEMANTIC VECTOR COMPRESSION...",
      statusGenerating: "STREAMING HIGH-FIDELITY SYNTHESIZED INSIGHTS...",
      results: {
        summary: "Neural Abstract",
        keyPoints: "Critical Semantic Nodes",
        important: "Core Metacognitive Data",
        insights: "AI Predictive Analytics"
      }
    },
    tech: {
      tag: "SYSTEM ARCHITECTURE",
      heading: "Futuristic Deep Learning Lab",
      subheading: "AI Парасатты operates on a custom mixture of state-of-the-art Large Language Models, optimized specifically for regional languages and academic content parsing.",
      nodes: [
        { title: "Academic LLM Clusters", desc: "Specialized model fine-tuned on millions of scientific publications." },
        { title: "Smart NLP Context Routing", desc: "Dynamically aligns complex terminology across English, Russian, and Kazakh." },
        { title: "Deep Compression Engine", desc: "Reduces information density by up to 90% while retaining absolute factual fidelity." },
        { title: "Cultural & Idiomatic Aligner", desc: "Ensures Kazakh-specific values and regional academic standards are deeply preserved." }
      ]
    },
    stats: {
      tag: "IMPACT METRICS",
      heading: "Measured Educational Acceleration",
      cards: [
        { value: "85%", label: "Learning Efficiency Increase", desc: "Students process complex chapters 3.5x faster." },
        { value: "90%", label: "Study Time Optimization", desc: "Cuts down unnecessary filtering and pre-reading waste." },
        { value: "4.85/5", label: "User Satisfaction Score", desc: "Ranked as exceptionally intuitive by research scholars." },
        { value: "5,000+", label: "Academic Test Submissions", desc: "Validated across multiple university cohorts." }
      ]
    },
    roadmap: {
      tag: "EVOLUTION PATHWAY",
      heading: "Strategic Cognitive Roadmap",
      timeline: [
        { year: "2026", title: "Web AI Abstraction Platform", desc: "Launch core multi-lingual academic summarization engine and analytics console." },
        { year: "2027", title: "AI Personalized Cognitive Tutor", desc: "Deploy interactive conversational tutoring agents capable of localized vocal feedback." },
        { year: "2028", title: "Autonomous Knowledge Synthesis", desc: "Integrate GPT-5 and next-gen multimodal reasoning grids for full cross-lingual literature review." },
        { year: "2029", title: "Smart Central Asian Eco-grid", desc: "Establish digital cognitive hubs connected directly across Central Asian higher education networks." },
        { year: "2030", title: "Sovereign AI Academic Sovereign", desc: "Fully sovereign NLP structures positioning Central Asia at the absolute forefront of AI education." }
      ]
    },
    impact: {
      heading: "The Future of Education Begins Here",
      subheading: "Unlock your cognitive limit. Harness the power of next-generation multilingual AI to speed up study, break barriers, and reshape human intelligence.",
      btnStart: "Start Learning",
      btnJoin: "Join the Future"
    },
    footer: {
      rights: "AI Парасатты © 2026. Empowering Sovereign Intelligence.",
      links: ["Privacy Matrix", "API Access", "Academic Coalition", "Security Protocol"]
    }
  },
  ru: {
    nav: {
      brand: "AI Парасатты",
      tagline: "НОВОЕ ПОКОЛЕНИЕ ПОЗНАНИЯ",
      features: "Возможности",
      problem: "Вызовы",
      demo: "AI Песочница",
      technology: "Архитектура",
      roadmap: "Дорожная карта",
      start: "Запустить платформу"
    },
    hero: {
      platform: "ОБРАЗОВАТЕЛЬНАЯ AI ПЛАТФОРМА",
      title: "AI Парасатты",
      subtitle: "Интеллектуальный помощник для обучения",
      description: "Расширение возможностей глобального мышления с помощью мультиязычного искусственного интеллекта. Преодолейте образовательные барьеры с помощью когнитивной абстракции, нейронных резюме и персонализированного академического интеллекта.",
      btnSummary: "Попробовать AI Саммари",
      btnFeatures: "Изучить возможности",
      activeUsers: "50+ Первых Исследователей",
      langTag: "RU ЯДРО v4.1"
    },
    problem: {
      tag: "АКАДЕМИЧЕСКИЕ БАРЬЕРЫ",
      heading: "Эволюция образовательных преград",
      subheading: "Традиционное образование было создано для более медленной эпохи. В век информационного взрыва студенты сталкиваются с серьезной когнитивной перегрузкой.",
      cards: [
        {
          id: "overload",
          title: "Информационный взрыв",
          desc: "Ежедневно публикуются тысячи научных статей. Ученые тратят 70% своего времени на фильтрацию, а не на осмысление ключевых прорывов."
        },
        {
          id: "inefficient",
          title: "Неэффективное обучение",
          desc: "Традиционная зубрежка и чтение огромных учебников блокируют творческое решение задач и снижают уровень усвоения знаний."
        },
        {
          id: "personalized",
          title: "Отсутствие персонализации",
          desc: "Стандартизированные учебные программы не способны адаптироваться к индивидуальной скорости учащихся и их когнитивным особенностям."
        },
        {
          id: "academic",
          title: "Сложные научные тексты",
          desc: "Плотный, академический язык научных публикаций делает важные междисциплинарные исследования практически недоступными для начинающих студентов."
        },
        {
          id: "language",
          title: "Языковая сегрегация",
          desc: "Научные исследования сильно смещены в сторону английского языка. Местные ученые в Казахстане упускают критически важные знания из-за языковых барьеров."
        }
      ]
    },
    features: {
      tag: "КОГНИТИВНЫЕ МОДУЛИ",
      heading: "Ключевые возможности AI Парасатты",
      subheading: "Разработанная как передовая модульная экосистема, наша система легко обрабатывает, адаптирует и переводит академические знания.",
      cards: [
        {
          id: "summary",
          icon: "brain",
          title: "AI Саммаризатор",
          description: "Мгновенно преобразует сложные многостраничные научные работы в краткие, сфокусированные и структурированные выжимки.",
          subFeatures: [
            "Рекурсивное семантическое сжатие",
            "Выявление ключевых формул и метрик",
            "Контекстное отслеживание цитат",
            "Удобная структура для быстрого чтения"
          ]
        },
        {
          id: "learning",
          icon: "zap",
          title: "Интеллектуальное обучение",
          description: "Адаптивный когнитивный агент, который оптимизирует подготовку к экзаменам и строит персональные траектории обучения.",
          subFeatures: [
            "Графики интервального повторения",
            "Голографические интерактивные подсказки",
            "Междисциплинарные карты знаний",
            "Адаптивные симуляции экзаменов"
          ]
        },
        {
          id: "multilingual",
          icon: "globe",
          title: "Мультиязычный Синтезатор",
          description: "Полная нативная поддержка высокопроизводительного NLP на английском, русском и казахском языках с сохранением контекста.",
          subFeatures: [
            "Оптимизация под казахский научный синтаксис",
            "Концептуальное кросс-языковое картирование",
            "Сохранение культурных особенностей",
            "Локализованный синтез речи в реальном времени"
          ]
        },
        {
          id: "analytics",
          icon: "barChart",
          title: "Панель AI Аналитики",
          description: "Сложный визуализатор данных, измеряющий уровень усвоения материала, концентрацию и кривые эффективности.",
          subFeatures: [
            "Мониторинг индекса когнитивной нагрузки",
            "Анализ векторов прогресса обучения",
            "Прогноз удержания информации в памяти",
            "Автогенерация обзоров успеваемости"
          ]
        }
      ]
    },
    demo: {
      tag: "ИНТЕРАКТИВНОЕ КОГНИТИВНОЕ ЯДРО",
      heading: "Интерактивная AI Песочница",
      subheading: "Введите сложный академический текст или выберите один из мультиязычных пресетов ниже, чтобы запустить саммаризацию.",
      inputLabel: "Академическое рабочее пространство",
      btnGenerate: "Создать AI Саммари",
      presetsLabel: "Выберите академический пресет:",
      presets: [
        { name: "Английский: Квантовое образование", lang: "en" },
        { name: "Русский: Архитектуры нейронных сетей", lang: "ru" },
        { name: "Казахский: Цифровизация культуры Центральной Азии", lang: "kk" }
      ],
      outputTitle: "Ответ нейросетевого ядра",
      emptyState: "Ожидание отправки академического документа...",
      statusDetecting: "ОБНАРУЖЕНИЕ ЯЗЫКОВОЙ МАТРИЦЫ...",
      statusParsing: "ЗАПУСК ГЛУБОКОГО СЕМАНТИЧЕСКОГО СЖАТИЯ...",
      statusGenerating: "ПОТОКОВЫЙ ВЫВОД ВЫСОКОТОЧНОЙ АНАЛИТИКИ...",
      results: {
        summary: "Нейросетевой абстракт",
        keyPoints: "Критически важные семантические узлы",
        important: "Ключевая метакогнитивная информация",
        insights: "AI-Прогнозирование и инсайты"
      }
    },
    tech: {
      tag: "АРХИТЕКТУРА СИСТЕМЫ",
      heading: "Технологии глубокого обучения",
      subheading: "AI Парасатты работает на специализированной смеси больших языковых моделей нового поколения, оптимизированных для академических текстов и региональных языков.",
      nodes: [
        { title: "Академические LLM Кластеры", desc: "Специализированная модель, обученная на миллионах научных публикаций." },
        { title: "Умная NLP Маршрутизация", desc: "Динамически сопоставляет сложную терминологию на английском, русском и казахском." },
        { title: "Глубокое сжатие информации", desc: "Сокращает объем текста до 90% с абсолютным сохранением фактологической точности." },
        { title: "Культурный идиоматический блок", desc: "Гарантирует точное сохранение локальных академических стандартов и культурного контекста." }
      ]
    },
    stats: {
      tag: "МЕТРИКИ ВЛИЯНИЯ",
      heading: "Доказанное ускорение обучения",
      cards: [
        { value: "85%", label: "Рост эффективности обучения", desc: "Студенты осваивают сложные темы в 3.5 раза быстрее." },
        { value: "90%", label: "Оптимизация учебного времени", desc: "Устраняет затраты времени на бесполезный поиск и пре-ридинг." },
        { value: "4.85/5", label: "Удовлетворенность пользователей", desc: "Оценено научными исследователями как исключительно удобное решение." },
        { value: "5,000+", label: "Академических тестов выполнено", desc: "Проверено на группах студентов ведущих вузов региона." }
      ]
    },
    roadmap: {
      tag: "ПУТЬ РАЗВИТИЯ",
      heading: "Стратегический план развития",
      timeline: [
        { year: "2026", title: "Веб-платформа AI Абстракции", desc: "Запуск базового многоязычного саммаризатора и аналитического дашборда." },
        { year: "2027", title: "AI Персональный когнитивный тьютор", desc: "Развертывание интерактивного голосового помощника с поддержкой казахского языка." },
        { year: "2028", title: "Автономный синтез знаний", desc: "Интеграция GPT-5 и мультимодальных сетей для автоматического обзора литературы." },
        { year: "2029", title: "Образовательная экосистема Центральной Азии", desc: "Создание цифровых когнитивных узлов во всех ведущих университетах." },
        { year: "2030", title: "Суверенный академический AI-лидер", desc: "Суверенная архитектура NLP, выводящая регион на мировые лидерские позиции." }
      ]
    },
    impact: {
      heading: "Будущее образования начинается здесь",
      subheading: "Раскройте свой когнитивный потенциал. Используйте возможности мультиязычного AI для молниеносного обучения и покорения новых вершин.",
      btnStart: "Начать обучение",
      btnJoin: "Присоединиться к будущему"
    },
    footer: {
      rights: "AI Парасатты © 2026. Расширяя возможности суверенного интеллекта.",
      links: ["Матрица конфиденциальности", "Доступ к API", "Академический альянс", "Протоколы безопасности"]
    }
  },
  kk: {
    nav: {
      brand: "AI Парасатты",
      tagline: "ЖАҢА ДӘУІРДЕГІ БІЛІМ АЛУ",
      features: "Мүмкіндіктер",
      problem: "Сын-қатерлер",
      demo: "AI Зертханасы",
      technology: "Архитектура",
      roadmap: "Жол картасы",
      start: "Платформаны іске қосу"
    },
    hero: {
      platform: "ЖАСАНДЫ ИНТЕЛЛЕКТ БІЛІМ ПЛАТФОРМАСЫ",
      title: "AI Парасатты",
      subtitle: "Интеллектуалды оқу көмекшісі",
      description: "Мультилингвалды жасанды интеллект арқылы жаһандық ой-өрісті кеңейту. Когнитивті абстракция, нейрондық саммари және жекелендірілген академиялық интеллект арқылы білім беру кедергілерін жойыңыз.",
      btnSummary: "AI Парасатты Саммариді байқап көру",
      btnFeatures: "AI мүмкіндіктерін зерттеу",
      activeUsers: "50+ Алғашқы Зерттеушілер",
      langTag: "KK ҰЙТҚЫ v4.1"
    },
    problem: {
      tag: "АКАДЕМИЯЛЫҚ КЕДЕРГІЛЕР",
      heading: "Білім берудегі кедергілер эволюциясы",
      subheading: "Дәстүрлі білім беру жүйесі баяу дәуірлерге арналған. Ақпараттық жарылыс заманында студенттер ауыр когнитивті қысымға ұшырайды.",
      cards: [
        {
          id: "overload",
          title: "Ақпараттың шектен тыс көптігі",
          desc: "Күн сайын мыңдаған ғылыми жұмыстар жарық көреді. Ғалымдар өз уақытының 70%-ын негізгі жаңалықтарды игеруге емес, сүзуге жұмсайды."
        },
        {
          id: "inefficient",
          title: "Тиімсіз білім алу",
          desc: "Дәстүрлі жаттау және көлемді оқулықтарды оқу шығармашылық ойлауды бұғаттайды және білімнің есте сақталу деңгейін төмендетеді."
        },
        {
          id: "personalized",
          title: "Жекелендірудің болмауы",
          desc: "Бір қалыпты оқу бағдарламалары әр оқушының жеке жылдамдығына, когнитивті ерекшеліктеріне және қабылдау деңгейіне бейімделе алмайды."
        },
        {
          id: "academic",
          title: "Күрделі академиялық мәтіндер",
          desc: "Ғылыми мақалалардағы тығыз әрі күрделі терминология бастаушы студенттер үшін пәнаралық зерттеулерді қолжетімсіз етеді."
        },
        {
          id: "language",
          title: "Тілдік оқшаулану",
          desc: "Ғылыми зерттеулердің негізгі бөлігі ағылшын тілінде. Қазақстандағы және Орталық Азиядағы зерттеушілер тілдік кедергілерге байланысты маңызды білімнен қалып қояды."
        }
      ]
    },
    features: {
      tag: "КОГНИТИВТІ МОДУЛЬДЕР",
      heading: "AI Парасатты жүйесінің негізгі мүмкіндіктері",
      subheading: "Алдыңғы қатарлы модульдік экожүйе ретінде жасалған біздің жүйеміз академиялық білімді оңай өңдейді, бейімдейді және аударады.",
      cards: [
        {
          id: "summary",
          icon: "brain",
          title: "AI Саммари Интеллекті",
          description: "Көп беттік күрделі ғылыми еңбектерді лезде қысқа, нақты әрі құрылымдалған мәтінге айналдырады.",
          subFeatures: [
            "Рекурсивті семантикалық сығымдау",
            "Негізгі формулалар мен көрсеткіштерді анықтау",
            "Дәйексөздерді контекстік бақылау",
            "Жылдам оқуға ыңғайлы құрылым"
          ]
        },
        {
          id: "learning",
          icon: "zap",
          title: "Интеллектуалды оқу жүйесі",
          description: "Емтиханға дайындықты оңтайландыратын және жекелендірілген оқу жолдарын құратын адаптивті когнитивті агент.",
          subFeatures: [
            "Интервалды қайталау кестелері",
            "Голографиялық интерактивті сұрақтар",
            "Пәнаралық білім карталары",
            "Адаптивті емтихан симуляциялары"
          ]
        },
        {
          id: "multilingual",
          icon: "globe",
          title: "Мультилингвалды синтезатор",
          description: "Мәтін мәнін жоғалтпай, ағылшын, орыс және қазақ тілдерінде жоғары өнімді NLP-ді толық қолдау.",
          subFeatures: [
            "Қазақ ғылыми синтаксисіне оңтайландыру",
            "Тіларалық концептуалды сәйкестендіру",
            "Мәдени контекстті толық сақтау",
            "Нақты уақыттағы жергілікті дауыстық синтез"
          ]
        },
        {
          id: "analytics",
          icon: "barChart",
          title: "AI Талдау панелі",
          description: "Білімді игеру деңгейін, оқуға шоғырлануды және тиімділік қисықтарын өлшейтін күрделі талдау жүйесі.",
          subFeatures: [
            "Когнитивті жүктеме индексін бақылау",
            "Білім алу векторының прогресін талдау",
            "Ақпаратты есте сақтауды болжау көрсеткіші",
            "Үлгерімді автоматты түрде шолу"
          ]
        }
      ]
    },
    demo: {
      tag: "ИНТЕРAКТИВТІ КОГНИТИВТІ ЯДРО",
      heading: "Интерактивті AI Зертханасы",
      subheading: "Нақты уақыттағы нейрондық саммариді көру үшін күрделі академиялық мәтінді енгізіңіз немесе төмендегі дайын пресеттерді таңдаңыз.",
      inputLabel: "Академиялық жұмыс кеңістігі",
      btnGenerate: "AI Саммари жасау",
      presetsLabel: "Академиялық пресетті таңдаңыз:",
      presets: [
        { name: "Ағылшынша: Кванттық есептеулер", lang: "en" },
        { name: "Орысша: Нейрондық желі сәулеті", lang: "ru" },
        { name: "Қазақша: Орталық Азия мәдениетін цифрландыру", lang: "kk" }
      ],
      outputTitle: "Нейрондық ядроның жауабы",
      emptyState: "Академиялық құжаттың жіберілуін күтуде...",
      statusDetecting: "ТІЛДІК МАТРИЦАНЫ АНЫҚТАУ...",
      statusParsing: "ТЕРЕҢ СЕМАНТИКАЛЫҚ СЫҒЫМДАУДЫ ІСКЕ ҚОСУ...",
      statusGenerating: "ЖОҒАРЫ ТЕХНОЛОГИЯЛЫҚ ТАЛДАУДЫҢ ПОТОКТЫҚ ШЫҒУЫ...",
      results: {
        summary: "Нейрондық реферат",
        keyPoints: "Маңызды семантикалық түйіндер",
        important: "Негізгі метакогнитивті ақпарат",
        insights: "AI болжамдық талдау және инсайттар"
      }
    },
    tech: {
      tag: "ЖҮЙЕ СӘУЛЕТІ",
      heading: "Терең білім беру технологиялары",
      subheading: "AI Парасатты академиялық мәтіндер мен жергілікті тілдер үшін арнайы оңтайландырылған жаңа буынның үлкен тілдік модельдерінің жиынтығы негізінде жұмыс істейді.",
      nodes: [
        { title: "Академиялық LLM Кластерлері", desc: "Миллиондаған ғылыми басылымдарда оқытылған арнайы модель." },
        { title: "Ақылды NLP Бағыттау", desc: "Ағылшын, орыс және қазақ тілдеріндегі күрделі терминологияны динамикалық түрде сәйкестендіреді." },
        { title: "Ақпаратты терең сығымдау", desc: "Фактологиялық дәлдікті толық сақтай отырып, мәтін көлемін 90%-ға дейін қысқартады." },
        { title: "Мәдени идиоматикалық блок", desc: "Жергілікті академиялық стандарттар мен мәдени контексттің бұлжытпай сақталуын қамтамасыз етеді." }
      ]
    },
    stats: {
      tag: "ӘСЕР ЕТУ МЕТРИКАЛАРЫ",
      heading: "Білім алудың дәлелденген жылдамдығы",
      cards: [
        { value: "85%", label: "Білім тиімділігінің артуы", desc: "Студенттер күрделі тақырыптарды 3.5 есе жылдам меңгереді." },
        { value: "90%", label: "Оқу уақытын оңтайландыру", desc: "Ақпаратты сүзу мен іздеуге кететін бос уақытты жояды." },
        { value: "4.85/5", label: "Пайдаланушылардың ризашылығы", desc: "Ғылыми зерттеушілер тарапынан өте ыңғайлы құрал ретінде бағаланды." },
        { value: "5,000+", label: "Орындалған академиялық сынақтар", desc: "Аймақтың жетекші жоғары оқу орындарының студенттері арасында сыналған." }
      ]
    },
    roadmap: {
      tag: "ДАМУ БАҒЫТЫ",
      heading: "Стратегиялық жол картасы",
      timeline: [
        { year: "2026", title: "Веб-платформа AI Абстракциясы", desc: "Базалық мультилингвалды саммаризатор мен талдау панелін іске қосу." },
        { year: "2027", title: "AI Жеке когнитивті тьюторы", desc: "Қазақ тілін толық қолдайтын интерактивті дауыстық көмекшіні енгізу." },
        { year: "2028", title: "Автономды білім синтезі", desc: "Әдебиеттерге автоматты шолу жасау үшін GPT-5 және мультимодальді желілерді біріктіру." },
        { year: "2029", title: "Орталық Азия білім экожүйесі", desc: "Аймақтың барлық жетекші университеттерінде цифрлық когнитивті тораптар құру." },
        { year: "2030", title: "Суверенді академиялық AI-көшбасшы", desc: "Аймақты әлемдік AI-көшбасшылық деңгейге шығаратын дербес NLP сәулеті." }
      ]
    },
    impact: {
      heading: "Білім берудің болашағы осы жерден басталады",
      subheading: "Когнитивті әлеуетіңізді ашыңыз. Жылдам білім алу және жаңа биіктерді бағындыру үшін мультилингвалды жасанды интеллект мүмкіндіктерін пайдаланыңыз.",
      btnStart: "Оқуды бастау",
      btnJoin: "Болашаққа қосылу"
    },
    footer: {
      rights: "AI Парасатты © 2026. Дербес интеллект мүмкіндіктерін кеңейту.",
      links: ["Құпиялылық матрицасы", "API рұқсаты", "Академиялық альянс", "Қауіпсіздік хаттамалары"]
    }
  }
};

// Preset high fidelity texts for Demo section
export const demoPresets = {
  en: {
    input: `Quantum computing represents a fundamental shift in information processing, moving from classical binary transistors to quantum bits (qubits). The physics of superposition and entanglement allow quantum hardware to explore high-dimensional computational state spaces exponentially faster than modern silicon supercomputers. However, integrating this paradigm into STEM education faces extreme hurdles. Students typically struggle with the complex underlying mathematics of Hilbert spaces and Dirac notation, creating an educational bottleneck. Our research evaluates a new hybrid cognitive scaffolding system. By utilizing adaptive visual nodes and interactive matrix simulations, undergraduate students showed an increase of 38% in conceptual understanding of Bell state calculations within a single week. Designing educational tools tailored to sovereign NLP and regional language frameworks remains a vital milestone for global accessibility of next-generation computer science education in emerging markets, including Central Asia.`,
    output: {
      summary: "This study evaluates a hybrid cognitive scaffolding system designed to teach quantum computing principles to STEM undergraduate students. It addresses the mathematical hurdles (Hilbert spaces, Dirac notation) by introducing adaptive visual nodes and matrix simulations. The intervention achieved a 38% increase in conceptual retention regarding Bell states in one week, highlighting the importance of tailoring computer science education for localized regional languages.",
      keyPoints: [
        "Identifies complex mathematical prerequisites (Hilbert spaces) as primary barriers to entry in quantum STEM curriculum.",
        "Proposes a new hybrid cognitive scaffolding system featuring adaptive visualization structures.",
        "Demonstrates a quantified 38% increase in student retention and conceptual performance in Bell state calculations.",
        "Emphasizes the necessity of deploying localized and culturally aligned NLP structures for tech education in developing clusters."
      ],
      important: "Traditional computing operates on binary transistors, whereas quantum utilizes superposition and entanglement. Educating early-career scientists in quantum mechanics requires active simulation scaffolding rather than static textbook reading.",
      insights: "Cognitive Load Score: Optimal (Low). Suggested Next Core Path: Quantum gate logic tutorials and tensor math visualizers. Predicted exam preparation speed-up: 4.5x."
    }
  },
  ru: {
    input: `Современные архитектуры глубоких нейронных сетей, в частности Трансформеры (Transformers), произвели революцию в обработке естественного языка (NLP) и компьютерном зрении. Архитектура, основанная на механизмах самовнимания (Self-Attention), позволяет улавливать долгосрочные зависимости в текстовых последовательностях без ограничений, присущих рекуррентным сетям (RNN). Тем не менее, обучение таких моделей требует колоссальных вычислительных мощностей и гигантских наборов данных, что делает суверенные ИИ-разработки сложными для развивающихся стран. В данном контексте, концепция дистилляции знаний (Knowledge Distillation) и низкоранговой адаптации (LoRA) представляет собой ключевой академический прорыв. Она позволяет переносить когнитивные способности сверхбольших моделей на компактные локальные вычислительные платформы. Это открывает путь к демократизации высокопроизводительного ИИ, делая его доступным для образовательных учреждений без необходимости закупки дорогостоящих кластеров графических процессоров (GPU).`,
    output: {
      summary: "Статья рассматривает революционное влияние архитектуры Трансформеров на сферу NLP и описывает методы оптимизации через дистилляцию знаний и LoRA. Эти подходы позволяют развертывать мощные когнитивные модели ИИ на экономичных локальных устройствах, открывая доступ к технологиям передового уровня для образовательных учреждений с ограниченными ресурсами.",
      keyPoints: [
        "Анализирует архитектуру Трансформеров и преимущества механизмов самовнимания над стандартными RNN.",
        "Определяет проблему высокой стоимости инфраструктуры для обучения суверенных нейронных систем.",
        "Предлагает дистилляцию знаний и LoRA в качестве экономически эффективного метода переноса когнитивного потенциала.",
        "Обеспечивает доступную интеграцию искусственного интеллекта в научную среду без затрат на дорогостоящие GPU-серверы."
      ],
      important: "Локальное развертывание высокоэффективных моделей позволяет сохранять суверенитет данных и снижать задержки ответа, повышая интерактивность учебного процесса.",
      insights: "Индекс сложности материала: Выше среднего. Рекомендуемая траектория: Основы LoRA-адаптации и квантования весов. Прогнозируемый рост усвоения темы: 3.8x."
    }
  },
  kk: {
    input: `Орталық Азияның, соның ішінде Қазақстанның бай тарихи және мәдени мұрасын цифрлық форматқа көшіру және оны жасанды интеллект арқылы талдау - заманауи гуманитарлық ғылымдардың ең өзекті бағыттарының бірі. Дәстүрлі тарихи қолжазбалар мен фольклорлық деректерді машиналық оқыту үлгілеріне енгізу күрделі лингвистикалық және семантикалық кедергілерді тудырады. Қазақ тіліндегі мәтіндерді өңдеу (NLP) агглютинативті тіл құрылымына байланысты ерекше алгоритмдерді қажет етеді. Сөздердің морфологиялық өзгерістері мен синтаксистік байланыстарын терең семантикалық талдау арқылы ғана жасанды интеллект ұлттық мұраны бұрмалаусыз сақтай алады. Көптілді нейрондық желілерді қазақ тілінің академиялық терминологиясына бейімдеу аймақтағы білім сапасын арттырып қана қоймай, ұлттық бірегейлікті сақтай отырып, оны әлемдік ғылыми кеңістікке интеграциялаудың негізгі тетігі болып табылады.`,
    output: {
      summary: "Бұл зерттеу жұмысы Орталық Азия мен Қазақстанның мәдени мұрасын машиналық оқыту арқылы цифрландыру мәселелерін қарастырады. Қазақ тілінің агглютинативті табиғатына байланысты сөздерді терең семантикалық және морфологиялық талдаудан өткізетін ерекше NLP алгоритмдерінің маңыздылығы дәлелденді. Осындай көптілді нейрожелілерді оқыту ұлттық бірегейлікті сақтай отырып, білім сапасын көтереді.",
      keyPoints: [
        "Қазақстан мен Орталық Азияның мәдени мұрасын цифрландырудағы машиналық оқытудың рөлін негіздейді.",
        "Қазақ тілінің агглютинативті сөз құрылымына тән ерекше лингвистикалық NLP өңдеу талаптарын айқындайды.",
        "Ұлттық мұраны семантикалық бұрмаланудан қорғайтын терең талдау алгоритмдерін ұсынады.",
        "Академиялық терминологияны мультилингвалды жүйеге бейімдеу білімді әлемдік деңгейде таныту тетігі екенін көрсетеді."
      ],
      important: "Агглютинативті тілдердің морфологиясы күрделі болғандықтан, стандартты ағылшын тілді модельдер қазақ мәтіндерінің мағынасын дәл бере алмайды; арнайы бейімделген нейрожелілер қажет.",
      insights: "Когнитивті жүктеме деңгейі: Орташа. Ұсынылатын келесі бағыт: Агглютинативті тілдерге арналған токенизация мен эмбеддинг талдауы. Түсіну деңгейінің болжамды өсімі: 4.2 есе."
    }
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = (lang) => {
    if (translations[lang]) {
      setLanguage(lang);
    }
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
