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
      title: 'Алматы\nОзеленение',
      subtitle: 'Ландшафтный дизайн • Автополив • Газоны • Озеленение',
      cta: 'Бесплатная консультация',
      scroll: 'Листайте вниз',
    },
    services: {
      sectionLabel: 'Что мы делаем',
      title: 'Наши услуги',
      items: [
        {
          title: 'Ландшафтный дизайн',
          description: 'Проектирование и создание уникальных ландшафтных решений для вашего участка — сады без переделок и разочарований.',
          link: 'Подробнее',
        },
        {
          title: 'Автоматический полив Hunter',
          description: 'Системы автоматического полива Hunter под ключ — надёжный полив вашего участка без лишних хлопот.',
          link: 'Подробнее',
        },
        {
          title: 'Озеленение и газоны',
          description: 'Рулонный и посевной газон, хвойные, кустарники, крупномеры — полное озеленение участков под ключ.',
          link: 'Подробнее',
        },
      ],
    },
    about: {
      sectionLabel: 'Узнайте о нас',
      title: 'Почему выбирают нас',
      description: 'Мы создаём сады без переделок и разочарований. Проект → посадка → уход. Автополив, газон, крупномеры — всё под ключ в Алматы.',
      features: [
        {
          title: 'Проект → посадка → уход',
          description: 'Полный цикл работ от проектирования до посадки и дальнейшего ухода за вашим участком.',
        },
        {
          title: 'Автополив Hunter под ключ',
          description: 'Профессиональный монтаж систем автоматического полива Hunter — ваш сад всегда в порядке.',
        },
        {
          title: 'Мульча, камень, отсыпка',
          description: 'Декоративные элементы — мульча, декоративный камень и отсыпка для завершённого вида вашего участка.',
        },
      ],
      imageAlt: 'Наша работа',
    },
    whyUs: {
      sectionLabel: 'Почему мы',
      title: 'Почему владельцы участков выбирают Алматы Озеленение',
      reasons: [
        {
          number: '01',
          title: 'Сады без переделок',
          description: 'Мы создаём ландшафты, которые не нужно переделывать. Профессиональный подход с первого раза.',
        },
        {
          number: '02',
          title: 'Полный спектр услуг',
          description: 'Ландшафтный дизайн, автополив Hunter, газоны, хвойные, кустарники, крупномеры, мульча и благоустройство.',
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
      title: 'Нам доверяют владельцы участков',
      items: [
        {
          text: 'Компания Алматы Озеленение сделали потрясающую работу с нашим участком. Результат превзошёл все ожидания!',
          author: 'Анна К.',
          source: 'Google Отзыв',
        },
        {
          text: 'Профессиональный подход и внимание к каждой детали. Рекомендую всем, кто хочет идеальный ландшафт.',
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
      description: 'Подписывайтесь на наш Instagram для последних проектов и закулисья.',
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
      phone: '8 771 444 10 95',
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
      tagline: 'Сады без переделок и разочарований.',
      description: 'Ландшафтный дизайн, автополив Hunter, газоны и озеленение в Алматы',
      quickLinks: 'Быстрые ссылки',
      services: 'Услуги',
      contact: 'Контакты',
      address: 'г. Алматы, Казахстан',
      phone: '8 771 444 10 95',
      email: 'info@almaty-ozelenenie.kz',
      copyright: '© 2025 Алматы Озеленение. Все права защищены.',
    },
    aboutPage: {
      title: 'О компании',
      subtitle: 'Алматы Озеленение — ландшафтный дизайн, автоматический полив Hunter, газоны и озеленение участков под ключ в Алматы.',
      whoAreWe: 'Кто мы?',
      mainTitle: 'Надёжный партнёр по ландшафтному дизайну в Алматы',
      paragraphs: [
        'Алматы Озеленение — это компания по ландшафтному дизайну и благоустройству, которая создаёт сады без переделок и разочарований.',
        'Мы специализируемся на ландшафтном дизайне, системах автоматического полива Hunter, рулонных и посевных газонах, хвойных, кустарниках, крупномерах, мульче и декоративном камне.',
        'Для домовладельцев мы сосредоточены на создании идеального ландшафта с первого раза. Для владельцев бизнеса — надёжный и эффективный сервис.',
        'Проект → посадка → уход. Честность, внимание к деталям и качество работы — это не просто обещания, а наш стандарт.',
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
        mainDescription: 'От ландшафтного дизайна до автоматического полива Hunter и благоустройства — Алматы Озеленение создаёт решения для вашего участка, которые прослужат десятилетия.',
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
      title: 'Алматы\nОзеленение',
      subtitle: 'Ландшафттық дизайн • Автополив • Шөптер • Көгалдандыру',
      cta: 'Тегін кеңес',
      scroll: 'Төмен айналдырыңыз',
    },
    services: {
      sectionLabel: 'Біз не істейміз',
      title: 'Біздің қызметтер',
      items: [
        {
          title: 'Ландшафттық дизайн',
          description: 'Сіздің учаскеңіз үшін бірегей ландшафттық шешімдерді жобалау және жасау — қайта құрусыз және көңілсіздіксіз бақшалар.',
          link: 'Толығырақ',
        },
        {
          title: 'Hunter автоматты полив',
          description: 'Hunter автоматты полив жүйелерін толық орнату — артық еңбексіз сіздің учаскеңіздің сенімді поливі.',
          link: 'Толығырақ',
        },
        {
          title: 'Көгалдандыру және шөптер',
          description: 'Рулонды және себілген шөптер, қарағайлар, бұталар, ірі ағаштар — толық көгалдандыру.',
          link: 'Толығырақ',
        },
      ],
    },
    about: {
      sectionLabel: 'Біз туралы',
      title: 'Неліктен бізді таңдайды',
      description: 'Біз қайта құрусыз және көңілсіздіксіз бақшалар жасаймыз. Жоба → отырғызу → күтім. Автополив, шөптер, ірі ағаштар — Алматыда толық.',
      features: [
        {
          title: 'Жоба → отырғызу → күтім',
          description: 'Жобалаудан отырғызуға және одан әрі күтім жасауға дейінгі толық жұмыс циклі.',
        },
        {
          title: 'Hunter автополиві толық',
          description: 'Hunter автоматты полив жүйелерін кәсіби орнату — сіздің бақшаңыз әрдайым тәртіпті.',
        },
        {
          title: 'Мульча, тас, құм',
          description: 'Сіздің ускеңіздің аяқталған көрінісі үшін декоративті элементтер — мульча, декоративті тас және құм.',
        },
      ],
      imageAlt: 'Біздің жұмысымыз',
    },
    whyUs: {
      sectionLabel: 'Неліктен біз',
      title: 'Неліктен учаске иелері Алматы Озеленение-ды таңдайды',
      reasons: [
        {
          number: '01',
          title: 'Қайта құрусыз бақшалар',
          description: 'Біз қайта құруды қажет етпейтін ландшафттар жасаймыз. Бірінші реттен кәсіби тәсіл.',
        },
        {
          number: '02',
          title: 'Толық қызмет спектрі',
          description: 'Ландшафттық дизайн, Hunter автополиві, шөптер, қарағайлар, бұталар, ірі ағаштар, мульча және безендіру.',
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
      title: 'Бізге учаске иелері сенеді',
      items: [
        {
          text: 'Алматы Озеленение компаниясы біздің учаскемізбен керемет жұмыс жасады. Нәтиже барлық күтуден асып түсті!',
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
      description: 'Соңғы жобаларымыз үшін Instagram-да жазылыңыз.',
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
      phone: '8 771 444 10 95',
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
      tagline: 'Қайта құрусыз және көңілсіздіксіз бақшалар.',
      description: 'Ландшафттық дизайн, Hunter автополиві, шөптер және көгалдандыру Алматыда',
      quickLinks: 'Жылдам сілтемелер',
      services: 'Қызметтер',
      contact: 'Байланыс',
      address: 'Алматы қ., Қазақстан',
      phone: '8 771 444 10 95',
      email: 'info@almaty-ozelenenie.kz',
      copyright: '© 2025 Алматы Озеленение. Барлық құқықтар қорғалған.',
    },
    aboutPage: {
      title: 'Компания туралы',
      subtitle: 'Алматы Озеленение — Алматыда ландшафттық дизайн, Hunter автополиві, шөптер және толық көгалдандыру.',
      whoAreWe: 'Біз кімбіз?',
      mainTitle: 'Алматыдағы ландшафттық дизайн бойынша сенімді серіктес',
      paragraphs: [
        'Алматы Озеленение — бұл қайта құрусыз және көңілсіздіксіз бақшалар жасайтын ландшафттық дизайн компаниясы.',
        'Біз ландшафттық дизайн, Hunter автоматты полив жүйелері, рулонды және себілген шөптер, қарағайлар, бұталар, ірі ағаштар, мульча және декоративті таста маманданғанбыз.',
        'Үй иелері үшін біз бірінші реттен мінсіз ландшафт жасауға назар аударамыз.',
        'Жоба → отырғызу → күтім. Адалдық, мән-жайға назар аудару және сапалы жұмыс — бұл тек уәделер емес, біздің стандартымыз.',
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
        mainDescription: 'Ландшафттық дизайнерден Hunter автоматты поливіне және безендіруге дейін — Алматы Озеленение сіздің учаскеңіз үшін он жылдар бойы қызмет ететін шешімдер жасайды.',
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
      title: 'Almaty\nOzelenenie',
      subtitle: 'Landscape Design • Irrigation • Lawns • Landscaping',
      cta: 'Free Consultation',
      scroll: 'Scroll Down',
    },
    services: {
      sectionLabel: 'What We Do',
      title: 'Our Services',
      items: [
        {
          title: 'Landscape Design',
          description: 'Designing and creating unique landscape solutions for your property — gardens without rework and disappointment.',
          link: 'Learn More',
        },
        {
          title: 'Hunter Automatic Irrigation',
          description: 'Turnkey Hunter automatic irrigation systems — reliable watering for your property without extra hassle.',
          link: 'Learn More',
        },
        {
          title: 'Landscaping & Lawns',
          description: 'Rolling and seeded lawns, conifers, shrubs, large trees — complete property greening.',
          link: 'Learn More',
        },
      ],
    },
    about: {
      sectionLabel: 'About Us',
      title: 'Why Choose Us',
      description: 'We create gardens without rework and disappointment. Project → planting → care. Irrigation, lawns, large trees — turnkey in Almaty.',
      features: [
        {
          title: 'Project → Planting → Care',
          description: 'Full cycle of work from design to planting and further care for your property.',
        },
        {
          title: 'Hunter Irrigation Turnkey',
          description: 'Professional installation of Hunter automatic irrigation systems — your garden always in order.',
        },
        {
          title: 'Mulch, Stone, Backfill',
          description: 'Decorative elements — mulch, decorative stone and backfill for a finished look of your property.',
        },
      ],
      imageAlt: 'Our Work',
    },
    whyUs: {
      sectionLabel: 'Why Us',
      title: 'Why Property Owners Choose Almaty Ozelenenie',
      reasons: [
        {
          number: '01',
          title: 'Gardens Without Rework',
          description: 'We create landscapes that don\'t need to be redone. Professional approach from the first time.',
        },
        {
          number: '02',
          title: 'Full Service Range',
          description: 'Landscape design, Hunter irrigation, lawns, conifers, shrubs, large trees, mulch and beautification.',
        },
        {
          number: '03',
          title: 'Local Expertise',
          description: 'We know the climate and soil features of Almaty. We understand which plants suit your property.',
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
      title: 'Trusted by Property Owners',
      items: [
        {
          text: 'Almaty Ozelenenie did an amazing job with our property. The result exceeded all expectations!',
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
      description: 'Follow along on Instagram for our latest projects.',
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
      phone: '8 771 444 10 95',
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
      tagline: 'Gardens without rework and disappointment.',
      description: 'Landscape design, Hunter irrigation, lawns and landscaping in Almaty',
      quickLinks: 'Quick Links',
      services: 'Services',
      contact: 'Contact',
      address: 'Almaty, Kazakhstan',
      phone: '8 771 444 10 95',
      email: 'info@almaty-ozelenenie.kz',
      copyright: '© 2025 Almaty Ozelenenie. All rights reserved.',
    },
    aboutPage: {
      title: 'About Us',
      subtitle: 'Almaty Ozelenenie — landscape design, Hunter automatic irrigation, lawns and turnkey property greening in Almaty.',
      whoAreWe: 'Who Are We?',
      mainTitle: 'Your Trusted Landscape Design Partner in Almaty',
      paragraphs: [
        'Almaty Ozelenenie is a landscape design company that creates gardens without rework and disappointment.',
        'We specialize in landscape design, Hunter automatic irrigation systems, rolling and seeded lawns, conifers, shrubs, large trees, mulch and decorative stone.',
        'For homeowners, we focus on creating the perfect landscape from the first time. For business owners — reliable and efficient service.',
        'Project → planting → care. Integrity, attention to detail and quality work — these aren\'t just promises, they\'re our standard.',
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
        mainDescription: 'From landscape design to Hunter irrigation and beautification — Almaty Ozelenenie delivers solutions built to protect your property for decades.',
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
