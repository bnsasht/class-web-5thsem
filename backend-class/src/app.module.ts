import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { SanitizationMiddleware } from './common/middleware/sanitization.middleware.js'; // NEW
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [
    // Reads the file once, when the app starts.
    // isGlobal: every module can use ConfigService without importing this again.
    ConfigModule.forRoot({
      envFilePath: './config/config.env',
      isGlobal: true,
    }),

    // forRootAsync, not forRoot: the address is in the file, so Nest
    // loads ConfigService first and then calls useFactory.
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        // get        gives undefined when the setting is missing
        // getOrThrow stops the app and names the missing setting
        // A stopped app is better than an app that uses the wrong database.
        uri: configService.getOrThrow<string>('LOCAL_DATABASE_URI'),
      }),
    }),

    UsersModule,
    AuthModule,
    // Do you have more modules, like MyFeatureModule? Keep them here, and keep
    // their import lines at the top.
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  // NEW. Nest calls configure() when it starts.
  // '{*splat}' means every route. Do not write '/api/v1/*' here: Nest adds the
  // prefix from main.ts by itself, so that would match nothing.
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(SanitizationMiddleware).forRoutes('{*splat}');
  }
}