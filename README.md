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

# Запустить dev server на http://localhost:8787/
npm start

# Запустить Codex app-server на localhost:8788
npm run codex:app-server

# Подключить Codex TUI к локальному app-server
npm run codex:remote
```

## 🖥️ Локальный Codex app-server

Проект содержит npm-скрипты для запуска Codex app-server на локальном WebSocket-адресе:

```bash
npm run codex:app-server
```

Сервер будет слушать `ws://localhost:8788`. Чтобы подключить интерактивный Codex TUI к этому локальному серверу, используйте:

```bash
npm run codex:remote
```

## 🔐 OpenAI API key

Не добавляйте реальные API keys прямо в код, README или git history. Храните ключ только локально:

```bash
# Скопировать пример локального окружения
cp .env.example .env.local

# Затем откройте .env.local и замените OPENAI_API_KEY на ваш реальный ключ
```

Проверить, что ключ работает:

```bash
npm run openai:check
```

Команда читает `OPENAI_API_KEY` из переменной окружения, `.env.local` или `.env` и проверяет доступ к OpenAI API без сохранения ключа в репозитории.

## 🎨 Использование Primer компонентов

```jsx
import { Button, Box, Text } from '@primer/react';
import '@primer/css/dist/primer.css';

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
