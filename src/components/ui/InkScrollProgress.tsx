import { useEffect, useState } from 'react';

/**
 * InkScrollProgress - Компонент, рисующий след кисти при скролле.
 * Использует clip-path для надёжного раскрытия эффекта.
 */

export default function InkScrollProgress() {
    const [progress, setProgress] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollTop;
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

            if (windowHeight > 0) {
                const scroll = Math.min(totalScroll / windowHeight, 1);
                setProgress(scroll);
                setIsVisible(scroll > 0.01);
            }
        };

        // Инициализация при загрузке
        handleScroll();

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Процент раскрытия для clip-path (0% = скрыто, 100% = полностью видно)
    const clipPercent = progress * 100;

    return (
        <div
            className="fixed top-0 left-3 md:left-6 bottom-0 w-4 md:w-5 z-[60] pointer-events-none"
            style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.3s ease' }}
        >
            {/* Градиентная полоса туши, раскрывающаяся сверху вниз */}
            <div
                className="absolute inset-0 rounded-full"
                style={{
                    background: 'linear-gradient(180deg, #1a1a1a 0%, #2d2d2d 30%, #1a1a1a 70%, #0f0f0f 100%)',
                    clipPath: `inset(0 0 ${100 - clipPercent}% 0)`,
                    transition: 'clip-path 0.08s linear',
                    boxShadow: '0 0 8px rgba(0,0,0,0.3)',
                }}
            />

            {/* Эффект "мокрой" туши - блик */}
            <div
                className="absolute inset-0 rounded-full"
                style={{
                    background: 'linear-gradient(90deg, transparent 20%, rgba(255,255,255,0.15) 50%, transparent 80%)',
                    clipPath: `inset(0 0 ${100 - clipPercent}% 0)`,
                    transition: 'clip-path 0.08s linear',
                }}
            />

            {/* Кисть ("головка" линии), следующая за скроллом */}
            <div
                className="absolute left-1/2 -translate-x-1/2 w-5 h-5 md:w-6 md:h-6"
                style={{
                    top: `calc(${clipPercent}% - 10px)`,
                    opacity: progress > 0.98 ? 0 : 1,
                    transition: 'top 0.08s linear, opacity 0.2s ease',
                }}
            >
                {/* Капля туши */}
                <div
                    className="w-full h-full rounded-full"
                    style={{
                        background: 'radial-gradient(circle at 30% 30%, #3a3a3a, #0f0f0f 70%)',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.4), inset 0 1px 2px rgba(255,255,255,0.1)',
                    }}
                />
            </div>
        </div>
    );
}
