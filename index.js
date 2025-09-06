const express = require('express');
const path = require('path');
const app = express();

let count = 0;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/count', (req, res) => {
  res.json({ count });
});

app.post('/api/increment', (req, res) => {
  count++;
  res.json({ count });
});

app.post('/api/decrement', (req, res) => {
  if (count > 0) {   // ✅ prevent going below 0
    count--;
  }
  res.json({ count });
});

const port = 3000;
app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
