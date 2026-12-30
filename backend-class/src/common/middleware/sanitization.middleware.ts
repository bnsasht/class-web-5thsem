import { Injectable, NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';

@Injectable()
export class SanitizationMiddleware implements NestMiddleware {
  // Stored exactly as typed. If we changed < in a password, we would hash
  // another password than the one the user typed. That is safe, because no page
  // ever shows a password. Do not add fields that a page shows, like username:
  // a script in them would be saved as a script.
  private readonly skipFields = ['password'];

  // Nest calls use() for every request.
  use(req: Request, _res: Response, next: NextFunction) {
    if (req.body) {
      req.body = this.sanitize(req.body);
    }
    next();
  }

  // A body can hold objects inside objects, so this method calls itself.
  private sanitize(value: unknown, skipEscaping = false): unknown {
    // Text: turn < and > into harmless signs. A browser shows them, but does
    // not run them.
    if (typeof value === 'string') {
      return skipEscaping
        ? value
        : value.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    // An object or a list: go through every field.
    if (value && typeof value === 'object') {
      const obj = value as Record<string, unknown>;
      for (const key of Object.keys(obj)) {
        // $gt, $ne, $where are MongoDB commands. No honest form sends them.
        if (key.startsWith('$')) {
          delete obj[key];
          continue;
        }
        obj[key] = this.sanitize(
          obj[key],
          skipEscaping || this.skipFields.includes(key),
        );
      }
    }

    // Numbers, true, false and null have nothing to clean.
    return value;
  }
}