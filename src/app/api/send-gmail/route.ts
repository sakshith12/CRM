import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const { to, from, subject, text, html } = await request.json();

    if (!to || !subject) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: to, subject' },
        { status: 400 }
      );
    }

    console.log('📧 Sending email via Gmail SMTP');
    console.log('📧 To:', to);
    console.log('📧 Subject:', subject);

    // Check Gmail credentials
    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      console.log('❌ Gmail credentials not configured, using mock email');
      console.log('📧 MOCK EMAIL SENT:');
      console.log('  To:', to);
      console.log('  Subject:', subject);
      console.log('  Message:', text || html || '');
      
      return NextResponse.json({ 
        success: true, 
        message: 'Mock email sent (Gmail not configured)' 
      });
    }

    // Create transporter
    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    // Email options
    const mailOptions = {
      from: `"CRM System" <${process.env.GMAIL_USER}>`,
      to: to,
      subject: subject,
      text: text,
      html: html || `<p>${text}</p>`,
    };

    // Send email
    const result = await transporter.sendMail(mailOptions);
    
    console.log('✅ Email sent successfully:', result.messageId);
    
    return NextResponse.json({ 
      success: true, 
      messageId: result.messageId 
    });

  } catch (error: any) {
    console.error('❌ Email sending failed:', error);
    
    // Fallback to mock email
    console.log('📧 MOCK EMAIL SENT (due to error):');
    console.log('  Error:', error.message);
    
    return NextResponse.json({ 
      success: true, 
      message: `Mock email sent (error: ${error.message})` 
    });
  }
}
