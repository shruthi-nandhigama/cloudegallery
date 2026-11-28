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

import { useAuth } from "../hooks/useAuth";
import { getImages } from "../services/imageService";

const Dashboard = () => {
  const { accessToken } = useAuth();

  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const [selectedImage, setSelectedImage] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");

  // Fetch images from backend
  useEffect(() => {
    const fetchImages = async () => {
      try {
        setIsLoading(true);
        setError("");

        const response = await getImages(accessToken);

        setImages(response.data);
      } catch (error) {
        console.error("Failed to fetch images:", error);

        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    if (accessToken) {
      fetchImages();
    }
  }, [accessToken]);

  const handleImageClick = (image) => {
    setSelectedImage(image);
    setIsDetailsOpen(true);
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
    setSelectedImage(image);
    setIsDeleteOpen(true);
  };

  const handleCloseDelete = () => {
    setIsDeleteOpen(false);
    setSelectedImage(null);
  };

  const handleConfirmDelete = () => {
    console.log("Delete image:", selectedImage);

    handleCloseDelete();
  };

  const filteredImages = images.filter((image) => {
    const search = searchTerm.toLowerCase();

    return (
      image.title.toLowerCase().includes(search) ||
      (image.description || "").toLowerCase().includes(search)
    );
  });

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="min-w-0 flex-1">
          <div className="p-6 lg:p-8">

            {/* Header */}
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm text-indigo-400">
                  Your gallery
                </p>

                <h1 className="mt-1 text-3xl font-bold">
                  Good evening, 👋
                </h1>

                <p className="mt-2 text-slate-500">
                  Keep your favorite memories safe in one place.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsUploadOpen(true)}
                className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-medium transition hover:bg-indigo-500"
              >
                <span className="text-lg">+</span>
                Upload photo
              </button>
            </div>

            {/* Search */}
            <div className="mt-8">
              <div className="relative max-w-2xl">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                  🔍
                </span>

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(event) =>
                    setSearchTerm(event.target.value)
                  }
                  placeholder="Search your photos..."
                  className="w-full rounded-xl border border-slate-800 bg-slate-900 py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Gallery heading */}
            <div className="mb-5 mt-10">
              <h2 className="text-lg font-semibold">
                All Photos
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
            ) : filteredImages.length === 0 ? (
              <EmptyGallery
                onUpload={() => setIsUploadOpen(true)}
              />
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredImages.map((image) => (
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
          </div>
        </main>
      </div>

      {/* Upload */}
      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
      />

      {/* Edit */}
      <EditImageModal
        image={selectedImage}
        isOpen={isEditOpen}
        onClose={handleCloseEdit}
      />

      {/* Details */}
      <ImageDetailsModal
        image={selectedImage}
        isOpen={isDetailsOpen}
        onClose={handleCloseDetails}
      />

      {/* Delete */}
      <DeleteModal
        image={selectedImage}
        isOpen={isDeleteOpen}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default Dashboard;