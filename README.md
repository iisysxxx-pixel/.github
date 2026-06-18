# Primer Design System Setup

Primer — это система дизайна GitHub, интегрированная в папку `.github`.

## 📦 Структура проекта

```
.github/
├── components/           # React компоненты
│   └── index.jsx        # Главный компонент
├── styles/
│   └── primer/
│       └── custom.css   # Кастомные стили
├── package.json         # Зависимости
├── webpack.config.js    # Конфигурация сборщика
├── .babelrc            # Babel конфигурация
├── index.html          # HTML точка входа
└── README.md           # Документация
```

## 🚀 Установка

```bash
# Установить зависимости
npm install

# Запустить в режиме разработки
npm run dev

# Собрать для продакшена
npm run build

# Запустить dev server
npm start
```

## 🎨 Использование Primer компонентов

```jsx
import { Button, Box, Text } from '@primer/react';
import '@primer/css';

export default function MyComponent() {
  return (
    <Box p={3}>
      <Text as="h1">Заголовок</Text>
      <Button variant="primary">Кнопка</Button>
    </Box>
  );
}
```

## 🎯 Компоненты Primer

- **Button** — кнопки
- **Box** — контейнеры и layout
- **Text** — текстовые элементы
- **Avatar** — аватары
- **Label** — метки
- **Badge** — значки
- И многое другое...

## 📖 Документация

- [Primer React docs](https://primer.style/react)
- [Primer CSS docs](https://primer.style/css)

## ✨ Кастомизация

Измените переменные в `/styles/primer/custom.css`:

```css
:root {
  --color-brand-primary: #your-color;
  --custom-border-radius: 8px;
}
```

## 📝 Лицензия

MIT
