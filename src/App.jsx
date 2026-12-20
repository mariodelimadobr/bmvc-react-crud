import { useEffect, useMemo, useState } from 'react';
import ItemForm from './components/ItemForm.jsx';
import ItemList from './components/ItemList.jsx';
import ConfirmModal from './components/ConfirmModal.jsx';
import Alert from './components/Alert.jsx';
import Pagination from './components/Pagination.jsx';
import {
 fetchItems,
 createItem,
 updateItem,
 deleteItem,
} from './services/apiService.js';

const PAGE_SIZE = 50;

export default function App() {
 const [items, setItems] = useState([]);
 const [editingItem, setEditingItem] = useState(null);
 const [itemToDelete, setItemToDelete] = useState(null);
 const [search, setSearch] = useState('');
 const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
 const [currentPage, setCurrentPage] = useState(1);
 const [loading, setLoading] = useState(true);
 const [alert, setAlert] = useState(null);

 function showAlert(message, type = 'success') {
  setAlert({ message, type });
 }

 useEffect(() => {
  if (!alert) return;
  const timer = setTimeout(() => setAlert(null), 4000);
  return () => clearTimeout(timer);
 }, [alert]);

 useEffect(() => {
  async function load() {
   try {
    setLoading(true);
    const data = await fetchItems();
    setItems(data);
   } catch (err) {
    showAlert('Não foi possível carregar os dados da API PHP.', 'danger');
    console.error(err);
   } finally {
    setLoading(false);
   }
  }

  load();
 }, []);

 async function handleSaveItem(data) {
  try {
   if (editingItem) {
    const updated = await updateItem(editingItem.id, data);
    setItems((prev) =>
     prev.map((item) => (item.id === editingItem.id ? updated : item))
    );
    setEditingItem(null);
    showAlert('Registro atualizado com sucesso!', 'warning');
    return;
   }

   const created = await createItem(data);
   setItems((prev) => [created, ...prev]);
   setCurrentPage(1);
   showAlert('Registro criado com sucesso!', 'success');
  } catch (err) {
   showAlert('Erro ao salvar o registro.', 'danger');
   console.error(err);
  }
 }

 function handleRequestDelete(id) {
  const found = items.find((item) => item.id === id);
  if (found) setItemToDelete(found);
 }

 async function handleConfirmDelete() {
  if (!itemToDelete) return;

  try {
   await deleteItem(itemToDelete.id);
   setItems((prev) => prev.filter((item) => item.id !== itemToDelete.id));

   if (editingItem && editingItem.id === itemToDelete.id) {
    setEditingItem(null);
   }

   showAlert('Registro excluído com sucesso!', 'danger');
  } catch (err) {
   showAlert('Erro ao excluir o registro.', 'danger');
   console.error(err);
  } finally {
   setItemToDelete(null);
  }
 }

 function handleSearchChange(event) {
  setSearch(event.target.value);
  setCurrentPage(1);
 }

 function handleSort(key) {
  setSortConfig((prev) => {
   if (prev.key === key) {
    return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
   }
   return { key, direction: 'asc' };
  });
  setCurrentPage(1);
 }

 // 1. Filtra pela busca
 const filteredAndSortedItems = useMemo(() => {
  const query = search.toLowerCase();
  const filtered = items.filter(
   (item) =>
    item.name.toLowerCase().includes(query) ||
    item.email.toLowerCase().includes(query) ||
    item.role.toLowerCase().includes(query)
  );

  // 2. Ordena pela coluna selecionada
  return [...filtered].sort((a, b) => {
   const valA = String(a[sortConfig.key] ?? '').toLowerCase();
   const valB = String(b[sortConfig.key] ?? '').toLowerCase();
   const result = valA.localeCompare(valB, 'pt-BR');
   return sortConfig.direction === 'asc' ? result : -result;
  });
 }, [items, search, sortConfig]);

 // 3. Pagina com limite de 50 por página
 const totalPages = Math.max(1, Math.ceil(filteredAndSortedItems.length / PAGE_SIZE));
 const safeCurrentPage = Math.min(currentPage, totalPages);

 const paginatedItems = useMemo(() => {
  const start = (safeCurrentPage - 1) * PAGE_SIZE;
  return filteredAndSortedItems.slice(start, start + PAGE_SIZE);
 }, [filteredAndSortedItems, safeCurrentPage]);

 return (
  <main className="container">
   <header className="header">
    <h1>CRUD em React</h1>
    <p>Gerenciamento de registros com persistência em MySQL (API PHP ou API Node.js).</p>
   </header>

   <Alert alert={alert} onClose={() => setAlert(null)} />

   <ItemForm
    onSubmit={handleSaveItem}
    editingItem={editingItem}
    onCancelEdit={() => setEditingItem(null)}
   />

   <section className="toolbar">
    <input
     type="search"
     className="search-input"
     placeholder="Buscar por nome, e-mail ou cargo..."
     value={search}
     onChange={handleSearchChange}
    />
    <span className="counter">
     {filteredAndSortedItems.length}{' '}
     {filteredAndSortedItems.length === 1 ? 'registro' : 'registros'}
    </span>
   </section>

   {loading ? (
    <div className="card empty-state">
     <p>Carregando registros...</p>
    </div>
   ) : (
    <>
     <ItemList
      items={paginatedItems}
      onEdit={setEditingItem}
      onDelete={handleRequestDelete}
      sortConfig={sortConfig}
      onSort={handleSort}
     />
     <Pagination
      currentPage={safeCurrentPage}
      totalPages={totalPages}
      totalItems={filteredAndSortedItems.length}
      pageSize={PAGE_SIZE}
      onPageChange={setCurrentPage}
     />
    </>
   )}

   <ConfirmModal
    item={itemToDelete}
    onConfirm={handleConfirmDelete}
    onCancel={() => setItemToDelete(null)}
   />
  </main>
 );
}
