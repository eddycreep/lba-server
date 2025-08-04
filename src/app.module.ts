import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ServiceRequestModule } from './service-request/service-request.module';
import { ApplicantsModule } from './applicants/applicants.module';
import { EmailModule } from './email/email.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Applicant } from './applicants/entities/applicant.entity';
import { ServiceRequest } from './service-request/entities/service-request.entity';

const DEFAULT_DATABASE_PORT: number = 3306;

const databasePort: number = process.env.DATABASE_PORT
  ? Number(process.env.DATABASE_PORT)
  : DEFAULT_DATABASE_PORT;

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DATABASE_HOST,
      // port: +process.env.DATABASE_PORT,
      port: databasePort,
      username: process.env.DATABASE_USER,
      password: process.env.DATABASE_PASSWORD,
      database: process.env.DATABASE_NAME,
      entities: [Applicant, ServiceRequest],
      synchronize: false,
      retryAttempts: 100,
      retryDelay: 2000,
      extra: {
        connectionLimit: 100000,
      },
    }),

    ServiceRequestModule, 
    ApplicantsModule,
    EmailModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
