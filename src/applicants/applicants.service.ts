import { Injectable, NotFoundException} from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from "@nestjs/typeorm";
import { CreateApplicantDto } from './dto/create-applicant.dto';
import { Applicant } from './entities/applicant.entity';

@Injectable()
export class ApplicantsService {
  constructor(
    @InjectRepository(Applicant) private readonly applicantRepository: Repository<Applicant>,
  ) {}

	async createApplicant(createApplicantDto: CreateApplicantDto): Promise<{ message: string }> {
		try {
			const applicant = await this.applicantRepository.save(createApplicantDto);

			if (!applicant) {
				throw new NotFoundException(process.env.NOT_FOUND_MESSAGE);
			}

			const response = {
				message: process.env.SUCCESS_MESSAGE || 'Applicant created successfully',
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
  //   return `This action returns all applicants`;
  // }

  // findOne(id: number) {
  //   return `This action returns a #${id} applicant`;
  // }

  // update(id: number, updateApplicantDto: UpdateApplicantDto) {
  //   return `This action updates a #${id} applicant`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} applicant`;
  // }
}
