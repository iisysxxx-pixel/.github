import React, {useMemo, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {
  BaseStyles,
  Box,
  Button,
  FormControl,
  Heading,
  Label,
  Select,
  Text,
  TextInput,
  ThemeProvider,
} from '@primer/react';
import '@primer/css/dist/primer.css';
import '../styles/primer/custom.css';

const templates = {
  dashboard: {
    title: 'Панель управления',
    description: 'GUI для управления задачами, метриками и быстрыми действиями проекта.',
  },
  portfolio: {
    title: 'Портфолио',
    description: 'Визуальная страница для презентации работ, навыков и контактов.',
  },
  shop: {
    title: 'Мини-магазин',
    description: 'Интерфейс каталога товаров с карточками, ценами и действиями пользователя.',
  },
};

function App() {
  const [projectName, setProjectName] = useState('Мой GUI проект');
  const [template, setTemplate] = useState('dashboard');

  const currentTemplate = templates[template];
  const previewCards = useMemo(
    () => [
      {label: 'Компоненты', value: '12', tone: 'accent'},
      {label: 'Страницы', value: '4', tone: 'success'},
      {label: 'Готовность', value: '85%', tone: 'attention'},
    ],
    [],
  );

  return (
    <ThemeProvider colorMode="auto">
      <BaseStyles>
        <main className="project-shell">
          <Box className="custom-card hero-card" mb={4}>
            <Label variant="accent" mb={3}>GUI проект</Label>
            <Heading as="h1" className="custom-heading" sx={{fontSize: 5, mb: 3}}>
              {projectName}
            </Heading>
            <Text as="p" color="fg.muted" sx={{fontSize: 2, maxWidth: 760, mb: 4}}>
              Готовый React-интерфейс с визуальной панелью, формой настроек и интерактивным предпросмотром.
            </Text>
            <Box sx={{display: 'flex', gap: 2, flexWrap: 'wrap'}}>
              <Button variant="primary" className="custom-button">Открыть GUI</Button>
              <Button className="custom-button">Настроить проект</Button>
            </Box>
          </Box>

          <Box className="gui-layout">
            <Box className="custom-card settings-panel">
              <Heading as="h2" sx={{fontSize: 3, mb: 3}}>Настройки GUI</Heading>
              <Box className="form-stack">
                <FormControl>
                  <FormControl.Label>Название проекта</FormControl.Label>
                  <TextInput
                    block
                    value={projectName}
                    onChange={(event) => setProjectName(event.target.value)}
                    placeholder="Введите название"
                  />
                </FormControl>

                <FormControl>
                  <FormControl.Label>Шаблон интерфейса</FormControl.Label>
                  <Select block value={template} onChange={(event) => setTemplate(event.target.value)}>
                    <Select.Option value="dashboard">Панель управления</Select.Option>
                    <Select.Option value="portfolio">Портфолио</Select.Option>
                    <Select.Option value="shop">Мини-магазин</Select.Option>
                  </Select>
                </FormControl>
              </Box>
            </Box>

            <Box className="custom-card preview-panel">
              <Box className="preview-header">
                <Box>
                  <Label variant="success" mb={2}>Live preview</Label>
                  <Heading as="h2" sx={{fontSize: 4, mb: 2}}>{currentTemplate.title}</Heading>
                  <Text as="p" color="fg.muted">{currentTemplate.description}</Text>
                </Box>
                <Button size="small" variant="invisible">⋯</Button>
              </Box>

              <Box className="stats-grid" mt={4}>
                {previewCards.map((card) => (
                  <Box className="stat-card" key={card.label}>
                    <Label variant={card.tone}>{card.label}</Label>
                    <Text as="strong" className="stat-value">{card.value}</Text>
                  </Box>
                ))}
              </Box>

              <Box className="activity-list" mt={4}>
                <Box className="activity-item">
                  <span className="activity-dot" />
                  <Text>Создан визуальный макет приложения</Text>
                </Box>
                <Box className="activity-item">
                  <span className="activity-dot" />
                  <Text>Добавлены GUI-настройки проекта</Text>
                </Box>
                <Box className="activity-item">
                  <span className="activity-dot" />
                  <Text>Подключены Primer React компоненты</Text>
                </Box>
              </Box>
            </Box>
          </Box>
        </main>
      </BaseStyles>
    </ThemeProvider>
  );
}

const rootElement = document.getElementById('root');

if (rootElement) {
  createRoot(rootElement).render(<App />);
}

export default App;
