const express = require('express');
const cors = require('cors');
const { translate } = require('./models/api');
const { Translator } = require('./models/Translator');

const app = express();
const port = 3000;

Translator.getTranslator();

app.use(express.json());
app.use(
  cors({
    origin: 'http://localhost:5173',
  }),
);

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.post('/translate', async (req, res) => {
  console.log('New request received at /translate endpoint...');

  const caption_EN = req.body.caption_EN;
  const caption_PTBR = await translate(caption_EN);

  console.log('caption_EN', caption_EN);
  console.log('caption_PTBR', caption_PTBR[0].translation_text);
  res.send(caption_PTBR);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
