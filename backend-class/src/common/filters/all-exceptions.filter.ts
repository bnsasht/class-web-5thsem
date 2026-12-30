import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Response } from 'express';

// @Catch() with nothing inside means: catch everything.
// Every error leaves the API in one shape: { success: false, message }.
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    // Start with the worst case. The code below makes it better if it can.
    let status: number = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal Server Error';

    if (exception instanceof HttpException) {
      // 1. Nest made it, or you did: throw new BadRequestException('...').
      //    It knows its own status.
      status = exception.getStatus();
      const body = exception.getResponse();
      const raw =
        typeof body === 'string'
          ? body
          : ((body as any).message ?? exception.message);
      // ValidationPipe gives a list, one message for each broken rule.
      message = Array.isArray(raw) ? raw.join(', ') : raw;
    } else if (exception instanceof Error) {
      // 2. MongoDB or Mongoose made it.
      const err = exception as any;

      if (err.code === 11000) {
        // The unique index refused a second value. This happens when two
        // people register the same email at the same moment: both pass the
        // check in UsersService, and only MongoDB can stop the second one.
        status = HttpStatus.BAD_REQUEST;
        message = `${Object.keys(err.keyValue ?? {})[0] ?? 'Value'} already exists`;
      } else if (err.name === 'ValidationError') {
        // The schema refused the data.
        status = HttpStatus.BAD_REQUEST;
        message = Object.values(err.errors ?? {})
          .map((val: any) => val.message)
          .join(', ');
      } else if (err.name === 'CastError') {
        // For example an id that cannot be a MongoDB id.
        status = HttpStatus.NOT_FOUND;
        message = 'Resource not found';
      }
    }

    // 3. Nobody expected it. The details can hold passwords or addresses, so
    //    they go to the terminal. The client gets only the general message.
    if (status === HttpStatus.INTERNAL_SERVER_ERROR) {
      this.logger.error(
        exception instanceof Error ? exception.message : String(exception),
        exception instanceof Error ? exception.stack : undefined,
      );
    }

    response.status(status).json({ success: false, message });
  }
}