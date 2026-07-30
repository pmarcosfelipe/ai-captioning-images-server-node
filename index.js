const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(
  cors({
    origin: 'http://localhost:5173',
  }),
);

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.post('/translate', (req, res) => {
  res.send([{ translated_caption: 'Legenda traduzida pelo servidor...' }]);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
