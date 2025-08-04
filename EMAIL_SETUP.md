# Email Service Setup Guide

## Overview
This guide explains how to configure the email notification system for the Household Heroes service request functionality.

## Environment Variables Required

Add the following environment variables to your `.env` file:

```env
# Email Configuration for Nodemailer
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# Optional: Application Messages
SUCCESS_MESSAGE=Customer Service Request created successfully
NOT_FOUND_MESSAGE=Service request not found
```

## Gmail Setup Instructions

### 1. Enable 2-Factor Authentication
- Go to your Google Account settings
- Navigate to Security
- Enable 2-Factor Authentication

### 2. Generate App Password
- In Google Account Security settings
- Go to "App passwords"
- Select "Mail" as the app
- Select "Other" as the device and name it "Household Heroes"
- Copy the generated 16-character password

### 3. Configure Environment Variables
```env
EMAIL_USER=yangacccorp@gmail.com
EMAIL_PASSWORD=your-16-character-app-password
```

## API Endpoints

### 1. Create Service Request (with Email)
- **POST** `/service-request/create-service-request`
- Creates a service request and automatically sends email notification

### 2. Test Email Functionality
- **GET** `/service-request/test-email`
- Sends a test email to verify configuration
- Use this endpoint in Postman to test email setup

## Email Features

### Automatic Notifications
- Emails are sent automatically when a customer creates a service request
- Email includes all customer details and submission time
- Sent to: `yangacccorp@gmail.com`

### Error Handling
- If email fails, the service request is still created successfully
- Email errors are logged but don't affect the main functionality
- Graceful degradation ensures core business logic continues

### Email Template
The email includes:
- Customer name and contact information
- Service interest details
- Professional HTML formatting
- Submission timestamp
- Call-to-action for follow-up

## Testing in Postman

### Test Email Service
```
GET http://localhost:3000/service-request/test-email
```

### Create Service Request (triggers email)
```
POST http://localhost:3000/service-request/create-service-request
Content-Type: application/json

{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john.doe@example.com",
  "phone_number": "1234567890",
  "interest": "YARD_CLEANING"
}
```

## Installation

Install the required dependencies:
```bash
npm install
```

The nodemailer package has been added to the dependencies in `package.json`.

## Troubleshooting

### Common Issues
1. **Authentication Error**: Verify app password is correct
2. **Connection Timeout**: Check firewall/network settings
3. **SSL Issues**: Gmail requires secure connection (handled automatically)

### Logs
Check console logs for email service status:
- Success: "Email notification sent successfully"
- Error: "Email notification failed but service request was created successfully" 