import { useState } from "react";

const EditImageModal = ({
  image,
  isOpen,
  onClose,
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");

  if (!isOpen || !image) {
    return null;
  }

  const currentTitle = title || image.title;
  const currentDescription =
    description || image.description || "";

  const currentPreview =
    preview || image.imageUrl;

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    setSelectedFile(file);

    const imageUrl = URL.createObjectURL(file);

    setPreview(imageUrl);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log({
      imageId: image.id,
      title: currentTitle,
      description: currentDescription,
      file: selectedFile,
    });

    // S3 + API update will be connected later.

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">

      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-5">

          <div>
            <h2 className="text-lg font-semibold text-white">
              Edit photo
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Update your photo details.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            ✕
          </button>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="space-y-5 p-6">

            {/* Image */}
            <div>

              <label className="mb-2 block text-sm font-medium text-slate-300">
                Photo
              </label>

              <div className="relative overflow-hidden rounded-xl border border-slate-800">

                <img
                  src={currentPreview}
                  alt={currentTitle}
                  className="h-64 w-full object-cover"
                />

                <label className="absolute bottom-3 right-3 cursor-pointer">

                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleFileChange}
                    className="hidden"
                  />

                  <span className="rounded-lg bg-black/70 px-4 py-2 text-sm text-white backdrop-blur">
                    📷 Change image
                  </span>

                </label>

              </div>

            </div>

            {/* Title */}
            <div>

              <label className="mb-2 block text-sm font-medium text-slate-300">
                Title
              </label>

              <input
                type="text"
                value={title || image.title}
                onChange={(event) => setTitle(event.target.value)}
                className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-indigo-500"
              />

            </div>

            {/* Description */}
            <div>

              <label className="mb-2 block text-sm font-medium text-slate-300">
                Description
              </label>

              <textarea
                rows="3"
                value={description || image.description || ""}
                onChange={(event) =>
                  setDescription(event.target.value)
                }
                className="w-full resize-none rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-indigo-500"
              />

            </div>

          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t border-slate-800 px-6 py-5">

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-800 px-5 py-3 text-sm text-slate-400 hover:bg-slate-900 hover:text-white"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Save changes
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default EditImageModal;