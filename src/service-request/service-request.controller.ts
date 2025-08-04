import { Controller, Post, Body, Get } from '@nestjs/common';
import { ServiceRequestService } from './service-request.service';
import { CreateServiceRequestDto } from './dto/create-service-request.dto';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { EmailService } from '../email/email.service';

@ApiTags('Service Request')
@Controller('service-request')
export class ServiceRequestController {
  constructor(
    private readonly serviceRequestService: ServiceRequestService,
    private readonly emailService: EmailService
  ) {}

  @ApiOperation({ summary: 'Create customer service request' })
  @Post('create-service-request')
  createServiceRequest(@Body() createServiceRequestDto: CreateServiceRequestDto) {
    return this.serviceRequestService.createServiceRequest(createServiceRequestDto);
  }

  @ApiOperation({ summary: 'Test email functionality by sending a test email' })
  @Get('test-email')
  async testEmail(): Promise<{ message: string }> {
    try {
      await this.emailService.sendTestEmail();
      return { message: 'Test email sent successfully to yangacccorp@gmail.com' };
    } catch (error) {
      return { message: `Test email failed: ${error.message}` };
    }
  }
}
