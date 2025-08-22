// src/main.ts

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Swagger Konfiqurasiyasının başlanğıcı
  const config = new DocumentBuilder()
    .setTitle('My API Documentation') // Sənədləşdirmənin başlığı
    .setDescription('The description of the API') // API haqqında açıqlama
    .setVersion('1.0') // API versiyası
    .addTag('cats') // Endpointləri qruplaşdırmaq üçün etiket (tag)
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  
  // Swagger UI-ı '/api' yolunda aktivləşdiririk
  SwaggerModule.setup('api', app, document); 

  await app.listen(3000);
}
bootstrap();