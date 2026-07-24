import { useState } from 'react';
import { useI18n } from '../i18n/I18nContext';
import { FadeUp } from './ScrollAnimation';

export function BeforeAfter() {
  const { language } = useI18n();
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setSliderPosition(Math.min(100, Math.max(0, x)));
  };

  const handleTouchStart = () => setIsDragging(true);

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.touches[0].clientX - rect.left) / rect.width) * 100;
    setSliderPosition(Math.min(100, Math.max(0, x)));
  };

  return (
    <section className="py-24 bg-primary overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeUp>
          <div className="text-center mb-16">
            <p className="text-accent text-sm uppercase tracking-widest mb-4">
              {language === 'ru' ? 'Трансформация' : language === 'kz' ? 'Трансформация' : 'Transformation'}
            </p>
            <h2 className="font-heading text-4xl md:text-5xl text-text-light tracking-wide uppercase">
              {language === 'ru' ? 'До и После' : language === 'kz' ? 'Дейін және кейін' : 'Before & After'}
            </h2>
            <p className="text-text-muted mt-4 max-w-2xl mx-auto">
              {language === 'ru'
                ? 'Посмотрите, как мы превращаем участки. Листайте ползунок, чтобы увидеть результат.'
                : language === 'kz'
                ? 'Біз жер учаскелерді қалай өзгертетінімізді көріңіз. Нәтижені көру үшін жылжытқышты сүйреңіз.'
                : 'See how we transform properties. Drag the slider to reveal the result.'}
            </p>
          </div>
        </FadeUp>

        {/* Main Before/After Slider */}
        <FadeUp delay={200}>
          <div
            className="relative w-full max-w-4xl mx-auto h-[500px] md:h-[600px] rounded-xl overflow-hidden cursor-ew-resize select-none shadow-2xl"
            style={{ touchAction: 'none' }}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseUp}
          >
            {/* After Image (Background - finished landscape) */}
            <div className="absolute inset-0">
              <img
                src="/images/projects/posle.jpg"
                alt="После"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Before Image (Clipped - construction site) */}
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                src="/images/projects/do.jpg"
                alt="До"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Slider Line */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-10 shadow-lg"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Slider Handle */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform">
                <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                </svg>
              </div>
            </div>

            {/* Labels */}
            <div className="absolute top-6 left-6 bg-primary/80 backdrop-blur-sm text-text-light px-5 py-2.5 rounded-full text-sm font-medium uppercase tracking-wider shadow-lg">
              {language === 'ru' ? 'До' : language === 'kz' ? 'Дейін' : 'Before'}
            </div>
            <div className="absolute top-6 right-6 bg-accent/90 backdrop-blur-sm text-text-light px-5 py-2.5 rounded-full text-sm font-medium uppercase tracking-wider shadow-lg">
              {language === 'ru' ? 'После' : language === 'kz' ? 'Кейін' : 'After'}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
