const nodemailer = require('nodemailer');

// Email service will be configured with Firebase
// TODO: Configure Firebase email service for production use
const transporter = nodemailer.createTransport({
  // Placeholder for Firebase email configuration
  // This will be replaced with Firebase integration
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER || 'backend.bank@example.com',
    pass: process.env.SMTP_PASSWORD || 'changeme'
  }
});

transporter.verify(function(error, success) {
  if (error) {
    console.error('Error connecting to email server:', error);
  } else {
    console.log('Email server is ready to take our messages');
  }
});

const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Backend Bank" <${process.env.SMTP_USER || 'backend.bank@example.com'}>`,
      to,
      subject,
      text,
      html
    });

    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

async function sendRegistrationEmail(userEmail, name) {
  const subject = 'Welcome to Backend Ledger!';
  const text = `Hi ${name},\n\nWelcome to Backend Ledger! We're excited to have you on board. If you have any questions or need assistance, feel free to reach out to our support team.\n\nBest regards,\nThe Backend Ledger Team`;
  const html = `<p>Hi ${name},</p><p>Welcome to Backend Ledger! We're excited to have you on board. If you have any questions or need assistance, feel free to reach out to our support team.</p><p>Best regards,<br>The Backend Ledger Team</p>`;

  await sendEmail(userEmail, subject, text, html);
}

async function sendTransactionEmail(userEmail, name, amount, fromAccount, toAccount) {
  const subject = 'Transaction Alert from Backend Ledger';
  const text = `Hi ${name},\n\nA transaction of $${amount} has been made from account ${fromAccount} to account ${toAccount}. If you did not authorize this transaction, please contact our support team immediately.\n\nBest regards,\nThe Backend Ledger Team`;
  const html = `<p>Hi ${name},</p><p>A transaction of $${amount} has been made from account ${fromAccount} to account ${toAccount}. If you did not authorize this transaction, please contact our support team immediately.</p><p>Best regards,<br>The Backend Ledger Team</p>`;

  await sendEmail(userEmail, subject, text, html);
}

async function sendTransactionFailureEmail(userEmail, name, amount, fromAccount, toAccount) {
  const subject = 'Transaction Failure Alert from Backend Ledger';
  const text = `Hi ${name},\n\nWe regret to inform you that a transaction of $${amount} from account ${fromAccount} to account ${toAccount} has failed. Please check your account details and try again. If you need assistance, feel free to reach out to our support team.\n\nBest regards,\nThe Backend Ledger Team`;
  const html = `<p>Hi ${name},</p><p>We regret to inform you that a transaction of $${amount} from account ${fromAccount} to account ${toAccount} has failed. Please check your account details and try again. If you need assistance, feel free to reach out to our support team.</p><p>Best regards,<br>The Backend Ledger Team</p>`;

  await sendEmail(userEmail, subject, text, html);
}

module.exports = {
  sendRegistrationEmail,
  sendEmail,
  sendTransactionEmail,
  sendTransactionFailureEmail
};