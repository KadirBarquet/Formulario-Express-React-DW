import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import pool from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Permitir peticiones desde cualquier origen (para desarrollo)
app.use(express.json()); // Para parsear JSON en requests
app.use(express.urlencoded({ extended: true })); // Para parsear URL-encoded en requests

// GET / - Raíz
app.get('/', (req, res) => {
  res.json({ mensaje: 'Servidor Express funcionando! Backend listo para PostgreSQL.' });
});

// GET /usuarios - Listar todos
app.get('/usuarios', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM usuarios');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al consultar usuarios' });
  }
});

// POST /usuarios - Registrar nuevo usuario
app.post('/usuarios', async (req, res) => {
  // Validar que el body exista y sea un objeto
  if (!req.body || typeof req.body !== 'object') {
    return res.status(400).json({
      error: 'No se recibió body en la petición o no es un objeto.'
    });
  }

  const { nombre, correo, contrasenia } = req.body; 

  // Validaciones básicas del lado del servidor
  if (!nombre || !correo || !contrasenia) { 
    return res.status(400).json({ error: 'Todos los campos son requeridos' });
  }

  if (typeof nombre !== 'string' || nombre.length < 2) {
    return res.status(400).json({ error: 'El nombre debe tener al menos 2 caracteres' });
  }

  // Regex simple para email 
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (typeof correo !== 'string' || !emailRegex.test(correo)) {
    return res.status(400).json({ error: 'Correo inválido' });
  }

  if (typeof contrasenia !== 'string' || contrasenia.length < 8) { 
    return res.status(400).json({ error: 'La contraseña debe tener al menos 8 caracteres' });
  }

  try {
    // Insertar en BD
    const result = await pool.query(
      'INSERT INTO usuarios (nombre, correo, contrasenia) VALUES ($1, $2, $3) RETURNING *',
      [nombre, correo, contrasenia] 
    );

    res.status(201).json({
      mensaje: 'Usuario registrado exitosamente',
      usuario: result.rows[0]
    });
  } catch (e) {
    console.error(e);
    if (e.code === '23505') { // UNIQUE violation en correo
      return res.status(400).json({ error: 'El correo ya está registrado' });
    }
    res.status(500).json({ error: 'Error al registrar usuario' });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`
==============================================
Servidor corriendo en http://localhost:${PORT}
==============================================
Servidor Express funcionando! 
Backend listo para PostgreSQL.
==============================================
 `);
});