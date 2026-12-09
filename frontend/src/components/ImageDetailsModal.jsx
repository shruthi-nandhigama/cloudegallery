import { useState } from "react";
import { shareImage } from "../services/imageService";

const ImageDetailsModal = ({ image, isOpen, onClose }) => {
  const [shareUrl, setShareUrl] = useState("");
  const [shareError, setShareError] = useState("");
  const [copied, setCopied] = useState(false);
  const [sharing, setSharing] = useState(false);

  const handleShare = async () => {
    setSharing(true); setShareError(""); setCopied(false);
    try {
      const data = await shareImage(image._id);
      setShareUrl(data.url);
      try { await navigator.clipboard.writeText(data.url); setCopied(true); } catch { /* The link remains available to copy manually. */ }
    } catch (error) { setShareError(error.message); }
    finally { setSharing(false); }
  };
  if (!isOpen || !image) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[95vh] w-full max-w-7xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl"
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
        <div className="grid md:grid-cols-[3fr_1fr]">

          {/* Image */}
          <div className="flex items-center justify-center bg-black p-4">
            <img
              src={image.imageUrl}
              alt={image.title}
              className="max-h-[80vh] w-full rounded-xl object-contain"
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

            <div className="mt-auto pt-8">
              <button type="button" disabled={sharing} onClick={handleShare} className="mb-3 w-full rounded-xl bg-indigo-600 px-5 py-3 text-sm font-medium text-white disabled:opacity-50">
                {sharing ? "Creating link..." : "Share photo"}
              </button>
              {shareError && <p role="alert" className="mb-3 text-sm text-red-400">{shareError}</p>}
              {shareUrl && <div className="mb-3"><p role="status" className="mb-2 text-sm text-slate-400">{copied ? "Link copied." : "Copy the link below."} Anyone with this link can view the photo for up to one hour.</p><input aria-label="Photo share link" readOnly value={shareUrl} onFocus={(event) => event.target.select()} className="w-full rounded-lg border border-slate-700 bg-slate-900 p-2 text-xs text-white" /></div>}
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
