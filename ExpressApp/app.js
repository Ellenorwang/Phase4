import express from 'express';
import mongoose from 'mongoose';
import { configDotenv } from 'dotenv';
import http from 'http';
import cors from 'cors';
import helmet from 'helmet';

import userRouter from './routes/user.js';
import fileRouter from './routes/file.js';
import commentRouter from './routes/comment.js';

configDotenv();

const app = express();
app.use(express.json());

// CORS
const corsOptions = {
  origin: 'http://localhost:5173',
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

/* -------- Security headers (before any routes) -------- */
app.disable('x-powered-by');
app.use(helmet.hidePoweredBy());
app.use(helmet.noSniff());
app.use(helmet.frameguard({ action: 'deny' }));
app.use(helmet.referrerPolicy({ policy: 'no-referrer' }));
app.use(
  helmet.contentSecurityPolicy({
    useDefaults: true,
    directives: {
      "default-src": ["'self'"],
      "script-src": ["'self'"],
      "style-src": ["'self'"],
      "img-src": ["'self'", "data:"],
      "connect-src": ["'self'"],
      "font-src": ["'self'"],
      "frame-ancestors": ["'none'"],
      "form-action": ["'self'"],
    },
  })
);

// Force CSP on all responses (incl. 404)
const CSP_VALUE = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "connect-src 'self'",
  "font-src 'self'",
  "frame-ancestors 'none'",
  "form-action 'self'",
].join('; ');
app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', CSP_VALUE);
  next();
});

// Block hidden dotfiles if ever served
app.use((req, res, next) => {
  if (/\/\.[^/]/.test(req.path)) return res.status(403).send('Forbidden');
  next();
});
/* ----------------------------------------------------- */

// Health/landing (now with security headers)
app.get('/', (_req, res) => res.send('API is running'));
app.get('/health', (_req, res) => res.send('OK'));

// If no sitemap, return 204
app.get('/sitemap.xml', (req, res) => {
  res.type('application/xml');
  res.status(204).send();
});

// Business routes
app.use('/user', userRouter);
app.use('/file', fileRouter);
app.use('/comment', commentRouter);

// Fallback 404 (also with CSP)
app.use((req, res) => {
  res.setHeader('Content-Security-Policy', CSP_VALUE);
  res.status(404).send('Not Found');
});

const server = http.createServer(app);

const mongoUrl = `${process.env.DB_URL}/${process.env.DATABASE_NAME}`;
const port = process.env.SERVER_PORT ? Number(process.env.SERVER_PORT) : 3000;

console.log(mongoUrl);

mongoose
  .connect(mongoUrl)
  .then(() => {
    server.listen(port, () => {
      console.log(`server started at port ${port}`);
    });
  })
  .catch((err) => {
    console.log(`ERROR: ${err}`);
  });
