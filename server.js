import 'dotenv/config';
import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://www.dhswellness.com'  // apna Hostinger domain yahan daalo
  ]
}));
app.use(express.static('dist'));

app.post('/send-booking', async (req, res) => {
  try {
    const { fullName, phone, email } = req.body;
    
  
    let transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: { 
        user: process.env.SMTP_USER, 
        pass: process.env.SMTP_PASS 
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_TO,
      subject: 'New Booking Request - DHS Wellness',
      html: `
        <h2>New Booking Request</h2>
        <table border="1" style="border-collapse: collapse;">
          <tr><td><strong>Full Name:</strong></td><td>${fullName}</td></tr>
          <tr><td><strong>Phone:</strong></td><td>${phone}</td></tr>
          <tr><td><strong>Email:</strong></td><td>${email}</td></tr>
        </table>
      `
    });

    console.log(' Email sent successfully!');
    res.json({ success: true });
  } catch (error) {
    console.error(' Email Error:', error.message);
    console.error(' Full Error:', error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});