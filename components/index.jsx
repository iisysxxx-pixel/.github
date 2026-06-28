import React from 'react';
import {createRoot} from 'react-dom/client';
import {BaseStyles, Box, Button, Heading, Label, Text, ThemeProvider} from '@primer/react';
import '@primer/css/dist/primer.css';
import '../styles/primer/custom.css';

function App() {
  return (
    <ThemeProvider colorMode="auto">
      <BaseStyles>
        <Box className="project-shell" p={4} bg="canvas.default">
          <Box className="custom-card hero-card" mb={4}>
            <Label variant="accent" mb={3}>Новый проект</Label>
            <Heading as="h1" className="custom-heading" sx={{fontSize: 5, mb: 3}}>
              Добро пожаловать в Primer Design System
            </Heading>
            <Text as="p" color="fg.muted" sx={{fontSize: 2, maxWidth: 720, mb: 4}}>
              Готовый React-проект с компонентами Primer, настроенной сборкой Webpack и базовыми стилями.
            </Text>
            <Box sx={{display: 'flex', gap: 2, flexWrap: 'wrap'}}>
              <Button variant="primary" className="custom-button">Начать работу</Button>
              <Button className="custom-button">Документация</Button>
            </Box>
          </Box>

          <Box className="features-grid">
            <Box className="custom-card">
              <Heading as="h2" sx={{fontSize: 3, mb: 2}}>React</Heading>
              <Text as="p" color="fg.muted">Компонентная структура готова для расширения интерфейса.</Text>
            </Box>
            <Box className="custom-card">
              <Heading as="h2" sx={{fontSize: 3, mb: 2}}>Primer</Heading>
              <Text as="p" color="fg.muted">Используются стили и UI-компоненты дизайн-системы GitHub.</Text>
            </Box>
            <Box className="custom-card">
              <Heading as="h2" sx={{fontSize: 3, mb: 2}}>Webpack</Heading>
              <Text as="p" color="fg.muted">Настроены dev-server, production-сборка и обработка CSS/JSX.</Text>
            </Box>
          </Box>
        </Box>
      </BaseStyles>
    </ThemeProvider>
  );
}

const rootElement = document.getElementById('root');

if (rootElement) {
  createRoot(rootElement).render(<App />);
}

export default App;
