import { useEffect, useState } from "react";

import { uploadImage } from "../services/imageService";

const UploadModal = ({ onUploadSuccess }) => {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [fileInputKey, setFileInputKey] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const selectFile = (file) => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 10 * 1024 * 1024) {
      setSelectedFile(null);
      setPreview("");
      setFileInputKey((key) => key + 1);
      setSuccess("");
      setError("Choose a JPG, PNG or WebP image no larger than 10 MB.");
      return;
    }
    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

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
        title,
        description,
        selectedFile
      );

      if (onUploadSuccess) {
        onUploadSuccess(response.data);
      }
      resetForm();
      setSuccess("Photo uploaded successfully.");
    } catch (error) {
      console.error("Upload failed:", error);

      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setSelectedFile(null);
    setPreview("");
    setError("");
    setFileInputKey((key) => key + 1);
    setIsDragging(false);
  };

  return (
    <div className="flex min-h-full items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-950 p-4 shadow-2xl sm:p-5">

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

        </div>

        {/* Error */}
        {error && (
          <div className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}
        {success && <div role="status" className="mt-5 rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-400">{success}</div>}

        <form
          onSubmit={handleSubmit}
          className="mt-4 space-y-3"
        >

          {/* Image */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Photo
            </label>

            <label
              onDragOver={(event) => { event.preventDefault(); if (!isLoading) { event.dataTransfer.dropEffect = "copy"; setIsDragging(true); } }}
              onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setIsDragging(false); }}
              onDrop={(event) => { event.preventDefault(); setIsDragging(false); if (!isLoading) selectFile(event.dataTransfer.files[0]); }}
              className={`flex h-[clamp(7rem,20vh,12rem)] cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-dashed bg-slate-900 transition hover:border-indigo-500 ${isDragging ? "border-indigo-400 ring-2 ring-indigo-500/40" : "border-slate-700"}`}
            >

              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="text-center">
                  <div className="text-3xl">
                    📷
                  </div>

                  <p className="mt-2 text-sm text-slate-400">
                    Drag and drop an image, or click to select
                  </p>

                  <p className="mt-1 text-xs text-slate-600">
                    JPG, PNG or WebP, up to 10 MB
                  </p>
                </div>
              )}

              <input
                key={fileInputKey}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => selectFile(event.target.files[0])}
                disabled={isLoading}
                aria-label="Choose an image to upload"
                className="sr-only"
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
              rows="2"
              className="w-full resize-none rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-indigo-500"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={() => { resetForm(); setSuccess(""); }}
              disabled={isLoading}
              className="rounded-xl border border-slate-800 px-5 py-3 text-sm font-medium text-slate-300 transition hover:bg-slate-900 disabled:opacity-50"
            >
              Clear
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
