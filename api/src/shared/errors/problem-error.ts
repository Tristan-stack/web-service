export class ProblemError extends Error {
  constructor(
    public readonly status: number,
    public readonly type: string,
    public readonly title: string,
    public readonly detail?: string,
  ) {
    super(detail ?? title);
    this.name = 'ProblemError';
  }
}

export const notFound = (detail: string) =>
  new ProblemError(404, 'resource-not-found', 'Ressource introuvable', detail);

export const duplicateResource = (detail: string) =>
  new ProblemError(409, 'duplicate-resource', 'Ressource déjà existante', detail);

export const businessRuleViolation = (detail: string) =>
  new ProblemError(422, 'business-rule-violation', 'Règle métier non respectée', detail);
