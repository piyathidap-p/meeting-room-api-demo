export class AppError extends Error {
  readonly statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

export const notFound = (what: string) => new AppError(404, `${what} not found`);
export const invalid = (reason: string) => new AppError(400, reason);
export const conflict = (reason: string) => new AppError(409, reason);
export const forbidden = (reason: string) => new AppError(403, reason);
