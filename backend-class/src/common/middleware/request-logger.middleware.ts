import { Logger } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';

const logger = new Logger('HTTP');

// Middleware is a function with three things: the request, the response, and
// next(), which passes the request on.
export function requestLogger(req: Request, res: Response, next: NextFunction) {
  // 1. The request arrives: start a timer.
  const start = process.hrtime.bigint();

  // 2. Not now, but later, when the answer has been sent: write one line.
  //    Only then do we know the status and the time.
  res.on('finish', () => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    const line = `${req.method} ${req.originalUrl} ${res.statusCode} - ${ms.toFixed(1)}ms - ${req.ip}`;

    // Never log req.body: it holds passwords.
    if (res.statusCode >= 500) logger.error(line);
    else if (res.statusCode >= 400) logger.warn(line);
    else logger.log(line);
  });

  // 3. Let the request go on. Forget this and the client waits forever.
  next();
}