export default function ConfirmModal({ item, onConfirm, onCancel }) {
 if (!item) return null;

 return (
  <div className="modal-overlay" onClick={onCancel}>
   <div className="modal" onClick={(e) => e.stopPropagation()}>
    <h3>Confirmar exclusão</h3>
    <p>
     Tem certeza que deseja excluir o registro{' '}
     <strong>{item.name}</strong>? Esta ação não pode ser desfeita.
    </p>

    <div className="modal-actions">
     <button
      type="button"
      className="btn btn-secondary"
      onClick={onCancel}
     >
      Cancelar
     </button>
     <button
      type="button"
      className="btn btn-danger"
      onClick={onConfirm}
     >
      Excluir
     </button>
    </div>
   </div>
  </div>
 );
}
