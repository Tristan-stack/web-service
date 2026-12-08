import express from 'express';
import { z } from 'zod';
import { errorHandler, notFoundHandler } from './shared/errors/error-handler';

z.config(z.locales.fr());

export const app = express();

app.use(express.json());

// Routes /v1 : une ligne par module

app.use(notFoundHandler);
app.use(errorHandler);
