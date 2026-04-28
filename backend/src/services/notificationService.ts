import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const sendEmail = async (
  to: string,
  subject: string,
  html: string
) => {
  try {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log('Email not configured, skipping send');
      return { success: false, message: 'Email not configured' };
    }

    const info = await transporter.sendMail({
      from: process.env.SMTP_USER,
      to,
      subject,
      html,
    });

    console.log('Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email send error:', error);
    return { success: false, error };
  }
};

export const sendWelcomeEmail = async (email: string) => {
  return sendEmail(
    email,
    'Welcome to Config App Generator',
    `
      <h1>Welcome!</h1>
      <p>Your account has been created successfully.</p>
      <p>Start building your config-driven applications now!</p>
    `
  );
};

export const sendNotification = async (
  email: string,
  event: string,
  data: any
) => {
  return sendEmail(
    email,
    `Notification: ${event}`,
    `
      <h2>Event: ${event}</h2>
      <pre>${JSON.stringify(data, null, 2)}</pre>
    `
  );
};
