import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { ClsService } from 'nestjs-cls';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
// import { UUIDTypes } from 'uuid';
import { v4 as uuid } from 'uuid';
// import {NestFatify}

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(AppModule,
    new FastifyAdapter({
      logger: false,
      trustProxy: false,
      requestIdLogLabel: 'traceId',
      genReqId: () => `${uuid()}`
    })
  );
  // app.enableCors
  app.enableCors({
    origin: '*', // or specific domain
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'x-client-id', 'x-client-secret'],
  });
  
  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: false
    })
  );
  // we'll implement this later custom errors
  // const clsService = app.get(ClsService);
  // app.useGlobalInterceptors(new ErrorSIn)

  const swaggerConfig = new DocumentBuilder()
  .setTitle('Watch Tower APIs')
  .setDescription('Your APIs. Always in sight.')
  .setVersion('1.0')
  .addApiKey(
    {
      type: 'apiKey',
      name: 'x-client-id',
      in: 'header',
    },
    'x-client-id',
  )
  .addApiKey(
    {
      type: 'apiKey',
      name: 'x-client-secret',
      in: 'header',
    },
    'x-client-secret',
  )
  
.build();

const document = SwaggerModule.createDocument(app, swaggerConfig);
SwaggerModule.setup('apidocs', app, document);

app.enableShutdownHooks();

  await app.listen(3000);
}
bootstrap().catch((e) => {
  console.log(e);
})
