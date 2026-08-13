import { createApp } from './app.js';

const port = Number(process.env.PORT) || 4000;

createApp().listen(port, () => {
  console.log(`API Micro-Blog à l'écoute sur http://localhost:${port}`);
});
