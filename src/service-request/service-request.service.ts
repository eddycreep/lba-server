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
	) {}

	async createServiceRequest(createServiceRequestDto: CreateServiceRequestDto): Promise<{ message: string }> {
		try {
			// Save the service request to the database
			const serviceRequest = await this.serviceRequestRepository.save(createServiceRequestDto);

			if (!serviceRequest) {
				throw new NotFoundException(process.env.NOT_FOUND_MESSAGE);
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
