import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Allow the frontend dev server (Vite) to call the API during development
  app.enableCors({ origin: 'http://localhost:5173' });

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  // Friendly log so the combined script output is clearer
  // eslint-disable-next-line no-console
  console.log(`NestJS listening on http://localhost:${port}`);
}

bootstrap();
