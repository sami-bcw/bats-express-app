import express from 'express';

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Welcome to the bat cave! 🦇');
});

app.get('/species', (req, res) => {
  res.json([
    { name: 'Little Brown Bat', habitat: 'North America', diet: 'Insects' },
    { name: 'Flying Fox', habitat: 'Asia, Africa, Oceania', diet: 'Fruit, Nectar' },
    { name: 'Vampire Bat', habitat: 'Central and South America', diet: 'Blood' }
  ]);
});

app.listen(port, () => {
  console.log(`Bat app listening at http://localhost:${port}`);
});
