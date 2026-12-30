import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter.js'; // NEW
import { requestLogger } from './common/middleware/request-logger.middleware.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // NEW. Every error in the app ends here.
  app.useGlobalFilters(new AllExceptionsFilter());

  // Pass the function, without (). It runs before everything else, so it
  // also sees requests that fail later, such as broken JSON or a wrong address.
  app.use(requestLogger);

  // Every route starts with /api/v1. So /users becomes /api/v1/users.
  app.setGlobalPrefix('api/v1');

  // You know this one. It checks every body against its DTO.
  // whitelist: true removes each field that the DTO does not have.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  // PORT comes from config.env. 8080 is used if it is not there.
  await app.listen(app.get(ConfigService).get<number>('PORT', 8080));
}
await bootstrap();