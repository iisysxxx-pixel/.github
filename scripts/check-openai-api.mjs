import { existsSync, readFileSync } from 'node:fs';

const ENV_FILES = ['.env.local', '.env'];

function loadLocalEnv() {
  for (const file of ENV_FILES) {
    if (!existsSync(file)) {
      continue;
    }

    const lines = readFileSync(file, 'utf8').split(/\r?\n/);

    for (const line of lines) {
      const trimmed = line.trim();

      if (!trimmed || trimmed.startsWith('#') || !trimmed.includes('=')) {
        continue;
      }

      const [key, ...valueParts] = trimmed.split('=');
      const value = valueParts.join('=').trim().replace(/^['"]|['"]$/g, '');

      if (!process.env[key]) {
        process.env[key] = value;
      }
    }
  }
}

loadLocalEnv();

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  console.error('Missing OPENAI_API_KEY. Copy .env.example to .env.local and add your key.');
  process.exit(1);
}

if (!apiKey.startsWith('sk-')) {
  console.error('OPENAI_API_KEY does not look like an OpenAI API key.');
  process.exit(1);
}

const response = await fetch('https://api.openai.com/v1/models', {
  headers: {
    Authorization: `Bearer ${apiKey}`,
  },
});

if (!response.ok) {
  const body = await response.text();
  console.error(`OpenAI API check failed: ${response.status} ${response.statusText}`);
  console.error(body);
  process.exit(1);
}

const payload = await response.json();
const count = Array.isArray(payload.data) ? payload.data.length : 0;

console.log(`OpenAI API key works. Accessible models: ${count}.`);
