import { Controller, Post, Body } from '@nestjs/common';
import { ServiceRequestService } from './service-request.service';
import { CreateServiceRequestDto } from './dto/create-service-request.dto';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Service Request')
@Controller('service-request')
export class ServiceRequestController {
  constructor(private readonly serviceRequestService: ServiceRequestService) {}

  @ApiOperation({ summary: 'Create customer service request' })
  @Post('create-service-request')
  createServiceRequest(@Body() createServiceRequestDto: CreateServiceRequestDto) {
    return this.serviceRequestService.createServiceRequest(createServiceRequestDto);
  }

  // @Get()
  // findAll() {
  //   return this.serviceRequestService.findAll();
  // }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.serviceRequestService.findOne(+id);
  // }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateServiceRequestDto: UpdateServiceRequestDto) {
  //   return this.serviceRequestService.update(+id, updateServiceRequestDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.serviceRequestService.remove(+id);
  // }
}
