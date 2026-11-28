const EmptyGallery = ({ onUpload }) => {
  return (
    <div className="flex min-h-105 items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/30 p-8">

      <div className="max-w-md text-center">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-500/10 text-4xl">
          🖼️
        </div>

        <h2 className="mt-6 text-xl font-semibold text-white">
          Your gallery is empty
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          Upload your first photo to start building your gallery.
        </p>

        <button
          type="button"
          onClick={onUpload}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
        >
          <span className="text-lg">
            +
          </span>

          Upload photo
        </button>

      </div>

    </div>
  );
};

export default EmptyGallery;