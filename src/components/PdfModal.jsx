const PdfModal = ({ open, onClose, file, title }) => {
  if (!open) return null;

  return (
    <div
      className="
        fixed inset-0 z-[999]
        bg-black/70 backdrop-blur-md
        flex items-center justify-center
      "
      onClick={onClose}
    >
      <div
        className="
          relative
          w-[90vw] h-[90vh]
          max-w-6xl
          rounded-2xl
          bg-[#0B1220]
          border border-white/20
          shadow-2xl
          overflow-hidden
          animate-fadeIn
        "
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <h3 className="text-white font-medium">{title}</h3>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white text-xl"
          >
            ✕
          </button>
        </div>

        {/* PDF */}
        <iframe
          src={file}
          className="w-full h-full"
          title={title}
        />
      </div>
    </div>
  );
};

export default PdfModal;
