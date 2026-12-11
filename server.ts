import 'dotenv/config';
import express from 'express';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  SlidingWindowRateLimiter,
  buildInquiryEmailContent,
  buildMailtoFallbackUrl,
  parseAndValidateInquiryPayload,
} from './src/utils/emailPayload.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const DEFAULT_RECIPIENT = 'marketersinanvk@gmail.com';

const contactRateLimiter = new SlidingWindowRateLimiter(6, 15 * 60 * 1000);

function getEmailConfig() {
  const host = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const port = Number(process.env.SMTP_PORT || 465);
  const user = (process.env.SMTP_USER || '').trim();
  const pass = (process.env.SMTP_PASS || '').trim();
  const to = (process.env.CONTACT_TO_EMAIL || user || DEFAULT_RECIPIENT).trim();

  return {
    host,
    port: Number.isFinite(port) && port > 0 ? port : 465,
    user,
    pass,
    to,
    configured: Boolean(user && pass),
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req, res) => {
    const emailConfig = getEmailConfig();
    res.json({
      ok: true,
      emailDeliveryConfigured: emailConfig.configured,
    });
  });

  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!contactRateLimiter.allow(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many requests in a short time. Please try again in a few minutes or message on WhatsApp.',
      });
      return;
    }

    // Silent honeypot trap for automated bots
    const honeypot =
      req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>).companyWebsite : '';
    if (typeof honeypot === 'string' && honeypot.trim().length > 0) {
      res.json({
        ok: true,
        deliveredVia: 'email',
        inquiry: {
          id: 'OX-0000',
          name: '',
          businessName: '',
          phone: '',
          interest: '',
          goal: '',
          submittedAt: new Date().toLocaleDateString('en-IN'),
        },
      });
      return;
    }

    const parsed = parseAndValidateInquiryPayload(req.body);
    if (!parsed.ok) {
      res.status(400).json({
        ok: false,
        error: parsed.error,
        fieldErrors: parsed.fieldErrors,
      });
      return;
    }

    const inquiry = parsed.data;
    const emailConfig = getEmailConfig();
    const mailtoUrl = buildMailtoFallbackUrl(emailConfig.to, inquiry);

    if (!emailConfig.configured) {
      res.status(200).json({
        ok: true,
        deliveredVia: 'mailto-fallback',
        inquiry,
        mailtoUrl,
      });
      return;
    }

    try {
      const transporter = nodemailer.createTransport({
        host: emailConfig.host,
        port: emailConfig.port,
        secure: emailConfig.port === 465,
        auth: {
          user: emailConfig.user,
          pass: emailConfig.pass,
        },
      });

      const emailContent = buildInquiryEmailContent(inquiry);

      await transporter.sendMail({
        from: `"OXIXO Website" <${emailConfig.user}>`,
        to: emailConfig.to,
        subject: emailContent.subject,
        text: emailContent.text,
        html: emailContent.html,
      });

      res.status(200).json({
        ok: true,
        deliveredVia: 'email',
        inquiry,
        mailtoUrl,
      });
    } catch (err) {
      console.error('Failed to send OXIXO enquiry email:', err instanceof Error ? err.message : 'Unknown error');
      res.status(502).json({
        ok: false,
        error:
          'We could not deliver your email automatically right now. Please click WhatsApp or send directly to marketersinanvk@gmail.com.',
        mailtoUrl,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`OXIXO server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
