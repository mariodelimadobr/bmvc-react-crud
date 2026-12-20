import { useEffect, useState } from 'react';

const EMPTY_FORM = { name: '', email: '', role: '' };

export default function ItemForm({ onSubmit, editingItem, onCancelEdit }) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (editingItem) {
      setForm({
        name: editingItem.name,
        email: editingItem.email,
        role: editingItem.role,
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editingItem]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;

    onSubmit({
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role.trim() || 'Usuário',
    });

    if (!editingItem) {
      setForm(EMPTY_FORM);
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{editingItem ? 'Editar Registro' : 'Novo Registro'}</h2>

      <div className="form-grid">
        <label>
          Nome *
          <input
            type="text"
            name="name"
            placeholder="Ex: Maria Silva"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          E-mail *
          <input
            type="email"
            name="email"
            placeholder="Ex: maria@email.com"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Cargo / Função
          <input
            type="text"
            name="role"
            placeholder="Ex: Desenvolvedora"
            value={form.role}
            onChange={handleChange}
          />
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingItem ? 'Salvar Alterações' : 'Adicionar'}
        </button>

        {editingItem && (
          <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
