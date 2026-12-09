import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ImageCard from "../components/ImageCard";
import UploadModal from "../components/UploadModal";
import EditImageModal from "../components/EditImageModal";
import ImageDetailsModal from "../components/ImageDetailsModal";
import DeleteModal from "../components/DeleteModal";
import EmptyGallery from "../components/EmptyGallery";
import LoadingGallery from "../components/LoadingGallery";
import Collections from "../components/Collections";

import { useAuth } from "../hooks/useAuth";
import { deleteImage, getImages } from "../services/imageService";

const Dashboard = () => {
  const { isAuthenticated } = useAuth();

  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const [selectedImage, setSelectedImage] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [activeView, setActiveView] = useState("upload");
  const [page, setPage] = useState(1);
  const [sortOrder, setSortOrder] = useState("newest");

  // Fetch images from backend
  useEffect(() => {
    const fetchImages = async () => {
      try {
        setIsLoading(true);
        setError("");

        const response = await getImages();

        setImages(response.data);
      } catch (error) {
        console.error("Failed to fetch images:", error);

        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    if (isAuthenticated) {
      fetchImages();
    }
  }, [isAuthenticated]);

  const handleImageClick = (image) => {
    setSelectedImage(image);
    setIsDetailsOpen(true);
  };

  const handleUploadSuccess = async () => {
    try {
      const response = await getImages();
      setImages(response.data);
      setError("");
    } catch (error) {
      setError(`Photo uploaded, but the gallery could not be refreshed: ${error.message}`);
    }
  };

  const handleCloseDetails = () => {
    setIsDetailsOpen(false);
    setSelectedImage(null);
  };

  const handleEdit = (image) => {
    setSelectedImage(image);
    setIsEditOpen(true);
  };

  const handleCloseEdit = () => {
    setIsEditOpen(false);
    setSelectedImage(null);
  };

  const handleDelete = (image) => {
    setDeleteError("");
    setSelectedImage(image);
    setIsDeleteOpen(true);
  };

  const handleCloseDelete = () => {
    setIsDeleteOpen(false);
    setSelectedImage(null);
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    setDeleteError("");
    try {
      await deleteImage(selectedImage._id);
      setImages((current) => current.filter((image) => image._id !== selectedImage._id));
      handleCloseDelete();
    } catch (error) {
      setDeleteError(error.message);
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredImages = images.filter((image) => {
    const search = searchTerm.toLowerCase();

    return (
      image.title.toLowerCase().includes(search) ||
      (image.description || "").toLowerCase().includes(search)
    );
  });
  filteredImages.sort((a, b) => {
    if (sortOrder === "title-asc") return a.title.localeCompare(b.title, undefined, { sensitivity: "base" });
    if (sortOrder === "title-desc") return b.title.localeCompare(a.title, undefined, { sensitivity: "base" });
    const dateDifference = new Date(a.createdAt) - new Date(b.createdAt);
    return sortOrder === "oldest" ? dateDifference : -dateDifference;
  });
  const pageSize = 8;
  const totalPages = Math.max(1, Math.ceil(filteredImages.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageImages = filteredImages.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-slate-950 text-white">
      <Navbar />

      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <Sidebar
          activeView={activeView}
          onUpload={() => setActiveView("upload")}
          onPhotos={() => { setActiveView("photos"); setSearchTerm(""); setPage(1); }}
          onCollections={() => setActiveView("collections")}
        />

        <main className="min-w-0 flex-1 overflow-y-auto">
          {activeView === "upload" ? (
            <UploadModal onUploadSuccess={handleUploadSuccess} />
          ) : activeView === "collections" ? (
            isLoading ? <LoadingGallery /> : error ? <p role="alert" className="p-6 text-red-400">{error}</p> : <Collections images={images} onPreview={handleImageClick} />
          ) : (
          <div className="p-6 lg:p-8">

            <h1 className="text-3xl font-bold">All Photos</h1>

            {/* Search */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="relative w-full max-w-2xl">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                  🔍
                </span>

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(event) =>
                    { setSearchTerm(event.target.value); setPage(1); }
                  }
                  placeholder="Search your photos..."
                  className="w-full rounded-xl border border-slate-800 bg-slate-900 py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-indigo-500"
                />
              </div>
              <div className="shrink-0">
                <label htmlFor="photo-sort" className="mb-2 block text-sm font-medium text-slate-300">Sort by</label>
                <select id="photo-sort" value={sortOrder} onChange={(event) => { setSortOrder(event.target.value); setPage(1); }} className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-indigo-500 sm:w-auto">
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                  <option value="title-asc">Title A–Z</option>
                  <option value="title-desc">Title Z–A</option>
                </select>
              </div>
            </div>

            {/* Gallery heading */}
            <div className="mb-5 mt-10">
              <h2 className="text-lg font-semibold">
                Your photos
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {filteredImages.length} photos
              </p>
            </div>

            {/* Error */}
            {error && (
              <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                {error}
              </div>
            )}

            {/* Gallery */}
            {isLoading ? (
              <LoadingGallery />
            ) : images.length === 0 ? (
              <EmptyGallery
                onUpload={() => setActiveView("upload")}
              />
            ) : filteredImages.length === 0 ? (
              <div role="status" className="flex min-h-105 items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/30 p-8 text-center text-sm text-slate-400">
                No photos match your search.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {pageImages.map((image) => (
                  <ImageCard
                    key={image._id}
                    image={image}
                    onClick={handleImageClick}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
            {filteredImages.length > pageSize && (
              <nav aria-label="Photo pages" className="mt-6 flex items-center justify-center gap-4 text-sm">
                <button type="button" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} className="rounded-lg border border-slate-700 px-4 py-2 disabled:opacity-40">Previous</button>
                <span aria-live="polite">Page {currentPage} of {totalPages}</span>
                <button type="button" disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)} className="rounded-lg border border-slate-700 px-4 py-2 disabled:opacity-40">Next</button>
              </nav>
            )}
          </div>
          )}
        </main>
      </div>

      {/* Edit */}
      {isEditOpen && <EditImageModal
        image={selectedImage}
        isOpen={isEditOpen}
        onClose={handleCloseEdit}
        onSave={(updated) => setImages((current) => current.map((image) => image._id === updated._id ? updated : image))}
      />}

      {/* Details */}
      {isDetailsOpen && <ImageDetailsModal
        image={selectedImage}
        isOpen={isDetailsOpen}
        onClose={handleCloseDetails}
      />}

      {/* Delete */}
      <DeleteModal
        image={selectedImage}
        isOpen={isDeleteOpen}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
        error={deleteError}
      />
    </div>
  );
};

export default Dashboard;
