const DeleteModal = ({
  image,
  isOpen,
  onClose,
  onConfirm,
  isDeleting,
  error,
}) => {
  if (!isOpen || !image) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={isDeleting ? undefined : onClose}
    >

      <div
        className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-5">

          <div>
            <h2 className="text-lg font-semibold text-white">
              Delete photo
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              This action cannot be undone.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            ✕
          </button>

        </div>

        {/* Content */}
        <div className="p-6">

          {error && <p role="alert" className="mb-4 text-sm text-red-400">{error}</p>}

          <div className="flex items-start gap-4">

            <img
              src={image.imageUrl}
              alt={image.title}
              className="h-20 w-20 shrink-0 rounded-xl object-cover"
            />

            <div className="min-w-0">

              <h3 className="truncate font-medium text-white">
                {image.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Are you sure you want to permanently delete this photo?
              </p>

            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t border-slate-800 px-6 py-5">

          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="rounded-xl border border-slate-800 px-5 py-3 text-sm text-slate-400 hover:bg-slate-900 hover:text-white"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-500"
          >
            {isDeleting ? "Deleting..." : "Delete photo"}
          </button>

        </div>

      </div>

    </div>
  );
};

export default DeleteModal;
