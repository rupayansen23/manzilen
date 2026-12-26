import nodemailer from 'nodemailer';

const createTransporter = () => {
    const host = process.env.BREVO_SMTP_HOST || 'smtp-relay.brevo.com';
    const { BREVO_USER, BREVO_SMTP_PASSWORD } = process.env;
    const missing: string[] = [];
    if (!BREVO_USER) missing.push('BREVO_USER');
    if (!BREVO_SMTP_PASSWORD) missing.push('BREVO_SMTP_PASSWORD');

    if (missing.length) {
        throw new Error(`Brevo SMTP configuration is incomplete. Set: ${missing.join(', ')}.`);
    }

    const port = Number(process.env.BREVO_PORT || 587);
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new Error('BREVO_PORT must be a valid TCP port.');
    }

    return nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: {
            user: BREVO_USER,
            pass: BREVO_SMTP_PASSWORD,
        },
    });
};

export async function sendOtpEmail(to: string, otp: string): Promise<void> {
    const transporter = createTransporter();
    await transporter.sendMail({
        from: process.env.BREVO_FROM_EMAIL?.trim() || process.env.BREVO_USER,
        to,
        subject: 'Your 6-digit Verification Code',
        html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h2>Verify Your Email</h2>
        <p>Use the following 6-digit code to complete your verification. This code expires in 10 minutes:</p>
        <h1 style="letter-spacing: 5px; color: #1a73e8;">${otp}</h1>
        <p>If you did not request this code, you can safely ignore this email.</p>
      </div>
    `,
    });
}