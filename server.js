const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '15mb' }));

app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'loomis-server' });
});

app.post('/api/process', (req, res) => {
  const { step = 1, image } = req.body || {};
  res.json({
    ok: true,
    step,
    receivedImage: Boolean(image),
    message: 'Processed by loomis-server'
  });
});

app.post('/api/generate-steps', (req, res) => {
  const { stepsCount = 9 } = req.body || {};
  const count = Math.max(1, Math.min(Number(stepsCount) || 9, 20));

  const steps = Array.from({ length: count }, (_, i) => ({
    step: i + 1,
    imageUrl: '',
    note: `المرحلة ${i + 1} جاهزة من السيرفر`
  }));

  res.json({ ok: true, steps });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
