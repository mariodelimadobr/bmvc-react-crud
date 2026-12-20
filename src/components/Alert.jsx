export default function Alert({ alert, onClose }) {
 if (!alert) return null;

 return (
  <div className={`alert alert-${alert.type}`} role="alert">
   <span>{alert.message}</span>
   <button
    type="button"
    className="alert-close"
    onClick={onClose}
    aria-label="Fechar aviso"
   >
    &times;
   </button>
  </div>
 );
}
