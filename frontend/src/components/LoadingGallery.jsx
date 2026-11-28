const LoadingCard = () => {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">

      <div className="aspect-square animate-pulse bg-slate-800" />

      <div className="space-y-3 p-4">

        <div className="h-4 w-3/4 animate-pulse rounded bg-slate-800" />

        <div className="h-3 w-1/2 animate-pulse rounded bg-slate-800" />

      </div>

    </div>
  );
};

const LoadingGallery = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <LoadingCard key={index} />
      ))}
    </div>
  );
};

export default LoadingGallery;