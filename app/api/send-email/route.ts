import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { letterContent, mpEmail, mpName, senderName, senderEmail } = await request.json();

    if (!letterContent || !mpEmail) {
      return NextResponse.json({ error: 'Letter content and MP email are required' }, { status: 400 });
    }

    // Check if SendGrid is configured
    if (!process.env.SENDGRID_API_KEY) {
      return NextResponse.json(
        { error: 'Email sending is not configured. Please set SENDGRID_API_KEY.' },
        { status: 500 }
      );
    }

    // Dynamic import to avoid errors when SendGrid isn't installed
    const sgMail = (await import('@sendgrid/mail')).default;
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);

    const subject = `Supporting the Small Employer Retirement Plan Tax Credit - From a Constituent in Your Riding`;

    // Convert plain text letter to simple HTML
    const htmlContent = letterContent
      .split('\n')
      .map((line: string) => (line.trim() === '' ? '<br>' : `<p style="margin: 0 0 4px 0; font-family: Calibri, Arial, sans-serif; font-size: 14px; line-height: 1.5;">${line}</p>`))
      .join('\n');

    const msg = {
      to: mpEmail,
      from: {
        email: process.env.SENDGRID_FROM_EMAIL || 'noreply@example.com',
        name: process.env.SENDGRID_FROM_NAME || 'Retirement Plan Tax Credit Campaign',
      },
      replyTo: {
        email: senderEmail,
        name: senderName,
      },
      subject,
      text: letterContent,
      html: htmlContent,
    };

    await sgMail.send(msg);

    return NextResponse.json({
      success: true,
      message: `Letter sent successfully to ${mpName} at ${mpEmail}`,
    });
  } catch (error: any) {
    console.error('Email sending error:', error?.response?.body || error);
    return NextResponse.json(
      { error: 'Failed to send email. Please try downloading the letter and sending it manually.' },
      { status: 500 }
    );
  }
}
