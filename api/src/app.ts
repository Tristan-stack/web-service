import express from 'express';
import { z } from 'zod';
import { roomsRouter } from './modules/rooms/rooms.routes';
import { errorHandler, notFoundHandler } from './shared/errors/error-handler';

z.config(z.locales.fr());

export const app = express();

app.use(express.json());
app.use('/v1/rooms', roomsRouter);

app.use(notFoundHandler);
app.use(errorHandler);
