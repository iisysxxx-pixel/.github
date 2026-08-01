import '@primer/css/dist/primer.css';
import { Button, Box, Text } from '@primer/react';
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/primer/custom.css';

export default function App() {
  return (
    <Box p={4} bg="canvas.default">
      <Text as="h1" fontSize="32px" fontWeight="bold" mb={3}>
        Добро пожаловать в Primer Design System
      </Text>
      <Box mb={3}>
        <Button variant="primary" className="custom-button">
          Primary Button
        </Button>
        {' '}
        <Button className="custom-button">Secondary Button</Button>
      </Box>
      <Text as="p" color="fg.muted">
        Primer — это система дизайна GitHub. Используйте эти компоненты для создания согласованного интерфейса.
      </Text>
      <Box mt={4} className="custom-card">
        <Text as="h2" className="custom-heading">
          О Primer
        </Text>
        <Text as="p">
          Primer включает React компоненты, CSS стили и иконки для быстрого развития.
        </Text>
      </Box>
    </Box>
  );
}

const rootElement = document.getElementById('root');

if (rootElement) {
  createRoot(rootElement).render(<App />);
}
