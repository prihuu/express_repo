

import express from 'express';

const app = express();
const PORT = 3000;

app.use('/public', express.static('public'));

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/api/v1/cats', (req, res) => {
  const cat = {
    cat_id: 1,
    name: 'Mittens',
    birthdate: '2020-05-15',
    weight: 4.5,
    owner: 'John Doe',
    image: 'https://loremflickr.com/320/240/cat'
  };

  res.json(cat);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});