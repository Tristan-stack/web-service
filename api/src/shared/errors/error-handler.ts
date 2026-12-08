import type { ErrorRequestHandler, RequestHandler } from 'express';
import { ZodError } from 'zod';
import { Prisma } from '../../generated/prisma/client';
import { notFound, ProblemError } from './problem-error';

const ERROR_TYPE_BASE = 'https://api.example.com/errors/';

type FieldError = { field: string; message: string };

export const notFoundHandler: RequestHandler = (req) => {
  throw notFound(`Aucune route ${req.method} ${req.path}`);
};

export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  let problem: ProblemError;
  let errors: FieldError[] | undefined;

  if (err instanceof ZodError) {
    problem = new ProblemError(400, 'validation-error', 'Requête invalide', 'Un ou plusieurs champs sont invalides');
    errors = err.issues.map((issue) => ({
      field: issue.path.map(String).join('.') || 'body',
      message: issue.message,
    }));
  } else if (err?.type === 'entity.parse.failed') {
    problem = new ProblemError(400, 'validation-error', 'Requête invalide', "Le corps de la requête n'est pas un JSON valide");
  } else if (err instanceof ProblemError) {
    problem = err;
  } else if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
    problem = new ProblemError(409, 'duplicate-resource', 'Ressource déjà existante', 'Une ressource avec cette valeur existe déjà');
  } else {
    console.error(err);
    problem = new ProblemError(500, 'internal-error', 'Erreur interne du serveur', 'Une erreur inattendue est survenue');
  }

  res
    .status(problem.status)
    .type('application/problem+json')
    .json({
      type: ERROR_TYPE_BASE + problem.type,
      title: problem.title,
      status: problem.status,
      detail: problem.detail,
      instance: req.originalUrl,
      errors,
    });
};
