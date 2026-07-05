export type Language = 'ru' | 'kz' | 'en';

export interface Translations {
  nav: {
    home: string;
    about: string;
    services: string;
    portfolio: string;
    contact: string;
    cta: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    scroll: string;
  };
  services: {
    sectionLabel: string;
    title: string;
    items: {
      title: string;
      description: string;
      link: string;
    }[];
  };
  about: {
    sectionLabel: string;
    title: string;
    description: string;
    features: {
      title: string;
      description: string;
    }[];
    imageAlt: string;
  };
  whyUs: {
    sectionLabel: string;
    title: string;
    reasons: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  projects: {
    sectionLabel: string;
    title: string;
    items: {
      title: string;
      year: string;
    }[];
  };
  testimonials: {
    sectionLabel: string;
    title: string;
    items: {
      text: string;
      author: string;
      source: string;
    }[];
    cta: string;
  };
  instagram: {
    sectionLabel: string;
    title: string;
    description: string;
    follow: string;
  };
  faq: {
    sectionLabel: string;
    title: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  contact: {
    sectionLabel: string;
    title: string;
    description: string;
    phone: string;
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      service: string;
      servicePlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
    };
  };
  footer: {
    tagline: string;
    description: string;
    quickLinks: string;
    services: string;
    contact: string;
    address: string;
    phone: string;
    email: string;
    copyright: string;
  };
  aboutPage: {
    title: string;
    subtitle: string;
    whoAreWe: string;
    mainTitle: string;
    paragraphs: string[];
  };
  financingPage: {
    title: string;
    subtitle: string;
    features: string[];
    processTitle: string;
    steps: {
      title: string;
      description: string;
    }[];
  };
  servicesPage: {
    roofing: {
      title: string;
      subtitle: string;
      mainTitle: string;
      mainDescription: string;
      repairTitle: string;
      repairDescription: string;
      repairBullets: string[];
    };
  };
}

export const translations: Record<Language, Translations> = {
  ru: {
    nav: {
      home: 'Главная',
      about: 'О нас',
      services: 'Услуги',
      portfolio: 'Портфолио',
      contact: 'Контакты',
      cta: 'Заказать оценку',
    },
    hero: {
      title: 'Ландшафт\nАлматы',
      subtitle: 'Ландшафтный дизайн • Озеленение • Благоустройство',
      cta: 'Бесплатная консультация',
      scroll: 'Листайте вниз',
    },
    services: {
      sectionLabel: 'Что мы делаем',
      title: 'Наши услуги',
      items: [
        {
          title: 'Ландшафтный дизайн',
          description: 'Проектирование и создание уникальных ландшафтных решений для вашего участка с учётом всех особенностей местности.',
          link: 'Подробнее',
        },
        {
          title: 'Озеленение',
          description: 'Подбор, посадка и уход за растениями, деревьями и кустарниками для создания живописного сада.',
          link: 'Подробнее',
        },
        {
          title: 'Благоустройство',
          description: 'Мощение дорожек, установка заборов, создание зон отдыха и других элементов инфраструктуры участка.',
          link: 'Подробнее',
        },
      ],
    },
    about: {
      sectionLabel: 'Узнайте о нас',
      title: 'Почему выбирают нас',
      description: 'Более 10 лет опыта в создании уникальных ландшафтных решений для частных домов и коммерческих объектов в Алматы и пригороде.',
      features: [
        {
          title: 'Честная коммуникация',
          description: 'Без сюрпризов. Без скрытых цен. Мы предоставляем прозрачные сметы и подробные планы работ.',
        },
        {
          title: 'Быстрая и надёжная работа',
          description: 'Мы приезжаем вовремя и завершаем проекты в срок без снижения качества.',
        },
        {
          title: 'Внимание к деталям',
          description: 'Чистые объекты, уважительные бригады и внимание к каждой детали — потому что ваш участок заслуживает лучшего.',
        },
      ],
      imageAlt: 'Наша работа',
    },
    whyUs: {
      sectionLabel: 'Почему мы',
      title: 'Почему владельцы домов выбирают Ландшафт Алматы',
      reasons: [
        {
          number: '01',
          title: 'Профессиональное качество',
          description: 'Каждый проект выполняется с вниманием к деталям, с использованием только качественных материалов и проверенных технологий.',
        },
        {
          number: '02',
          title: 'Бесплатные консультации',
          description: 'Бесплатные оценки участка для определения объёма работ. Без давления, без обязательств.',
        },
        {
          number: '03',
          title: 'Местная экспертиза',
          description: 'Мы знаем особенности климата и почв Алматы. Понимаем, какие растения подходят для вашего участка.',
        },
      ],
    },
    projects: {
      sectionLabel: 'Наши работы',
      title: 'Последние проекты',
      items: [
        { title: 'Горный дом', year: '2024' },
        { title: 'Дом Райта', year: '2023' },
        { title: 'Дом Диджея', year: '2023' },
        { title: 'Современная усадьба', year: '2024' },
        { title: 'Сад камней', year: '2023' },
        { title: 'Терраса с видом', year: '2024' },
      ],
    },
    testimonials: {
      sectionLabel: 'Отзывы клиентов',
      title: 'Нам доверяют владельцы домов',
      items: [
        {
          text: 'Компания Ландшафт Алматы сделали потрясающую работу с нашим участком. Результат превзошёл все ожидания!',
          author: 'Анна К.',
          source: 'Google Отзыв',
        },
        {
          text: 'Профессиональный подход и внимание к каждой детали. Рекомендую всем, кто хочет получить идеальный ландшафт.',
          author: 'Дмитрий М.',
          source: 'Google Отзыв',
        },
        {
          text: 'Быстро, качественно и в оговоренные сроки. Наш сад теперь выглядит как на картинке.',
          author: 'Елена В.',
          source: 'Google Отзыв',
        },
      ],
      cta: 'Читать все отзывы',
    },
    instagram: {
      sectionLabel: 'Следите за нами',
      title: 'Смотрите наши работы',
      description: 'Подписывайтесь на наш Instagram для Behind-the-scenes и последних проектов.',
      follow: 'Подписаться',
    },
    faq: {
      sectionLabel: 'Вопросы и ответы',
      title: 'Часто задаваемые вопросы',
      items: [
        {
          question: 'Сколько времени занимает ландшафтный дизайн?',
          answer: 'Сроки зависят от сложности проекта. Комплексный ландшафтный дизайн занимает от 2 до 6 недель, включая проектирование и реализацию.',
        },
        {
          question: 'Вы работаете только в Алматы?',
          answer: 'Да, мы работаем в Алматы и пригороде, включая все микрорайоны и коттеджные посёлки.',
        },
        {
          question: 'Какие растения подходят для нашего климата?',
          answer: 'Мы подбираем растения, адаптированные к условиям Алматы, учитывая температуру, влажность и тип почвы.',
        },
        {
          question: 'Предоставляете ли вы гарантию на работы?',
          answer: 'Да, мы предоставляем гарантию на все виды работ и растения. Срок гарантии обсуждается индивидуально.',
        },
        {
          question: 'Можно ли изменить проект в процессе работы?',
          answer: 'Да, мы готовы вносить коррективы по вашему желанию. Обсуждение изменений и их стоимость — заранее.',
        },
      ],
    },
    contact: {
      sectionLabel: 'Свяжитесь с нами',
      title: 'Готовы преобразить ваш участок?',
      description: 'Свяжитесь с нами для бесплатной консультации. Мы ответим на все вопросы и поможем спроектовать идеальный ландшафт.',
      phone: '+7 (777) 123-45-67',
      form: {
        name: 'Ваше имя',
        namePlaceholder: 'Иван Иванов',
        email: 'Email',
        emailPlaceholder: 'ivan@example.com',
        phone: 'Телефон',
        phonePlaceholder: '+7 (___) ___-__-__',
        service: 'Интересующая услуга',
        servicePlaceholder: 'Выберите услугу...',
        message: 'Сообщение',
        messagePlaceholder: 'Расскажите о вашем участке...',
        submit: 'Отправить сообщение',
      },
    },
    footer: {
      tagline: 'Создаём природу. Строим комфорт.',
      description: 'Ландшафтный дизайн и благоустройство в Алматы и пригороде',
      quickLinks: 'Быстрые ссылки',
      services: 'Услуги',
      contact: 'Контакты',
      address: 'г. Алматы, Казахстан',
      phone: '+7 (777) 123-45-67',
      email: 'info@landshaftalmaty.kz',
      copyright: '© 2024 Ландшафт Алматы. Все права защищены.',
    },
    aboutPage: {
      title: 'О компании',
      subtitle: 'О компании Ландшафт Алматы. Создаём красивые и функциональные пространства для жизни и отдыха.',
      whoAreWe: 'Кто мы?',
      mainTitle: 'Надёжный партнёр по ландшафтному дизайну в Алматы',
      paragraphs: [
        'Компания Ландшафт Алматы — это алматинская компания по ландшафтному дизайну и благоустройству, которая гордится обслуживанием как частных, так и коммерческих клиентов по всему региону.',
        'Мы специализируемся на создании уникальных ландшафтных решений,delivering надёжные решения, которые защищают, восстанавливают и украшают участки всех размеров.',
        'Для домовладельцев мы сосредоточены на защите ваших вложений и улучшении внешнего вида участка. Для владельцев бизнеса и управляющих недвижимостью мы обеспечиваем надёжный и эффективный сервис.',
        'В компании Ландшафт Алматы честность, внимание к деталям и качество работы с первого раза — это не просто обещания, а наш стандарт.',
      ],
    },
    financingPage: {
      title: 'Финансирование',
      subtitle: 'Гибкие варианты оплаты для вашего проекта.',
      features: [
        'Финансирование доступно для всех типов кредитов',
        'Быстрый и простой процесс одобрения',
        'Конкурентные ежемесячные платежи',
        '0% финансирование на срок до 12 месяцев',
      ],
      processTitle: 'Как работает финансирование',
      steps: [
        {
          title: 'Оставьте заявку',
          description: 'Быстрое предварительное одобрение без влияния на кредитную историю. Ответ за минуты.',
        },
        {
          title: 'Получите одобрение',
          description: 'Просмотрите условия финансирования и выберите план, который лучше всего подходит для вашего бюджета.',
        },
        {
          title: 'Начните проект',
          description: 'Мы приступаем к работе. Наслаждайтесь новым ландшафтом с платежами, которые подходят вам.',
        },
      ],
    },
    servicesPage: {
      roofing: {
        title: 'Услуги',
        subtitle: 'Наши услуги',
        mainTitle: 'Ландшафтный дизайн',
        mainDescription: 'От комплексного озеленения до профессионального благоустройства — Ландшафт Алматы создаёт решения для вашего участка, которые прослужат десятилетия.',
        repairTitle: 'Озеленение',
        repairDescription: 'Когда вашему участку нужно обновление — подбор растений, посадка деревьев, создание газонов — профессиональное озеленение может преобразить ваш участок быстро и эффективно.',
        repairBullets: [
          'Мы решаем проблемы до того, как они станут большими, помогая продлить жизнь вашего сада и предотвратить более серьёзные повреждения.',
          'Озеленение менее затратное и менее侵тивное, чем полная реконструкция ландшафта.',
          'Наша команда оценивает состояние вашего участка и рекомендует оптимальную стратегию озеленения.',
        ],
      },
    },
  },
  kz: {
    nav: {
      home: 'Басты бет',
      about: 'Біз туралы',
      services: 'Қызметтер',
      portfolio: 'Портфолио',
      contact: 'Байланыс',
      cta: 'Тегін бағалау',
    },
    hero: {
      title: 'Ландшафт\nАлматы',
      subtitle: 'Ландшафттық дизайн • Көгалдандыру • Аумақты безендіру',
      cta: 'Тегін кеңес',
      scroll: 'Төмен айналдырыңыз',
    },
    services: {
      sectionLabel: 'Біз не істейміз',
      title: 'Біздің қызметтер',
      items: [
        {
          title: 'Ландшафттық дизайн',
          description: 'Жер учаскесінің барлық ерекшеліктерін ескере отырып, бірегей ландшафттық шешімдерді жобалау және жасау.',
          link: 'Толығырақ',
        },
        {
          title: 'Көгалдандыру',
          description: 'Өсімдіктер, ағаштар мен бұталарды таңдау, отырғызу және күтім жасау арқылы көркем баға жасау.',
          link: 'Толығырақ',
        },
        {
          title: 'Аумақты безендіру',
          description: 'Жолдарды төсеу, қоршаулар орнату, демалыс аймақтарын жасау және басқа инфрақұрылым элементтері.',
          link: 'Толығырақ',
        },
      ],
    },
    about: {
      sectionLabel: 'Біз туралы',
      title: 'Неліктен бізді таңдайды',
      description: 'Алматы қаласы мен шаһарындағы жеке үйлер мен коммерциялық нысандар үшін бірегей ландшафттық шешімдер жасауда 10 жылдан астам тәжірибе.',
      features: [
        {
          title: 'Адал қарым-қатынас',
          description: 'Тосынсыйларсыз. Жасырын бағаларсыз. Біз мөлдір есептер мен егжей-тегжейлі жұмыс жоспарларын ұсынамыз.',
        },
        {
          title: 'Жылдам және сенімді жұмыс',
          description: 'Біз уақытында келеміз және сапаны төмендетпей, мерзімінде жобаларды аяқтаймыз.',
        },
        {
          title: 'Мән-жайға назар аудару',
          description: 'Таза нысандар, құрметті бригадалар және әрбір мән-жайға назар — өйткені сіздің жер учаскеңіз жақсыға лайық.',
        },
      ],
      imageAlt: 'Біздің жұмысымыз',
    },
    whyUs: {
      sectionLabel: 'Неліктен біз',
      title: 'Неліктен үй иелері Ландшафт Алматы-ны таңдайды',
      reasons: [
        {
          number: '01',
          title: 'Кәсіби сапа',
          description: 'Әрбір жоба мән-жайға назар аудара отырып, тек сапалы материалдар мен дәлелденеген технологияларды қолдана отырып орындалады.',
        },
        {
          number: '02',
          title: 'Тегін кеңестер',
          description: 'Жұмыс көлемін анықтау үшін тегін жер учаскесін бағалау. Қысымсыз, міндетсіз.',
        },
        {
          number: '03',
          title: 'Жергілікті тәжірибе',
          description: 'Біз Алматының климаты мен топырақтарының ерекшеліктерін білеміз. Сіздің учаскеңізге қай өсімдіктер сәйкес келетінін түсінеміз.',
        },
      ],
    },
    projects: {
      sectionLabel: 'Біздің жұмыстар',
      title: 'Соңғы жобалар',
      items: [
        { title: 'Тау үйі', year: '2024' },
        { title: 'Райт үйі', year: '2023' },
        { title: 'Диджей үйі', year: '2023' },
        { title: 'Заманауи кешен', year: '2024' },
        { title: 'Тас бақша', year: '2023' },
        { title: 'Көріністі терраса', year: '2024' },
      ],
    },
    testimonials: {
      sectionLabel: 'Клиенттер пікірлері',
      title: 'Бізге үй иелері сенеді',
      items: [
        {
          text: 'Ландшафт Алматы компаниясы біздің учаскемізбен керемет жұмыс жасады. Нәтиже барлық күтуден асып түсті!',
          author: 'Анна К.',
          source: 'Google Пікір',
        },
        {
          text: 'Кәсіби тәсіл мен әрбір мән-жайға назар аудару. Барлықтарға ұсынамын.',
          author: 'Дмитрий М.',
          source: 'Google Пікір',
        },
        {
          text: 'Жылдам, сапалы және уәделесілген мерзімде. Біздің бақша қазір суреттегідей көрінеді.',
          author: 'Елена В.',
          source: 'Google Пікір',
        },
      ],
      cta: 'Барлық пікірлерді оқу',
    },
    instagram: {
      sectionLabel: 'Бізді бақылаңыз',
      title: 'Жұмыстарымызды көріңіз',
      description: 'Соңғы жобаларымыз бен артқы көріністеріміз үшін Instagram-да жазылыңыз.',
      follow: 'Жазылу',
    },
    faq: {
      sectionLabel: 'Сұрақтар мен жауаптар',
      title: 'Жиі қойылатын сұрақтар',
      items: [
        {
          question: 'Ландшафттық дизайн қанша уақыт алады?',
          answer: 'Мерзімдер жобаның күрделілігіне байланысты. Кешенді ландшафттық дизайн жобалауды және жүзеге асыруды қоса алғанда, 2-ден 6 аптаға дейін алады.',
        },
        {
          question: 'Сіз тек Алматыда жұмыс істейсіз бе?',
          answer: 'Иә, біз Алматы қаласы мен шаһарында, соның ішінде барлық шағын аудандарда және коттеджтік қоныстарда жұмыс істейміз.',
        },
        {
          question: 'Біздің климатымызға қай өсімдіктер сәйкес келеді?',
          answer: 'Біз Алматының жағдайларына бейімделген өсімдіктерді таңдаймыз, температураны, ылғалдылықты және топырақ түрін ескере отырып.',
        },
        {
          question: 'Сіз жұмыстарға кепілдік бересіз бе?',
          answer: 'Иә, біз барлық жұмыс түрлері мен өсімдіктерге кепілдік береміз. Кепілдік мерзімі жеке келісіледі.',
        },
        {
          question: 'Жұмыс барысында жобаны өзгертуге бола ма?',
          answer: 'Иә, біз сіздің тілектеріңіз бойынша өзгерістер енгізуге дайынбыз. Өзгерістерді талқылау және олардың құны — алдын ала.',
        },
      ],
    },
    contact: {
      sectionLabel: 'Бізбен байланысыңыз',
      title: 'Жер учаскеңізді өзгертуге дайынсыз ба?',
      description: 'Тегін кеңес алу үшін бізбен байланысыңыз. Біз барлық сұрақтарға жауап беріп, мінсіз ландшафт жобалауға көмектесеміз.',
      phone: '+7 (777) 123-45-67',
      form: {
        name: 'Сіздің атыңыз',
        namePlaceholder: 'Иван Иванов',
        email: 'Email',
        emailPlaceholder: 'ivan@example.com',
        phone: 'Телефон',
        phonePlaceholder: '+7 (___) ___-__-__',
        service: 'Қызықтыратын қызмет',
        servicePlaceholder: 'Қызметті таңдаңыз...',
        message: 'Хабарлама',
        messagePlaceholder: 'Жер учаскеңіз туралы айтыңыз...',
        submit: 'Хабарлама жіберу',
      },
    },
    footer: {
      tagline: 'Табиғат жасаймыз. Қолайлылық құрамыз.',
      description: 'Алматы қаласы мен шаһарында ландшафттық дизайн және аумақты безендіру',
      quickLinks: 'Жылдам сілтемелер',
      services: 'Қызметтер',
      contact: 'Байланыс',
      address: 'Алматы қ., Қазақстан',
      phone: '+7 (777) 123-45-67',
      email: 'info@landshaftalmaty.kz',
      copyright: '© 2024 Ландшафт Алматы. Барлық құқықтар қорғалған.',
    },
    aboutPage: {
      title: 'Компания туралы',
      subtitle: 'Ландшафт Алматы компаниясы туралы. Өмір және демалыс үшін әдемі және функционалды кеңістіктер жасаймыз.',
      whoAreWe: 'Біз кімбіз?',
      mainTitle: 'Алматыдағы ландшафттық дизайн бойынша сенімді серіктес',
      paragraphs: [
        'Ландшафт Алматы компаниясы — бұл Алматы қаласы мен аймағындағы жеке және коммерциялық клиенттерге қызмет көрсететін ландшафттық дизайн компаниясы.',
        'Біз барлық өлшемдегі учаскелерді қорғайтын, қалпына келтіретін және әдеміленетін сенімді шешімдер жасауда маманданғанбыз.',
        'Үй иелері үшін біз сіздің инвестицияларыңызды қорғауға және учаскеңіздің сыртқы түрін жақсартуға назар аударамыз.',
        'Ландшафт Алматы компаниясында адалдық, мән-жайға назар аудару және бірінші ретте сапалы жұмыс — бұл тек уәделер емес, біздің стандартымыз.',
      ],
    },
    financingPage: {
      title: 'Қаржыландыру',
      subtitle: 'Жобаңыз үшін икемді төлем нұсқалары.',
      features: [
        'Барлық несие түрлері үшін қаржыландыру қол жетімді',
        'Жылдам және оңай мақұлдау процесі',
        'Бәсекеге қабілетті ай сайынғы төлемдер',
        '12 айға дейін 0% қаржыландыру',
      ],
      processTitle: 'Қаржыландыру қалай жұмыс істейді',
      steps: [
        {
          title: 'Өтініш беріңіз',
          description: 'Несие тарихына әсер етпейтін жылдам алдын ала мақұлдау. Жауап бірнеше минут ішінде.',
        },
        {
          title: 'Мақұлдауды алыңыз',
          description: 'Қаржыландыру шарттарын қарап, бюджетіңізге ең жақсы сәйкес келетін жоспарды таңдаңыз.',
        },
        {
          title: 'Жобаны бастаңыз',
          description: 'Біз жұмысты бастаймыз. Сізге сәйкес төлемдермен жаңа ландшафтыңыздың ләззатын алыңыз.',
        },
      ],
    },
    servicesPage: {
      roofing: {
        title: 'Қызметтер',
        subtitle: 'Біздің қызметтер',
        mainTitle: 'Ландшафттық дизайн',
        mainDescription: 'Кешенді көгалдандырудан кәсіби безендіруге дейін — Ландшафт Алматы сіздің учаскеңіз үшін он жылдар бойы қызмет ететін шешімдер жасайды.',
        repairTitle: 'Көгалдандыру',
        repairDescription: 'Сіздің учаскеңізге жаңарту қажет болғанда — өсімдіктерді таңдау, ағаштарды отырғыzu, шөптер жасау — кәсіби көгалдандыру учаскеңізді тез және тиімді түрде өзгерте алады.',
        repairBullets: [
          'Біз мәселелерді үлкен болмай тұрып шешеміз, бақшаңыздың өмірін ұзартуға және одан да ауыр зақымдануды болдырмаймыз.',
          'Көгалдандыру ландшафттың толық қайта жасауына қарағанда аз шығынды және аз инвазивті.',
          'Біздің команда сіздің учаскеңіздің жай-күйін бағалайды және оңтайлы көгалдандыру стратегиясын ұсынады.',
        ],
      },
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      portfolio: 'Portfolio',
      contact: 'Contact',
      cta: 'Free Inspection',
    },
    hero: {
      title: 'Landscape\nAlmaty',
      subtitle: 'Landscape Design • Landscaping • Beautification',
      cta: 'Free Consultation',
      scroll: 'Scroll Down',
    },
    services: {
      sectionLabel: 'What We Do',
      title: 'Our Services',
      items: [
        {
          title: 'Landscape Design',
          description: 'Designing and creating unique landscape solutions for your property considering all terrain features.',
          link: 'Learn More',
        },
        {
          title: 'Landscaping',
          description: 'Selection, planting and care of plants, trees and shrubs to create a picturesque garden.',
          link: 'Learn More',
        },
        {
          title: 'Beautification',
          description: 'Paving paths, installing fences, creating recreation areas and other site infrastructure elements.',
          link: 'Learn More',
        },
      ],
    },
    about: {
      sectionLabel: 'About Us',
      title: 'Why Choose Us',
      description: 'Over 10 years of experience in creating unique landscape solutions for private homes and commercial properties in Almaty and suburbs.',
      features: [
        {
          title: 'Honest Communication',
          description: 'No surprises. No hidden costs. We provide clear estimates and detailed scopes of work.',
        },
        {
          title: 'Fast & Reliable Service',
          description: 'We show up when we say we will and complete projects efficiently without cutting corners.',
        },
        {
          title: 'Attention to Detail',
          description: 'Clean job sites, respectful crews, and attention to detail — because your property deserves the best.',
        },
      ],
      imageAlt: 'Our Work',
    },
    whyUs: {
      sectionLabel: 'Why Us',
      title: 'Why Homeowners Choose Landscape Almaty',
      reasons: [
        {
          number: '01',
          title: 'Professional Quality',
          description: 'Every project is completed with precision, using only premium materials and proven techniques that stand the test of time.',
        },
        {
          number: '02',
          title: 'Free Inspections',
          description: 'Complimentary property assessments to identify issues before they become costly problems. No pressure, no obligation.',
        },
        {
          number: '03',
          title: 'Local Expertise',
          description: 'Born and raised in Almaty. We understand the climate, soils, and what your property needs to stay beautiful year-round.',
        },
      ],
    },
    projects: {
      sectionLabel: 'Our Work',
      title: 'Recent Projects',
      items: [
        { title: 'Mountain House', year: '2024' },
        { title: 'Wright House', year: '2023' },
        { title: 'DJ House', year: '2023' },
        { title: 'Modern Estate', year: '2024' },
        { title: 'Rock Garden', year: '2023' },
        { title: 'View Terrace', year: '2024' },
      ],
    },
    testimonials: {
      sectionLabel: 'Client Reviews',
      title: 'Trusted by Almaty Homeowners',
      items: [
        {
          text: 'Landscape Almaty did an amazing job with our property. The result exceeded all expectations!',
          author: 'Anna K.',
          source: 'Google Review',
        },
        {
          text: 'Professional approach and attention to every detail. I recommend them to everyone who wants a perfect landscape.',
          author: 'Dmitry M.',
          source: 'Google Review',
        },
        {
          text: 'Fast, quality work completed on time. Our garden now looks like a picture.',
          author: 'Elena V.',
          source: 'Google Review',
        },
      ],
      cta: 'Read All Reviews',
    },
    instagram: {
      sectionLabel: 'Follow Us',
      title: 'See Us in Action',
      description: 'Follow along on social media for behind-the-scenes looks at our latest projects.',
      follow: 'Follow',
    },
    faq: {
      sectionLabel: 'FAQ',
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'How long does landscape design take?',
          answer: 'Timeline depends on project complexity. Comprehensive landscape design takes 2 to 6 weeks, including planning and implementation.',
        },
        {
          question: 'Do you only work in Almaty?',
          answer: 'Yes, we work in Almaty and suburbs, including all microdistricts and cottage communities.',
        },
        {
          question: 'What plants are suitable for our climate?',
          answer: 'We select plants adapted to Almaty conditions, considering temperature, humidity, and soil type.',
        },
        {
          question: 'Do you provide warranty on your work?',
          answer: 'Yes, we provide warranty on all types of work and plants. Warranty period is discussed individually.',
        },
        {
          question: 'Can we modify the project during work?',
          answer: 'Yes, we are ready to make adjustments per your wishes. Discussing changes and their cost — in advance.',
        },
      ],
    },
    contact: {
      sectionLabel: 'Contact Us',
      title: 'Ready to Transform Your Property?',
      description: 'Contact us for a free consultation. We will answer all questions and help you design the perfect landscape.',
      phone: '+7 (777) 123-45-67',
      form: {
        name: 'Your Name',
        namePlaceholder: 'John Doe',
        email: 'Email',
        emailPlaceholder: 'john@example.com',
        phone: 'Phone',
        phonePlaceholder: '+7 (___) ___-__-__',
        service: 'Service Interest',
        servicePlaceholder: 'Select a service...',
        message: 'Message',
        messagePlaceholder: 'Tell us about your property...',
        submit: 'Send Message',
      },
    },
    footer: {
      tagline: 'Creating Nature. Building Comfort.',
      description: 'Landscape design and beautification in Almaty and suburbs',
      quickLinks: 'Quick Links',
      services: 'Services',
      contact: 'Contact',
      address: 'Almaty, Kazakhstan',
      phone: '+7 (777) 123-45-67',
      email: 'info@landshaftalmaty.kz',
      copyright: '© 2024 Landscape Almaty. All rights reserved.',
    },
    aboutPage: {
      title: 'About Us',
      subtitle: 'About Landscape Almaty. We create beautiful and functional spaces for living and recreation.',
      whoAreWe: 'Who Are We?',
      mainTitle: 'Your Trusted Landscape Design Partner in Almaty',
      paragraphs: [
        'Landscape Almaty is an Almaty-based landscape design company proudly serving both residential and commercial clients throughout the region.',
        'We specialize in creating unique landscape solutions, delivering reliable solutions that protect, restore, and enhance properties of all sizes.',
        'For homeowners, we focus on protecting your investment and improving curb appeal. For business owners and property managers, we provide reliable, efficient service.',
        'At Landscape Almaty, integrity, attention to detail, and doing the job right the first time aren\'t just promises — they\'re our standard.',
      ],
    },
    financingPage: {
      title: 'Financing Options',
      subtitle: 'Flexible payment solutions for your project.',
      features: [
        'Financing Available for All Credit Types',
        'Fast & Simple Approval Process',
        'Competitive Monthly Payment Options',
        '0% Financing for Up to 12 Months',
      ],
      processTitle: 'How Financing Works',
      steps: [
        {
          title: 'Apply Online',
          description: 'Quick pre-qualification with no hard credit pull. Get an answer in minutes.',
        },
        {
          title: 'Get Approved',
          description: 'Review your financing terms and choose the plan that works best for your budget.',
        },
        {
          title: 'Start Your Project',
          description: 'We get to work. Enjoy your new landscape with payments that fit your life.',
        },
      ],
    },
    servicesPage: {
      roofing: {
        title: 'Services',
        subtitle: 'Our Services',
        mainTitle: 'Landscape Design Services',
        mainDescription: 'From comprehensive landscaping to professional beautification — Landscape Almaty delivers solutions built to protect your property for decades.',
        repairTitle: 'Landscaping',
        repairDescription: 'When your property needs an update — plant selection, tree planting, lawn creation — professional landscaping can transform your property quickly and effectively.',
        repairBullets: [
          'We address issues before they become major problems, helping to extend the life of your garden and prevent more extensive damage.',
          'Landscaping is less invasive and less expensive than a full landscape reconstruction.',
          'Our team assesses the condition of your property and recommends the appropriate landscaping strategy.',
        ],
      },
    },
  },
};
