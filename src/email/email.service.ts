import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { ServiceRequest } from '../service-request/entities/service-request.entity';

export interface EmailNotificationData {
  customerFirstName: string;
  customerLastName: string;
  customerEmail: string;
  customerPhoneNumber: string;
  customerInterest: string;
  submissionTime: Date;
}

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private transporter: nodemailer.Transporter;

  constructor() {
    // Initialize email transporter with Gmail SMTP configuration
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER, // Your email address
        pass: process.env.EMAIL_PASSWORD, // Your app password
      },
    });
  }

  /**
   * Sends email notification to CEO about new customer service request
   * @param emailData - Customer details and request information
   */
  async sendCustomerRequestNotification(emailData: EmailNotificationData): Promise<void> {
    try {
      const { customerFirstName, customerLastName, customerEmail, customerPhoneNumber, customerInterest, submissionTime } = emailData;

      // Create email content with customer details
      const emailSubject = `New Customer Service Request - ${customerFirstName} ${customerLastName}`;
      const emailBody = this.generateEmailTemplate(emailData);

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: 'yangacccorp@gmail.com', // CEO email address
        subject: emailSubject,
        html: emailBody,
      };

      await this.transporter.sendMail(mailOptions);
      this.logger.log(`Email notification sent successfully for customer: ${customerFirstName} ${customerLastName}`);
    } catch (error) {
      this.logger.error('Failed to send email notification', error);
      throw new Error(`Email sending failed: ${error.message}`);
    }
  }

  /**
   * Test email functionality by sending a simple test email
   */
  async sendTestEmail(): Promise<void> {
    try {
      const testMailOptions = {
        from: process.env.EMAIL_USER,
        to: 'yangacccorp@gmail.com',
        subject: 'Email Service Test - Household Heroes',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">Email Service Test</h2>
            <p>This is a test email to verify that the email service is working correctly.</p>
            <p>Timestamp: ${new Date().toISOString()}</p>
            <hr>
            <p style="color: #666; font-size: 12px;">
              Household Heroes Email Service<br>
              Automated Test Message
            </p>
          </div>
        `,
      };

      await this.transporter.sendMail(testMailOptions);
      this.logger.log('Test email sent successfully');
    } catch (error) {
      this.logger.error('Failed to send test email', error);
      throw new Error(`Test email sending failed: ${error.message}`);
    }
  }

  /**
   * Generates HTML email template with customer request details
   * @param emailData - Customer details and request information
   * @returns HTML email template
   */
  private generateEmailTemplate(emailData: EmailNotificationData): string {
    const { customerFirstName, customerLastName, customerEmail, customerPhoneNumber, customerInterest, submissionTime } = emailData;

    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="border-left: 4px solid #4CAF50; padding-left: 20px; margin-bottom: 20px;">
          <h1 style="color: #333; margin: 0;">New Customer Service Request</h1>
          <p style="color: #666; margin: 5px 0 0 0;">Household Heroes Platform</p>
        </div>
        
        <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <h2 style="color: #333; margin-top: 0;">Customer Details</h2>
          
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #555; width: 30%;">Name:</td>
              <td style="padding: 8px 0; color: #333;">${customerFirstName} ${customerLastName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #555;">Email:</td>
              <td style="padding: 8px 0; color: #333;">${customerEmail}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #555;">Phone:</td>
              <td style="padding: 8px 0; color: #333;">${customerPhoneNumber}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #555;">Service Interest:</td>
              <td style="padding: 8px 0; color: #333;">${customerInterest}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #555;">Submitted At:</td>
              <td style="padding: 8px 0; color: #333;">${submissionTime.toLocaleString()}</td>
            </tr>
          </table>
        </div>
        
        <div style="background-color: #e3f2fd; padding: 15px; border-radius: 8px; border-left: 4px solid #2196F3;">
          <p style="margin: 0; color: #1976D2;">
            <strong>Action Required:</strong> Please follow up with this customer within 24 hours to discuss their service requirements.
          </p>
        </div>
        
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
        
        <p style="color: #666; font-size: 12px; text-align: center;">
          This email was automatically generated by the Household Heroes platform.<br>
          For support, please contact the development team.
        </p>
      </div>
    `;
  }
} 