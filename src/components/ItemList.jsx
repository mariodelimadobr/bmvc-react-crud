export default function ItemList({
  items,
  onEdit,
  onDelete,
  sortConfig,
  onSort,
}) {
  if (items.length === 0) {
    return (
      <div className="card empty-state">
        <p>Nenhum registro encontrado.</p>
      </div>
    );
  }

  function renderSortIndicator(key) {
    if (sortConfig.key !== key) return ' ↕';
    return sortConfig.direction === 'asc' ? ' ▲' : ' ▼';
  }

  return (
    <div className="card table-wrapper">
      <table>
        <thead>
          <tr>
            <th className="sortable" onClick={() => onSort('name')}>
              Nome{renderSortIndicator('name')}
            </th>
            <th className="sortable" onClick={() => onSort('email')}>
              E-mail{renderSortIndicator('email')}
            </th>
            <th className="sortable" onClick={() => onSort('role')}>
              Cargo / Função{renderSortIndicator('role')}
            </th>
            <th className="actions-col">Ações</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.role}</td>
              <td className="actions-col">
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={() => onEdit(item)}
                >
                  Editar
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-danger"
                  onClick={() => onDelete(item.id)}
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
