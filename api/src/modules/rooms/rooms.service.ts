import { prisma } from '../../shared/prisma';
import { businessRuleViolation, duplicateResource, notFound } from '../../shared/errors/problem-error';
import type { Room, RoomType } from '../../generated/prisma/client';

export type RoomInput = Pick<Room, 'number' | 'type' | 'capacity' | 'basePrice'>;
export type RoomPatch = Partial<RoomInput>;

const MAX_CAPACITY: Record<RoomType, number> = { single: 1, double: 2, family: 4, suite: 4 };

function assertCapacityFitsType(type: RoomType, capacity: number) {
  if (capacity > MAX_CAPACITY[type]) {
    throw businessRuleViolation(
      `Une chambre ${type} accueille au plus ${MAX_CAPACITY[type]} personne(s), capacité demandée : ${capacity}`,
    );
  }
}

async function assertNumberIsFree(number: string, exceptId?: string) {
  const room = await prisma.room.findUnique({ where: { number } });
  if (room && room.id !== exceptId) {
    throw duplicateResource(`La chambre numéro ${number} existe déjà`);
  }
}

export async function listRooms() {
  return prisma.room.findMany({ orderBy: { number: 'asc' } });
}

export async function getRoom(id: string) {
  const room = await prisma.room.findUnique({ where: { id } });
  if (!room) throw notFound(`Chambre ${id} introuvable`);
  return room;
}

export async function createRoom(input: RoomInput) {
  assertCapacityFitsType(input.type, input.capacity);
  await assertNumberIsFree(input.number);
  return prisma.room.create({ data: input });
}

export async function replaceRoom(id: string, input: RoomInput) {
  await getRoom(id);
  assertCapacityFitsType(input.type, input.capacity);
  await assertNumberIsFree(input.number, id);
  return prisma.room.update({ where: { id }, data: input });
}

export async function updateRoom(id: string, patch: RoomPatch) {
  const current = await getRoom(id);
  assertCapacityFitsType(patch.type ?? current.type, patch.capacity ?? current.capacity);
  if (patch.number !== undefined) await assertNumberIsFree(patch.number, id);
  return prisma.room.update({ where: { id }, data: patch });
}

export async function deleteRoom(id: string) {
  await getRoom(id);
  await prisma.room.delete({ where: { id } });
}
