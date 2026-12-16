const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Csatlakozás a helyi MongoDB-hez
mongoose.connect('mongodb://127.0.0.1:27017/webshopDB')
  .then(() => console.log('MongoDB csatlakoztatva: webshopDB'))
  .catch(err => console.error('Adatbázis hiba:', err));

// Termék séma
const TermekSchema = new mongoose.Schema({
  nev: { type: String, required: true },
  ar: { type: Number, required: true },
  kategoria: { type: String, default: 'Általános' },
  kepUrl: { type: String, default: 'https://placehold.co/300x200?text=Termek' }
});
const Termek = mongoose.model('Termek', TermekSchema);

// API végpontok
app.get('/api/termekek', async (req, res) => {
  const termekek = await Termek.find();
  res.json(termekek);
});

app.post('/api/termekek', async (req, res) => {
  const ujTermek = new Termek(req.body);
  await ujTermek.save();
  res.json(ujTermek);
});

app.put('/api/termekek/:id', async (req, res) => {
  const frissitett = await Termek.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(frissitett);
});

app.delete('/api/termekek/:id', async (req, res) => {
  await Termek.findByIdAndDelete(req.params.id);
  res.json({ uzenet: 'Termék törölve' });
});

app.listen(3000, () => {
  console.log('Webshop fut: http://localhost:3000');
});