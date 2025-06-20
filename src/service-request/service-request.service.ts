import { Injectable, NotFoundException} from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from "@nestjs/typeorm";
import { CreateServiceRequestDto } from './dto/create-service-request.dto';
import { ServiceRequest } from './entities/service-request.entity';

@Injectable()
export class ServiceRequestService {
  constructor(
    @InjectRepository(ServiceRequest) private readonly serviceRequestRepository: Repository<ServiceRequest>,
  ) {}

	async createServiceRequest(createServiceRequestDto: CreateServiceRequestDto): Promise<{ message: string }> {
		try {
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

  // findAll() {
  //   return `This action returns all serviceRequest`;
  // }

  // findOne(id: number) {
  //   return `This action returns a #${id} serviceRequest`;
  // }

  // update(id: number, updateServiceRequestDto: UpdateServiceRequestDto) {
  //   return `This action updates a #${id} serviceRequest`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} serviceRequest`;
  // }
}
