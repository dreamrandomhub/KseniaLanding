// Конфигурация сайта AIcademia
export const siteConfig = {
    name: 'AIcademia',
    title: 'AIcademia | Методология AI в научной деятельности',
    description: 'Помогаю исследователям и академическим институциям внедрять AI-инструменты для кратного роста продуктивности. Этично. Безопасно. Профессионально.',
    author: 'Ксения Кожа',
    authorTitle: 'к.ф.н., научный сотрудник ИВ РАН',
    url: 'https://aicademia.ru', // Заменить после получения домена

    // Контакты
    contacts: {
        email: 'ksenia@aicademia.ru', // Заменить
        telegram: {
            channel: 'https://t.me/aicademia', // Заменить
            personal: 'https://t.me/ksenia_kozha', // Заменить
        },
    },

    // Социальные сети
    social: {
        telegram: 'https://t.me/aicademia',
    },

    // SEO
    seo: {
        ogImage: '/images/og-image.jpg',
        twitterCard: 'summary_large_image',
    },

    // Юридическая информация
    legal: {
        type: 'Самозанятый', // или 'ИП'
        inn: '', // Заполнить
    },
} as const;

// Типы для TypeScript
export type SiteConfig = typeof siteConfig;
