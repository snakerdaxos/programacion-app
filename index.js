const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a MongoDB (usaremos una variable de entorno en producción)
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost/programacion', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Esquema de datos
const ProgramaSchema = new mongoose.Schema({
  carrera: { type: String, required: true },
  materia: { type: String, required: true },
  docente: { type: String, required: true },
  horario: { type: String, required: true },
  fecha: { type: String, required: true }
}, { timestamps: true });

const Programa = mongoose.model('Programa', ProgramaSchema);

// Rutas API
app.get('/api/programas', async (req, res) => {
  const programas = await Programa.find().sort({ createdAt: -1 });
  res.json(programas);
});

app.post('/api/programas', async (req, res) => {
  const programa = new Programa(req.body);
  await programa.save();
  res.json(programa);
});

app.delete('/api/programas/:id', async (req, res) => {
  await Programa.findByIdAndDelete(req.params.id);
  res.json({ message: 'Eliminado correctamente' });
});

// Sirve la página HTML (archivos estáticos)
app.use(express.static(path.join(__dirname, 'public')));

// Ruta raíz
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
});