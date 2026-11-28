const ImageCard = ({
  image,
  onClick,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition hover:-translate-y-1 hover:border-slate-700">

      {/* Image */}
      <div
        className="relative aspect-square cursor-pointer overflow-hidden"
        onClick={() => onClick(image)}
      >
        <img
          src={image.imageUrl}
          alt={image.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Actions */}
        <div className="absolute inset-x-0 bottom-0 flex justify-end gap-2 bg-linear-to-t from-black/70 to-transparent p-4 opacity-0 transition group-hover:opacity-100">

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onEdit(image);
            }}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/20 backdrop-blur transition hover:bg-white/30"
            title="Edit photo"
          >
            ✏️
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onDelete(image);
            }}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/80 backdrop-blur transition hover:bg-red-500"
            title="Delete photo"
          >
            🗑️
          </button>

        </div>
      </div>

      {/* Content */}
      <div className="p-4">

        <h3 className="truncate font-medium text-white">
          {image.title}
        </h3>

        <p className="mt-1 truncate text-sm text-slate-500">
          {image.description || "No description"}
        </p>

      </div>

    </div>
  );
};

export default ImageCard;