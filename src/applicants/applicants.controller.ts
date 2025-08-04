import { Controller, Post, Body } from '@nestjs/common';
import { ApplicantsService } from './applicants.service';
import { CreateApplicantDto } from './dto/create-applicant.dto';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Applicants')
@Controller('applicants')
export class ApplicantsController {
  constructor(private readonly applicantsService: ApplicantsService) {}

  @ApiOperation({ summary: 'Create a new applicant' })
  @Post('create-applicant')
  createApplicant(@Body() createApplicantDto: CreateApplicantDto) {
    return this.applicantsService.createApplicant(createApplicantDto);
  }
}
