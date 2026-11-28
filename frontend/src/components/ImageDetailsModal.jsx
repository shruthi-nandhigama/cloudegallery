const ImageDetailsModal = ({ image, isOpen, onClose }) => {
  if (!isOpen || !image) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-white">
              {image.title}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Photo details
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-[1.5fr_1fr]">

          {/* Image */}
          <div className="flex items-center justify-center bg-black p-4">
            <img
              src={image.imageUrl}
              alt={image.title}
              className="max-h-[70vh] w-full rounded-xl object-contain"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col p-6">

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-indigo-400">
                Title
              </p>

              <h3 className="mt-2 text-xl font-semibold text-white">
                {image.title}
              </h3>
            </div>

            <div className="mt-6">
              <p className="text-xs font-medium uppercase tracking-wider text-indigo-400">
                Description
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                {image.description || "No description added."}
              </p>
            </div>

            <div className="mt-6 border-t border-slate-800 pt-5">
              <p className="text-xs font-medium uppercase tracking-wider text-indigo-400">
                Photo ID
              </p>

              <p className="mt-2 break-all text-sm text-slate-500">
                {image.id}
              </p>
            </div>

            <div className="mt-auto pt-8">
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-xl border border-slate-800 px-5 py-3 text-sm font-medium text-slate-300 transition hover:bg-slate-900 hover:text-white"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageDetailsModal;