import express from 'express';
import { flag } from '@pkg/core';

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => res.json({ ok: true }));

app.post('/auth/otp/request', (req, res) => {
  const { email } = req.body || {};
  if (!email) return res.status(400).json({ error: 'email required' });
  // pretend send OTP
  res.json({ status: 'requested' });
});

app.post('/auth/otp/verify', (req, res) => {
  const { email, code } = req.body || {};
  if (!email || !code) return res.status(400).json({ error: 'email & code required' });
  // pretend verify
  res.json({ token: 'fake-jwt' });
});

app.get('/feature', (_req, res) => {
  res.json({ NEW_LOGIN: flag('NEW_LOGIN') });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`API listening on :${port}`));
