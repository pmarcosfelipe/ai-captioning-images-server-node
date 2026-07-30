const express = require('express');
const cors = require('cors');
const { translateToPTBR } = require('./models/api');

const app = express();
const port = 3000;

app.use(express.json());
app.use(
  cors({
    origin: 'http://localhost:5173',
  }),
);

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.post('/translate', (req, res) => {
  console.log('New request received at /translate endpoint...');

  const caption_EN = req.body.caption_EN;

  console.log('caption_EN', caption_EN);
  res.send(translateToPTBR(caption_EN));
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
