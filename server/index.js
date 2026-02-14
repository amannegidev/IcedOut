import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory mock data for demo
const products = [
  { id: 'p1', name: 'Iced Out Chain', price: 129.99 },
  { id: 'p2', name: 'Diamond Ring', price: 249.99 },
  { id: 'p3', name: 'Gold Bracelet', price: 189.99 },
];

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/products', (_req, res) => {
  res.json(products);
});

app.listen(port, () => {
  console.log(`API server listening on http://localhost:${port}`);
});



