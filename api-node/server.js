import express from 'express';
import cors from 'cors';
import pool from './db.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// GET /items - Lista todos os registros
app.get('/items', async (req, res) => {
 try {
  const [rows] = await pool.query(
   'SELECT id, name, email, role FROM items ORDER BY id DESC'
  );
  res.json(rows);
 } catch (err) {
  console.error('Erro no GET /items:', err);
  res.status(500).json({ error: 'Erro ao carregar registros' });
 }
});

// POST /items - Cria um novo registro
app.post('/items', async (req, res) => {
 try {
  const name = String(req.body.name ?? '').trim();
  const email = String(req.body.email ?? '').trim();
  const role = String(req.body.role ?? '').trim() || 'Usuário';

  if (!name || !email) {
   return res.status(400).json({ error: 'Nome e e-mail são obrigatórios' });
  }

  const [result] = await pool.query(
   'INSERT INTO items (name, email, role) VALUES (?, ?, ?)',
   [name, email, role]
  );

  res.status(201).json({ id: result.insertId, name, email, role });
 } catch (err) {
  console.error('Erro no POST /items:', err);
  res.status(500).json({ error: 'Erro ao criar registro' });
 }
});

// Função compartilhada para PUT (suporta /items?id=1 e /items/1)
async function handleUpdate(req, res) {
 try {
  const id = Number(req.params.id ?? req.query.id);
  const name = String(req.body.name ?? '').trim();
  const email = String(req.body.email ?? '').trim();
  const role = String(req.body.role ?? '').trim() || 'Usuário';

  if (!id || id <= 0 || !name || !email) {
   return res.status(400).json({ error: 'Dados inválidos' });
  }

  await pool.query(
   'UPDATE items SET name = ?, email = ?, role = ? WHERE id = ?',
   [name, email, role, id]
  );

  res.json({ id, name, email, role });
 } catch (err) {
  console.error('Erro no PUT /items:', err);
  res.status(500).json({ error: 'Erro ao atualizar registro' });
 }
}

app.put('/items', handleUpdate);
app.put('/items/:id', handleUpdate);

// Função compartilhada para DELETE (suporta /items?id=1 e /items/1)
async function handleDelete(req, res) {
 try {
  const id = Number(req.params.id ?? req.query.id);
  if (!id || id <= 0) {
   return res.status(400).json({ error: 'ID inválido' });
  }

  await pool.query('DELETE FROM items WHERE id = ?', [id]);
  res.json({ deleted: true, id });
 } catch (err) {
  console.error('Erro no DELETE /items:', err);
  res.status(500).json({ error: 'Erro ao excluir registro' });
 }
}

app.delete('/items', handleDelete);
app.delete('/items/:id', handleDelete);

app.listen(PORT, () => {
 console.log(`API Node.js rodando em http://localhost:${PORT}/items`);
});
