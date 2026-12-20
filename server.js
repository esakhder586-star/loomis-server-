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

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
