const Sidebar = ({ onUpload, onPhotos, onCollections, activeView }) => {
  return (
    <aside className="shrink-0 border-b border-slate-800 bg-slate-950 md:w-60 md:border-b-0 md:border-r">
      <div className="flex h-full flex-col p-4">

        <nav className="flex gap-2 md:flex-col" aria-label="Gallery navigation">
          <button
            type="button"
            onClick={onUpload}
            aria-current={activeView === "upload" ? "page" : undefined}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${activeView === "upload" ? "bg-indigo-600 text-white" : "text-slate-300 hover:bg-slate-900 hover:text-white"}`}
          >
            <span>
              ▦
            </span>

            Upload
          </button>
          <button
            type="button"
            onClick={onPhotos}
            aria-current={activeView === "photos" ? "page" : undefined}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${activeView === "photos" ? "bg-indigo-600 text-white" : "text-slate-300 hover:bg-slate-900 hover:text-white"}`}
          >
            <span aria-hidden="true">▦</span>
            All Photos
          </button>
          <button type="button" onClick={onCollections} aria-current={activeView === "collections" ? "page" : undefined} className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${activeView === "collections" ? "bg-indigo-600 text-white" : "text-slate-300 hover:bg-slate-900 hover:text-white"}`}>
            <span aria-hidden="true">▣</span> Collections
          </button>
        </nav>

      </div>
    </aside>
  );
};

export default Sidebar;
