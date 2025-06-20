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

  // @Get()
  // findAll() {
  //   return this.applicantsService.findAll();
  // }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.applicantsService.findOne(+id);
  // }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateApplicantDto: UpdateApplicantDto) {
  //   return this.applicantsService.update(+id, updateApplicantDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.applicantsService.remove(+id);
  // }
}
