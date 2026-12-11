import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { z } from 'zod';
import { roomsRouter } from './modules/rooms/rooms.routes';
import { openApiDocument } from './openapi';
import { errorHandler, notFoundHandler } from './shared/errors/error-handler';

z.config(z.locales.fr());

export const app = express();

app.use(express.json());
app.get('/v1/openapi.json', (_req, res) => res.json(openApiDocument));
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openApiDocument));
app.use('/v1/rooms', roomsRouter);

app.use(notFoundHandler);
app.use(errorHandler);
