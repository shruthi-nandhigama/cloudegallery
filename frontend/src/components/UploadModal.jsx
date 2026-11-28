import { useState } from "react";

import { useAuth } from "../hooks/useAuth";
import { uploadImage } from "../services/imageService";

const UploadModal = ({ isOpen, onClose, onUploadSuccess }) => {
  const { accessToken } = useAuth();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) {
    return null;
  }

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    if (!selectedFile) {
      setError("Please select an image");
      return;
    }

    try {
      setIsLoading(true);

      const response = await uploadImage(
        accessToken,
        title,
        description,
        selectedFile
      );

      console.log("Upload successful:", response);

      if (onUploadSuccess) {
        onUploadSuccess(response.data);
      }

      handleClose();
    } catch (error) {
      console.error("Upload failed:", error);

      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setTitle("");
    setDescription("");
    setSelectedFile(null);
    setPreview("");
    setError("");
    setIsLoading(false);

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">
              Upload photo
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Add a new photo to your gallery.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="text-xl text-slate-500 transition hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-5"
        >

          {/* Image */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Photo
            </label>

            <label className="flex min-h-48 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-700 bg-slate-900 transition hover:border-indigo-500">

              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="h-48 w-full object-cover"
                />
              ) : (
                <div className="text-center">
                  <div className="text-3xl">
                    📷
                  </div>

                  <p className="mt-2 text-sm text-slate-400">
                    Click to select an image
                  </p>

                  <p className="mt-1 text-xs text-slate-600">
                    JPG, PNG or WEBP
                  </p>
                </div>
              )}

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          {/* Title */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(event) =>
                setTitle(event.target.value)
              }
              placeholder="Enter photo title"
              className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-indigo-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Description
            </label>

            <textarea
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              placeholder="Enter a description"
              rows="3"
              className="w-full resize-none rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-indigo-500"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">

            <button
              type="button"
              onClick={handleClose}
              disabled={isLoading}
              className="rounded-xl border border-slate-800 px-5 py-3 text-sm font-medium text-slate-300 transition hover:bg-slate-900 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-medium transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? "Uploading..." : "Upload photo"}
            </button>

          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadModal;