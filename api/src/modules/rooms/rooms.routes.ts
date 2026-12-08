import { Router } from 'express';
import * as controller from './rooms.controller';

export const roomsRouter = Router();

roomsRouter.get('/', controller.list);
roomsRouter.post('/', controller.create);
roomsRouter.get('/:id', controller.getOne);
roomsRouter.put('/:id', controller.replace);
roomsRouter.patch('/:id', controller.update);
roomsRouter.delete('/:id', controller.remove);
