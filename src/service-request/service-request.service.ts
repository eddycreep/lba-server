import { Injectable, NotFoundException, Logger} from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from "@nestjs/typeorm";
import { CreateServiceRequestDto } from './dto/create-service-request.dto';
import { ServiceRequest } from './entities/service-request.entity';
import { EmailService } from '../email/email.service';

@Injectable()
export class ServiceRequestService {
  	private readonly logger = new Logger(ServiceRequestService.name);

  	constructor(
		@InjectRepository(ServiceRequest) private readonly serviceRequestRepository: Repository<ServiceRequest>,
		private readonly emailService: EmailService
	) {}

	async createServiceRequest(createServiceRequestDto: CreateServiceRequestDto): Promise<{ message: string }> {
		try {
			// Save the service request to the database
			const serviceRequest = await this.serviceRequestRepository.save(createServiceRequestDto);

			if (!serviceRequest) {
				throw new NotFoundException(process.env.NOT_FOUND_MESSAGE);
			}

			// Send email notification to CEO after successful creation
			try {
				await this.emailService.sendCustomerRequestNotification({
					customerFirstName: serviceRequest.first_name,
					customerLastName: serviceRequest.last_name,
					customerEmail: serviceRequest.email,
					customerPhoneNumber: serviceRequest.phone_number,
					customerInterest: serviceRequest.interest,
					submissionTime: serviceRequest.insertedAt,
				});
				
				this.logger.log(`Email notification sent for customer: ${serviceRequest.first_name} ${serviceRequest.last_name}`);
			} catch (emailError) {
				// Log email error but don't fail the service request creation
				this.logger.error('Email notification failed but service request was created successfully', emailError);
			}

			const response = {
				message: process.env.SUCCESS_MESSAGE || 'Customer Service Request created successfully',
			};

			return response;
		} catch (error) {
			const response = {
				message: error?.message,
			}

			return response;
		}
	}
}
