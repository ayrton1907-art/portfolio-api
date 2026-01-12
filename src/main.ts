import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Allow requests from the frontend (different port)
  app.enableCors({ origin: true });

  // Run API on a different port than the frontend
  await app.listen(3001);
}
bootstrap();
