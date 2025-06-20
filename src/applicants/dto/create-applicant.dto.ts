import { IsEmail, IsString, IsUrl } from 'class-validator';
import { ApiProperty } from "@nestjs/swagger";
import { InterestCategory } from "src/lib/interest-category.enums";

export class CreateApplicantDto {
    @ApiProperty({
        example: 'Customer first name',
        description: 'The name of the customer'
    })
    @IsString()
    first_name: string;

    @ApiProperty({
        example: 'Customer last name',
        description: 'The last name of the customer'
    })
    @IsString()
    last_name: string;

    @ApiProperty({
        example: 'yanga@gmail.com',
        description: 'The email of the customer'
    })
    @IsEmail()
    email: string;

    @ApiProperty({
        example: '0712345678',
        description: 'The phone number of the customer'
    })
    @IsString()
    phone_number: string;

    @ApiProperty({
        example: InterestCategory.YARD_CLEANING,
        description: 'The service in which the customer is interested in'
    })
    @IsString()
    interest: string;

    @ApiProperty({
        example: 'https://storage.googleapis.com/bucket-name/user123_cv.pdf',
        description: 'The URL of the uploaded CV stored in Google Cloud Storage',
    })
    @IsString()
    @IsUrl({}, { message: 'CV must be a valid URL' }) // Optional: Validate that it's a URL
    cv: string;
}