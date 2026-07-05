import { useI18n } from '../i18n/I18nContext';

export function Process() {
  const { language } = useI18n();

  const steps = [
    {
      number: '01',
      title: language === 'ru' ? 'Бесплатная оценка' : language === 'kz' ? 'Тегін бағалау' : 'Free Inspection',
      description: language === 'ru'
        ? 'Мы оцениваем состояние вашего участка, выслушиваем пожелания и предоставляем честную оценку без обязательств.'
        : language === 'kz'
        ? 'Біз сіздің жер учаскеңіздің жай-күйін бағалап, тілектеріңізді тыңдап, міндетсіз шынайы баға ұсынамыз.'
        : 'We assess your property, listen to your wishes, and provide an honest estimate with no obligation.',
    },
    {
      number: '02',
      title: language === 'ru' ? 'Детальный план' : language === 'kz' ? 'Егжей-тегжейлі жоспар' : 'Detailed Estimate',
      description: language === 'ru'
        ? 'Прозрачное ценообразование с подробным планом работ. Никаких скрытых платежей — только честная смета.'
        : language === 'kz'
        ? 'Жұмыс жоспарымен мөлдір баға белгілеу. Жасырын төлемдерсіз — тек шынайы есеп.'
        : 'Transparent pricing with a clear scope of work. No hidden fees — just a fair quote.',
    },
    {
      number: '03',
      title: language === 'ru' ? 'Профессиональный монтаж' : language === 'kz' ? 'Кәсіби орнату' : 'Expert Installation',
      description: language === 'ru'
        ? 'Наша профессиональная команда выполняет каждую деталь с использованием качественных материалов и проверенных технологий.'
        : language === 'kz'
        ? 'Біздің кәсіби команда сапалы материалдар мен дәлелденеген технологияларды қолдана отырып, әрбір мән-жайды орындайды.'
        : 'Our professional crew handles every detail using premium materials and proven techniques.',
    },
    {
      number: '04',
      title: language === 'ru' ? 'Финальная проверка' : language === 'kz' ? 'Соңғы тексеру' : 'Final Walkthrough',
      description: language === 'ru'
        ? 'Мы не уходим, пока вы не будете удовлетворены. Полная проверка гарантирует соответствие нашим стандартам и вашим ожиданиям.'
        : language === 'kz'
        ? 'Сіз қанағаттанғанша кетпейміз. Толық тексеру біздің стандарттарымыз бен сіздің күтулеріңізге сәйкестігін қамтамасыз етеді.'
        : "We don't leave until you're satisfied. A complete walkthrough ensures everything meets our standards and yours.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm uppercase tracking-widest mb-4">
            {language === 'ru' ? 'Как мы работаем' : language === 'kz' ? 'Біз қалай жұмыс істейміз' : 'How We Work'}
          </p>
          <h2 className="font-heading text-4xl md:text-5xl text-primary tracking-wide uppercase">
            {language === 'ru' ? 'Наш процесс' : language === 'kz' ? 'Біздің процесс' : 'Our Process'}
          </h2>
          <p className="text-secondary mt-4 max-w-2xl mx-auto">
            {language === 'ru'
              ? 'От первого контакта до финальной проверки — мы делаем процесс максимально удобным.'
              : language === 'kz'
              ? 'Бірінші байланыстан соңғы тексеруге дейін — біз процесті мүмкіндігінше ыңғайлы етеміз.'
              : 'From first contact to final walkthrough, we make the experience seamless.'}
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-gray-200"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative text-center">
                {/* Step Number */}
                <div className="relative z-10 w-16 h-16 mx-auto mb-6 rounded-full bg-primary text-text-light flex items-center justify-center font-heading text-xl">
                  {step.number}
                </div>

                {/* Content */}
                <h3 className="font-heading text-lg text-primary tracking-wide mb-3 uppercase">
                  {step.title}
                </h3>
                <p className="text-secondary text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
