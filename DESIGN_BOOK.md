# AIcademia — Design Book

## 1. Концепция: «Академическая Синология»

**Философия дизайна:**
Сочетание строгой европейской академичности с утончённой эстетикой китайской каллиграфии и философии. Не «драконы и красный» — а *интеллектуальный Восток*: пустота как элемент композиции, баланс, ритм.

**Ключевые принципы:**
- **空白 (Kōngbái)** — "пустое белое" — много воздуха, дышащие отступы
- **意境 (Yìjìng)** — "настроение/атмосфера" — создаём ощущение, а не кричим
- **文人 (Wénrén)** — эстетика учёного-литератора — сдержанная элегантность

---

## 2. Цветовая палитра

### Основные цвета

| Название | HEX | HSL | Применение |
|----------|-----|-----|------------|
| **Jade Deep** (нефрит) | `#0d5c5c` | 180° 75% 21% | Основной брендовый, заголовки, акценты |
| **Jade Light** | `#14b8a6` | 174° 77% 40% | Hover-состояния, градиенты |
| **Jade Mist** | `#ccfbf1` | 166° 76% 89% | Фоны секций, карточки |

### Акцентные цвета

| Название | HEX | HSL | Применение |
|----------|-----|-----|------------|
| **Vermillion Gold** | `#c2883a` | 40° 55% 49% | CTA-кнопки, выделение цены, бейджи |
| **Cinnabar** | `#b45309` | 28° 92% 37% | Активные состояния, иконки |

### Нейтральные

| Название | HEX | HSL | Применение |
|----------|-----|-----|------------|
| **Ink Black** | `#1a1a1a` | 0° 0% 10% | Основной текст |
| **Graphite** | `#374151` | 218° 17% 27% | Вторичный текст |
| **Paper White** | `#faf9f7` | 40° 20% 97% | Основной фон (тёплый белый) |
| **Rice Paper** | `#f5f3ef` | 36° 21% 95% | Альтернативный фон секций |

### Градиенты

```css
/* Основной градиент — туманные горы */
--gradient-mist: linear-gradient(135deg, #0d5c5c 0%, #14b8a6 50%, #ccfbf1 100%);

/* Акцентный градиент — рассвет */
--gradient-sunrise: linear-gradient(135deg, #c2883a 0%, #b45309 100%);

/* Фоновый градиент — рисовая бумага */
--gradient-paper: linear-gradient(180deg, #faf9f7 0%, #f5f3ef 100%);
```

### Текстурность (Noise/Grain Overlay)

Для премиального эффекта "рисовой бумаги" добавляем едва заметный шум:

```css
body::before {
  content: '';
  position: fixed;
  inset: 0;
  background: url('/images/noise.png');
  opacity: 0.03; /* еле заметно */
  pointer-events: none;
  z-index: 9999;
}
```

Текстура noise.png генерируется на этапе сборки или добавляется вручную (128x128px, grayscale noise).

---

## 3. Типографика

### Шрифты

**Заголовки:** `Merriweather` (кириллица) + `Noto Serif SC` (иероглифы)
- Font-stack: `'Merriweather', 'Noto Serif SC', Georgia, serif`
- Характер: антиква с засечками, классическая, статусная
- Примечание: браузер использует Merriweather для кириллицы/латиницы, Noto Serif SC подхватывает только иероглифы (空白, 文人 и т.д.)

**Основной текст:** `Inter`
- Fallback: `system-ui`, `sans-serif`
- Характер: чистый, современный, читаемый

**Акцентный (для бейджей, меток):** `JetBrains Mono`
- Использование: технические термины (RAG, SDE-SQL), цены

### Масштаб

```css
/* Desktop */
--text-xs: 0.75rem;    /* 12px — мелкие метки */
--text-sm: 0.875rem;   /* 14px — подписи */
--text-base: 1rem;     /* 16px — основной текст */
--text-lg: 1.125rem;   /* 18px — lead параграфы */
--text-xl: 1.25rem;    /* 20px — подзаголовки */
--text-2xl: 1.5rem;    /* 24px — H3 */
--text-3xl: 1.875rem;  /* 30px — H2 */
--text-4xl: 2.25rem;   /* 36px — H1 секций */
--text-5xl: 3rem;      /* 48px — Hero заголовок */
--text-6xl: 3.75rem;   /* 60px — Hero desktop */

/* Line heights */
--leading-tight: 1.2;
--leading-normal: 1.5;
--leading-relaxed: 1.75;

/* Letter spacing */
--tracking-tight: -0.02em;   /* заголовки */
--tracking-normal: 0;
--tracking-wide: 0.05em;     /* капслок, бейджи */
```

---

## 4. Пространство и сетка

### Принцип 空白 (пустота)

Отступы должны быть **щедрыми**. Пустое пространство — это не "пустота", а часть композиции.

### Spacing Scale (по модулю 4px)

```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-20: 5rem;     /* 80px */
--space-24: 6rem;     /* 96px */
--space-32: 8rem;     /* 128px */
```

### Секции

```css
/* Вертикальные отступы секций */
--section-padding-mobile: var(--space-16);  /* 64px */
--section-padding-desktop: var(--space-24); /* 96px */

/* Контейнер */
--container-max: 1200px;
--container-padding: var(--space-6);
```

### Сетка продуктов

- Desktop: 3 колонки, gap 32px
- Tablet: 2 колонки (центральный продукт сверху)
- Mobile: 1 колонка (порядок: центральный → левый → правый)

---

## 5. Компоненты UI

### Кнопки

#### Primary (CTA)
```css
.button-primary {
  background: var(--vermillion-gold);
  color: white;
  padding: var(--space-4) var(--space-8);
  border-radius: 2px; /* почти квадратные — строгость */
  font-weight: 500;
  letter-spacing: var(--tracking-wide);
  transition: all 0.3s ease;
  box-shadow: 0 4px 14px rgba(194, 136, 58, 0.3);
}

.button-primary:hover {
  background: var(--cinnabar);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(194, 136, 58, 0.4);
}
```

#### Secondary
```css
.button-secondary {
  background: transparent;
  color: var(--jade-deep);
  border: 1px solid var(--jade-deep);
  padding: var(--space-4) var(--space-8);
  border-radius: 2px;
}

.button-secondary:hover {
  background: var(--jade-mist);
}
```

### Карточки продуктов

```css
.product-card {
  background: white;
  border: 1px solid rgba(13, 92, 92, 0.1);
  padding: var(--space-8);
  position: relative;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Акцентная карточка (центральная) */
.product-card--featured {
  border-color: var(--jade-deep);
  box-shadow: 
    0 25px 50px -12px rgba(13, 92, 92, 0.15),
    0 0 0 1px var(--jade-deep);
  transform: scale(1.02);
}

.product-card--featured::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--gradient-sunrise);
}

.product-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 25px 50px -12px rgba(13, 92, 92, 0.2);
}
```

### Бейджи / Теги компетенций

```css
.badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  background: var(--jade-mist);
  color: var(--jade-deep);
  font-family: 'JetBrains Mono', monospace;
  font-size: var(--text-xs);
  letter-spacing: var(--tracking-wide);
  border-radius: 2px;
}
```

---

## 6. Иконография и декор

### Стиль иконок

- **Линейные (stroke)**, не заливные
- Толщина линии: 1.5px
- Углы: скруглённые, но минимально
- Источник: Lucide Icons или custom SVG

### Декоративные элементы

**Вдохновение:** китайская каллиграфия, ink wash painting

1. **Разделители секций:**
   - Тонкая горизонтальная линия с "размытием" по краям (как мазок кисти)
   
2. **Фоновые паттерны:**
   - Геометрические узоры в стиле 窗花 (оконных решёток) — тонкие линии, opacity 5%
   - Абстрактные ink-blots (чернильные пятна) для акцентов

3. **Цитатные блоки:**
   - Вертикальная линия слева (в китайской традиции текст был вертикальным)
   - Или стилизованные 「」 (угловые скобки)

### Изображения

**Стилистика:**
- Минималистичные иллюстрации в стиле ink wash / sumi-e
- Абстрактные схемы нейронных сетей, стилизованные под китайскую гравюру
- Фотографии: книги, рукописи, свитки — в приглушённых тонах

**Hero-изображение (placeholder):**
- Абстрактная композиция: нейронная сеть + мазки туши
- Или геометрия из китайских оконных решёток с gradient overlay

---

## 7. Анимации и микровзаимодействия

### Принципы

- **Сдержанность** — академический сайт, не игровой
- **Плавность** — ease-out, cubic-bezier(0.4, 0, 0.2, 1)
- **Целесообразность** — анимация подчёркивает действие, не отвлекает

### Timing

```css
--duration-fast: 150ms;
--duration-normal: 300ms;
--duration-slow: 500ms;
--easing-default: cubic-bezier(0.4, 0, 0.2, 1);
--easing-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
```

### Конкретные анимации

1. **Page Transitions (Astro View Transitions):**
   - Fade + subtle slide up (opacity + translateY)
   - Duration: 300ms

2. **Scroll-triggered reveals:**
   - Секции появляются снизу (translateY: 20px → 0)
   - Stagger для элементов списка

3. **Hover на карточках:**
   - translateY(-8px) + shadow increase
   - Duration: 400ms

4. **CTA Button:**
   - Hover: translateY(-2px) + shadow glow
   - Click: scale(0.98)

5. **Hero headline:**
   - Постепенное появление по словам (stagger)
   - Или: typing effect для подзаголовка

---

## 8. Адаптивность

### Breakpoints

```css
--breakpoint-sm: 640px;   /* Mobile landscape */
--breakpoint-md: 768px;   /* Tablet */
--breakpoint-lg: 1024px;  /* Desktop */
--breakpoint-xl: 1280px;  /* Large desktop */
```

### Mobile-first подход

- Base: mobile (< 640px)
- Прогрессивное расширение для больших экранов

### Специфика

| Элемент | Mobile | Desktop |
|---------|--------|---------|
| Hero заголовок | 36px, 2 строки | 60px, 1-2 строки |
| Сетка продуктов | 1 col | 3 col |
| Отступы секций | 64px | 96px |
| Навигация | Hamburger menu | Inline links |

---

## 9. Tone of Voice (текстовый стиль)

### Характеристики

- **Спокойный** — не кричащий, не продающий агрессивно
- **Уверенный** — экспертность, не оправдывающийся
- **Профессиональный** — терминология уместна, но не перегружено

### Примеры

❌ «УСПЕЙ ЗАПИСАТЬСЯ! ОСТАЛОСЬ 3 МЕСТА!»  
✅ «Ближайший поток стартует 15 января. 12 мест.»

❌ «Я научу вас зарабатывать с помощью ИИ!»  
✅ «Методы, которые помогают исследователям освободить время для главного.»

---

## 10. Референсы

### Визуальные

- [Stripe](https://stripe.com) — чистота, воздух, микроанимации
- [Linear](https://linear.app) — технологичность + элегантность
- [Notion](https://notion.so) — академичность, простота
- [The Browser Company (Arc)](https://arc.net) — свежий подход к premium

### Китайская эстетика

- Каллиграфия 王羲之 (Ван Сичжи)
- Ink wash paintings (水墨画)
- Минимализм 宋代 (эпохи Сун)

---

## 11. Чеклист качества

Перед релизом каждой страницы проверить:

- [ ] Достаточно ли воздуха между элементами?
- [ ] Иерархия заголовков читается с первого взгляда?
- [ ] CTA-кнопки выделяются, но не кричат?
- [ ] Анимации плавные и не мешают?
- [ ] Мобильная версия не "сжатая", а адаптированная?
- [ ] Шрифты загружены и отображаются корректно?
- [ ] Цвета соответствуют палитре?
