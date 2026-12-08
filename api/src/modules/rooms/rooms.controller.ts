import type { Request, Response } from 'express';
import { roomIdParamsSchema, roomPatchSchema, roomSchema } from './rooms.schemas';
import * as rooms from './rooms.service';

export async function list(_req: Request, res: Response) {
  const data = await rooms.listRooms();
  res.json({ data, meta: { total: data.length } });
}

export async function getOne(req: Request, res: Response) {
  const { id } = roomIdParamsSchema.parse(req.params);
  res.json({ data: await rooms.getRoom(id) });
}

export async function create(req: Request, res: Response) {
  const room = await rooms.createRoom(roomSchema.parse(req.body));
  res.status(201).location(`/v1/rooms/${room.id}`).json({ data: room });
}

export async function replace(req: Request, res: Response) {
  const { id } = roomIdParamsSchema.parse(req.params);
  res.json({ data: await rooms.replaceRoom(id, roomSchema.parse(req.body)) });
}

export async function update(req: Request, res: Response) {
  const { id } = roomIdParamsSchema.parse(req.params);
  res.json({ data: await rooms.updateRoom(id, roomPatchSchema.parse(req.body)) });
}

export async function remove(req: Request, res: Response) {
  const { id } = roomIdParamsSchema.parse(req.params);
  await rooms.deleteRoom(id);
  res.status(204).end();
}
