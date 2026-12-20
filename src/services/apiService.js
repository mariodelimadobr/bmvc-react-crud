const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/items.php';

export async function fetchItems() {
 const res = await fetch(API_URL);
 if (!res.ok) throw new Error('Erro ao carregar registros');
 return res.json();
}

export async function createItem(data) {
 const res = await fetch(API_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
 });
 if (!res.ok) throw new Error('Erro ao criar registro');
 return res.json();
}

export async function updateItem(id, data) {
 const res = await fetch(`${API_URL}?id=${id}`, {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
 });
 if (!res.ok) throw new Error('Erro ao atualizar registro');
 return res.json();
}

export async function deleteItem(id) {
 const res = await fetch(`${API_URL}?id=${id}`, {
  method: 'DELETE',
 });
 if (!res.ok) throw new Error('Erro ao excluir registro');
 return res.json();
}
