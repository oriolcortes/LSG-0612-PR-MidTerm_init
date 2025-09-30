import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

export default {
  // root: path.join(__dirname, 'src'),
  // build: {
  //   outDir: path.join(__dirname, 'dist'),
  // },
  // server: {
  //   host: true,
  //   port: process.env.VITE_PORT, // This is the port which we will use in our application
  // },
  // test: {
  //   environment: 'jsdom',
  //   setupFiles: './vitest.setup.js',
  //   include: [
  //     'tests/**/*.spec.{js,ts,jsx,tsx}',
  //   ],
  // },
  server: { port: 5173 },
  test: {
    environment: 'jsdom',
    setupFiles: './vitest.setup.js'
  }
};
