<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ yarn install
```

## Compile and run the project

```bash
# development
$ yarn run start

# watch mode
$ yarn run start:dev

# production mode
$ yarn run start:prod
```

## Run tests

```bash
# unit tests
$ yarn run test

# e2e tests
$ yarn run test:e2e

# test coverage
$ yarn run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ yarn install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

# Household Heroes Server (HHS)

A NestJS TypeScript backend application for managing household service applicants with integrated Google Cloud Storage for CV document uploads.

## Features

- **Applicant Management**: Create and manage job applicants for household services
- **CV Upload to Google Cloud Storage**: Seamless file upload functionality with automatic URL generation
- **Service Request Management**: Handle customer service requests
- **Email Integration**: Built-in email functionality
- **MySQL Database**: Robust data persistence with TypeORM
- **API Documentation**: Swagger/OpenAPI documentation available

## CV Upload Process with Google Cloud Storage

### How It Works

1. **File Upload**: Clients send a multipart/form-data request with applicant details and CV file
2. **Validation**: The system validates file type (PDF, DOC, DOCX, TXT) and size (max 5MB)
3. **GCS Upload**: The CV file is uploaded to Google Cloud Storage with a unique filename
4. **URL Generation**: A public URL is generated for the uploaded file
5. **Database Storage**: The applicant record is saved with the GCS URL in the `cv` field
6. **Response**: Success message is returned to the client

### File Naming Convention

Uploaded files follow this pattern:
```
applicant-cvs/{timestamp}_{firstName}_{lastName}_cv.{extension}
```

Example: `applicant-cvs/1703123456789_John_Doe_cv.pdf`

### Supported File Types

- **PDF**: `.pdf` (application/pdf)
- **Microsoft Word**: `.doc` (application/msword)
- **Microsoft Word (Modern)**: `.docx` (application/vnd.openxmlformats-officedocument.wordprocessingml.document)
- **Plain Text**: `.txt` (text/plain)

### File Size Limits

- Maximum file size: **5MB**
- Files exceeding this limit will be rejected with a 400 Bad Request error

## Environment Variables

Create a `.env` file in the root directory with the following variables:

### Database Configuration
```env
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USER=your_db_user
DATABASE_PASSWORD=your_db_password
DATABASE_NAME=household_heroes
```

### Google Cloud Storage Configuration
```env
# Your Google Cloud Project ID
GOOGLE_CLOUD_PROJECT_ID=your-gcp-project-id

# Path to your Google Cloud Service Account JSON key file
GOOGLE_CLOUD_KEY_FILE=path/to/your/service-account-key.json

# Your Google Cloud Storage bucket name
GOOGLE_CLOUD_STORAGE_BUCKET=your-gcs-bucket-name
```

### Application Messages
```env
SUCCESS_MESSAGE=Operation completed successfully
NOT_FOUND_MESSAGE=Resource not found
```

## Google Cloud Setup

### 1. Create a Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Note your Project ID for the `GOOGLE_CLOUD_PROJECT_ID` environment variable

### 2. Enable Google Cloud Storage API
1. In the Cloud Console, go to APIs & Services > Library
2. Search for "Cloud Storage API"
3. Click "Enable"

### 3. Create a Service Account
1. Go to IAM & Admin > Service Accounts
2. Click "Create Service Account"
3. Give it a name (e.g., "hhs-storage-service")
4. Grant the "Storage Object Admin" role
5. Create and download the JSON key file
6. Save the key file securely and reference its path in `GOOGLE_CLOUD_KEY_FILE`

### 4. Create a Storage Bucket
1. Go to Cloud Storage > Buckets
2. Click "Create Bucket"
3. Choose a globally unique name
4. Select appropriate region/location
5. Set access control to "Uniform" for easier management
6. Use the bucket name for `GOOGLE_CLOUD_STORAGE_BUCKET`

### 5. Configure Bucket Permissions (Optional)
For public read access to uploaded files:
1. Go to your bucket > Permissions
2. Click "Grant Access"
3. Add "allUsers" with "Storage Object Viewer" role

## API Endpoints

### Create Applicant with CV Upload

**POST** `/applicants/create-applicant`

**Content-Type**: `multipart/form-data`

**Request Body**:
- `first_name` (string, required): Applicant's first name
- `last_name` (string, required): Applicant's last name  
- `email` (string, required): Valid email address
- `phone_number` (string, required): Phone number
- `interest` (string, required): Service category of interest
- `cv` (file, required): CV file (PDF, DOC, DOCX, or TXT)

**Example Request** (using curl):
```bash
curl -X POST http://localhost:3000/applicants/create-applicant \
  -F "first_name=John" \
  -F "last_name=Doe" \
  -F "email=john.doe@example.com" \
  -F "phone_number=0712345678" \
  -F "interest=yard cleaning" \
  -F "cv=@/path/to/cv.pdf"
```

**Response**:
```json
{
  "message": "Applicant created successfully"
}
```

## Architecture Overview

### Service Layer Architecture

1. **ApplicantsController**: Handles HTTP requests and file upload validation
2. **ApplicantsService**: Business logic for creating applicants and coordinating file uploads
3. **GcsService**: Dedicated service for Google Cloud Storage operations
4. **SharedModule**: Provides global services like GcsService across the application

### Database Schema

The `Applicant` entity includes:
- `uid`: Primary key (auto-generated)
- `first_name`: Applicant's first name
- `last_name`: Applicant's last name
- `email`: Email address (unique)
- `phone_number`: Phone number (unique)
- `interest`: Service category
- `cv`: **URL of uploaded CV file in Google Cloud Storage**
- `insertedAt`: Creation timestamp
- `updatedAt`: Last modification timestamp

### Error Handling

The application handles various error scenarios:
- **File validation errors**: Invalid file type or size
- **Upload failures**: Network issues or GCS problems
- **Database errors**: Constraint violations or connection issues
- **Missing files**: CV file not provided in request

## Development Setup

### Prerequisites
- Node.js (v16 or higher)
- MySQL database
- Google Cloud Platform account
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hhs-server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Set up Google Cloud credentials**
   - Download your service account key file
   - Update `GOOGLE_CLOUD_KEY_FILE` path in `.env`

5. **Run database migrations** (if applicable)
   ```bash
   npm run migration:run
   ```

6. **Start the development server**
   ```bash
   npm run start:dev
   ```

### API Documentation

When the server is running, visit:
- **Swagger UI**: `http://localhost:3000/api`
- **API JSON**: `http://localhost:3000/api-json`

## Security Considerations

1. **File Validation**: Only specific file types are allowed
2. **File Size Limits**: Prevents large file uploads that could impact performance
3. **Unique File Names**: Timestamp-based naming prevents filename conflicts
4. **Service Account Security**: Use least-privilege access for the GCS service account
5. **Environment Variables**: Keep sensitive credentials in environment variables, not in code

## Logging

The application includes comprehensive logging:
- File upload attempts and results
- Applicant creation events
- Error scenarios with detailed context
- GCS operation outcomes

Logs can be monitored for debugging and operational insights.

## Production Deployment

For production deployment:

1. **Set appropriate environment variables**
2. **Configure production database**
3. **Set up proper GCS bucket policies**
4. **Configure application monitoring**
5. **Set up proper error tracking**
6. **Implement backup strategies for both database and GCS**

## Support

For issues or questions regarding the CV upload functionality or Google Cloud Storage integration, please refer to:
- [Google Cloud Storage Documentation](https://cloud.google.com/storage/docs)
- [NestJS File Upload Documentation](https://docs.nestjs.com/techniques/file-upload)
- Application logs for debugging specific issues
