const PdfModal = ({ open, onClose, file, title }) => {
  if (!open) return null;

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdf-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="modal-header">
          <h3 id="pdf-title">{title}</h3>
          <button
            className="close-button"
            type="button"
            aria-label="Close certificate"
            onClick={onClose}
          >
            ×
          </button>
        </header>
        <div className="modal-body">
          <iframe className="pdf-frame" src={file} title={title} />
        </div>
      </section>
    </div>
  );
};

export default PdfModal;
