import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  // 1. Prefijo Global (Estándar de API)
  app.setGlobalPrefix('api/v1');

  // 2. Habilitar CORS
  app.enableCors();

  // 3. Validation pipe global reforzado
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true, // Permite que los tipos de los DTOs se conviertan automáticamente
      whitelist: true, // Elimina campos que no estén definidos en el DTO
      forbidNonWhitelisted: true, // Lanza error si envían campos extraños
    }),
  );

  // 4. Configurar Swagger
  const config = new DocumentBuilder()
    .setTitle('AndesFin API')
    .setDescription('Microservicio de microinversiones para AndesFin - Optimización de Capital')
    .setVersion('1.0')
    .addTag('usuarios', 'Gestión de perfiles de clientes')
    .addTag('simulaciones', 'Algoritmo de optimización de inversiones (Greedy)')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  // 5. Gestión del Puerto
  const port = process.env.PORT || 3000;
  await app.listen(port);

  logger.log(`🚀 AndesFin API corriendo en: http://localhost:${port}/api/v1`);
  logger.log(`📚 Swagger UI disponible en: http://localhost:${port}/api-docs`);
}

bootstrap();