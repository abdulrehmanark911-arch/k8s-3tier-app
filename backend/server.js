const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = 'mongodb://admin:password123@mongo-service:27017/mydb?authSource=admin';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.error('MongoDB connection error:', err));

const Item = mongoose.model('Item', { name: String });

app.get('/', (req, res) => {
  res.send('Backend is running!');
});

app.get('/items', async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

app.post('/items', async (req, res) => {
  const newItem = new Item({ name: req.body.name });
  await newItem.save();
  res.json(newItem);
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
