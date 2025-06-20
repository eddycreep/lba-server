import { ApiProperty } from "@nestjs/swagger";
import { InterestCategory } from "src/lib/interest-category.enums";

export class CreateServiceRequestDto {
    @ApiProperty({
        example: 'Customer first name',
        description: 'The name of the customer'
    })
    first_name: string;

    @ApiProperty({
        example: 'Customer last name',
        description: 'The last name of the customer'
    })
    last_name: string;

    @ApiProperty({
        example: 'yanga@gmail.com',
        description: 'The email of the customer'
    })
    email: string;

    @ApiProperty({
        example: '0712345678',
        description: 'The phone number of the customer'
    })
    phone_number: string;

    @ApiProperty({
        example: InterestCategory.YARD_CLEANING,
        description: 'The service in which the customer is interested in'
    })
    interest: string;
}
