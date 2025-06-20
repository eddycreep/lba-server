import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000', 'http://localhost:3001', 'https://household-heroes.vercel.app', '*'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    credentials: true,
  });

  const config = new DocumentBuilder()
  .setTitle('HouseHold Heroes Program')
  .setDescription('HouseHold Heroes API Documentation with detailed endpoints and schemas')
  .setVersion('1.0')
  .addTag('Service Request', 'Endpoints for customers to submit requests for household services such as babysitting, yard cleaning, pet sitting, and house sitting.')
  .addTag('Applicants', 'Endpoints for individuals to apply for service provider roles by submitting personal information and CVs.')
  .build();

  const document = SwaggerModule.createDocument(app, config, {
    deepScanRoutes: true,
    operationIdFactory: (
      controllerKey: string,
      methodKey: string
    ) => methodKey,
  });

  SwaggerModule.setup('api', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      tagsSorter: 'alpha',
      operationsSorter: 'alpha',
      docExpansion: 'none',
      filter: true,
      showRequestDuration: true,
      showCommonExtensions: true,
    },
  });

  
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
