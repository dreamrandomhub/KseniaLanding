# AIcademia — Академическая Методология AI

Лендинг-пейдж для методолога научной деятельности Ксении Кожа. Проект объединяет строгую академическую экспертизу с передовыми AI-инструментами.

Концепция дизайна: **«Академическая Синология»**. Сочетание европейской структуры и минимализма с эстетикой интеллектуального Востока (нефритовые оттенки, «рисовая бумага», много воздуха).

👉 **[Полный Дизайн-бук и Система стилей](./DESIGN_BOOK.md)**

---

## 🛠 Технологический стек

*   **Framework**: [Astro 5.16](https://astro.build) (Hybrid rendering ready)
*   **Routing**: Astro Client Router (View Transitions для бесшовной навигации)
*   **UI Library**: [React 19](https://react.dev) (Для интерактивных компонентов)
*   **Styling**: [Tailwind CSS 4](https://tailwindcss.com) + CSS Variables
*   **Typography**: [Google Fonts](https://fonts.google.com) (Merriweather, Noto Serif SC, Inter, JetBrains Mono)
*   **Icons**: [Lucide React](https://lucide.dev)
*   **Deploy**: Vercel Adapter

## 🚀 Как запустить проект

### Предварительные требования
*   Node.js 18+
*   npm

### Установка и запуск

1.  **Установка зависимостей:**
    ```bash
    npm install
    ```

2.  **Запуск локального сервера:**
    ```bash
    npm run dev
    ```
    Сайт будет доступен по адресу: `http://localhost:4321`

3.  **Сборка для продакшена:**
    ```bash
    npm run build
    ```

4.  **Проверка типов (TypeScript):**
    ```bash
    npx astro check
    ```

---

## 📂 Структура проекта

```text
/
├── public/                  # Статические файлы
│   └── images/
│       └── noise.png        # Текстура "рисовой бумаги"
├── scripts/                 
│   └── generate-noise.js    # Утилита генерации текстур
├── src/
│   ├── components/
│   │   ├── layout/          # Глобальные layout-компоненты
│   │   │   ├── Header.astro
│   │   │   └── Footer.astro
│   │   ├── products/        # Карточки продуктов и списки
│   │   │   └── ProductCard.astro
│   │   └── sections/        # Крупные секции лендинга
│   │       ├── HeroSection.astro
│   │       ├── AboutSection.astro
│   │       ├── ProductsSection.astro
│   │       ├── MethodologySection.astro
│   │       ├── LeadMagnetSection.astro
│   │       └── ContactsSection.astro
│   ├── config/
│   │   └── site.ts          # Глобальный конфиг (SEO, контакты)
│   ├── layouts/
│   │   └── MainLayout.astro # Основной HTML-шаблон с <head> и мета-тегами
│   ├── pages/               # Маршрутизация (File-based routing)
│   │   └── index.astro      # Главная страница
│   └── styles/
│       └── global.css       # Дизайн-система (TOKENS, Tailwind imports)
├── astro.config.mjs         # Конфигурация Astro
├── tailwind.config.mjs      # (встроено в v4 через CSS)
├── tsconfig.json            # Настройки TypeScript
├── DESIGN_BOOK.md           # Документация по дизайну
└── README.md                # Описание проекта
```

## 🎨 Особенности реализации

1.  **Шрифтовая пара**:
    *   **Merriweather**: Основной шрифт для заголовков (качественная кириллица).
    *   **Noto Serif SC**: Подключается только для китайских иероглифов (fallback).
    *   **JetBrains Mono**: Для технических терминов (RAG, SDE-SQL).

2.  **Эффект "Рисовой бумаги"**:
    *   Реализован через CSS `::before` на `body` с наложением полупрозрачной текстуры шума (`noise.png`).

3.  **Анимации**:
    *   Используются нативные CSS-переходы с `cubic-bezier(0.4, 0, 0.2, 1)`.
    *   `ClientRouter` обеспечивает плавный морфинг между страницами без полной перезагрузки.

---

## 📋 Статус разработки (MVP)

*   [x] Дизайн-система и верстка
*   [x] Основные секции лендинга
*   [x] Адаптивность (Mobile First)
*   [ ] Подключение реальных форм (API Routes)
*   [ ] Интеграция с Telegram-ботом
*   [ ] Подключение оплаты (после MVP)
