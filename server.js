import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import 'dotenv/config';

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB conectado'))
  .catch((err) => {
    console.error('Error MongoDB:', err);
    process.exit(1);
  });

// Modelo simple
const Task = mongoose.model('Task', new mongoose.Schema({
  text: String,
  done: { type: Boolean, default: false }
}));

// Rutas
app.get('/tasks', async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

app.post('/tasks', async (req, res) => {
  const task = await Task.create({ text: req.body.text });
  res.json(task);
});

// Render necesita leer el PORT del entorno
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
