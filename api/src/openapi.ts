import { OpenAPIRegistry, OpenApiGeneratorV3 } from '@asteasolutions/zod-to-openapi';
import { z } from 'zod';
import { roomIdParamsSchema, roomPatchSchema, roomSchema } from './modules/rooms/rooms.schemas';

const RoomInput = roomSchema.meta({
  id: 'RoomInput',
  example: { number: '101', type: 'double', capacity: 2, basePrice: 9000 },
});

const RoomPatch = roomPatchSchema.meta({ id: 'RoomPatch', minProperties: 1, example: { basePrice: 16000 } });

const Room = roomSchema
  .extend({ id: z.uuid(), createdAt: z.iso.datetime(), updatedAt: z.iso.datetime() })
  .meta({
    id: 'Room',
    example: {
      id: '3f1c9a52-8d4e-4b7a-9c61-2e5d8f0a1b34',
      number: '101',
      type: 'double',
      capacity: 2,
      basePrice: 9000,
      createdAt: '2026-12-11T09:00:00.000Z',
      updatedAt: '2026-12-11T09:00:00.000Z',
    },
  });

const Problem = z
  .object({
    type: z.url(),
    title: z.string(),
    status: z.int(),
    detail: z.string(),
    instance: z.string(),
    errors: z.array(z.object({ field: z.string(), message: z.string() })).optional(),
  })
  .meta({ id: 'Problem' });

function problem(description: string, example: object) {
  return { description, content: { 'application/problem+json': { schema: Problem, example } } };
}

const badRequest = problem('Requête invalide', {
  type: 'https://api.example.com/errors/validation-error',
  title: 'Requête invalide',
  status: 400,
  detail: 'Un ou plusieurs champs sont invalides',
  instance: '/v1/rooms',
  errors: [{ field: 'capacity', message: 'Trop petit : nombre doit être >=1' }],
});

const notFound = problem('Chambre introuvable', {
  type: 'https://api.example.com/errors/resource-not-found',
  title: 'Ressource introuvable',
  status: 404,
  detail: 'Chambre 00000000-0000-4000-8000-000000000000 introuvable',
  instance: '/v1/rooms/00000000-0000-4000-8000-000000000000',
});

const conflict = problem('Numéro déjà utilisé', {
  type: 'https://api.example.com/errors/duplicate-resource',
  title: 'Ressource déjà existante',
  status: 409,
  detail: 'La chambre numéro 101 existe déjà',
  instance: '/v1/rooms',
});

const unprocessable = problem('Capacité supérieure au maximum du type', {
  type: 'https://api.example.com/errors/business-rule-violation',
  title: 'Règle métier non respectée',
  status: 422,
  detail: 'Une chambre single accueille au plus 1 personne(s), capacité demandée : 3',
  instance: '/v1/rooms',
});

function roomResponse(description: string) {
  return { description, content: { 'application/json': { schema: z.object({ data: Room }) } } };
}

const registry = new OpenAPIRegistry();

registry.registerPath({
  method: 'get',
  path: '/v1/rooms',
  operationId: 'listRooms',
  tags: ['rooms'],
  summary: 'Lister les chambres, triées par numéro',
  responses: {
    200: {
      description: 'Liste des chambres',
      content: { 'application/json': { schema: z.object({ data: z.array(Room), meta: z.object({ total: z.int() }) }) } },
    },
  },
});

registry.registerPath({
  method: 'post',
  path: '/v1/rooms',
  operationId: 'createRoom',
  tags: ['rooms'],
  summary: 'Créer une chambre',
  request: { body: { content: { 'application/json': { schema: RoomInput } } } },
  responses: {
    201: {
      ...roomResponse('Chambre créée'),
      headers: { Location: { description: 'URI de la chambre créée', schema: { type: 'string' } } },
    },
    400: badRequest,
    409: conflict,
    422: unprocessable,
  },
});

registry.registerPath({
  method: 'get',
  path: '/v1/rooms/{id}',
  operationId: 'getRoom',
  tags: ['rooms'],
  summary: 'Lire une chambre',
  request: { params: roomIdParamsSchema },
  responses: { 200: roomResponse('Chambre trouvée'), 400: badRequest, 404: notFound },
});

registry.registerPath({
  method: 'put',
  path: '/v1/rooms/{id}',
  operationId: 'replaceRoom',
  tags: ['rooms'],
  summary: 'Remplacer une chambre (tous les champs)',
  request: { params: roomIdParamsSchema, body: { content: { 'application/json': { schema: RoomInput } } } },
  responses: {
    200: roomResponse('Chambre remplacée'),
    400: badRequest,
    404: notFound,
    409: conflict,
    422: unprocessable,
  },
});

registry.registerPath({
  method: 'patch',
  path: '/v1/rooms/{id}',
  operationId: 'updateRoom',
  tags: ['rooms'],
  summary: 'Modifier une chambre (champs envoyés seulement)',
  request: { params: roomIdParamsSchema, body: { content: { 'application/json': { schema: RoomPatch } } } },
  responses: {
    200: roomResponse('Chambre modifiée'),
    400: badRequest,
    404: notFound,
    409: conflict,
    422: unprocessable,
  },
});

registry.registerPath({
  method: 'delete',
  path: '/v1/rooms/{id}',
  operationId: 'deleteRoom',
  tags: ['rooms'],
  summary: 'Supprimer une chambre',
  request: { params: roomIdParamsSchema },
  responses: { 204: { description: 'Chambre supprimée' }, 400: badRequest, 404: notFound },
});

export const openApiDocument = new OpenApiGeneratorV3(registry.definitions).generateDocument({
  openapi: '3.0.3',
  info: { title: 'API de réservation de chambres', version: '1.0.0' },
});
