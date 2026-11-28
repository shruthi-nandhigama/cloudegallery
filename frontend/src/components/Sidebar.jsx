const Sidebar = () => {
  return (
    <aside className="hidden w-60 shrink-0 border-r border-slate-800 bg-slate-950 md:block">
      <div className="flex h-full flex-col p-4">

        <nav>
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-medium text-white"
          >
            <span>
              ▦
            </span>

            All Photos
          </button>
        </nav>

        {/* Storage */}
        <div className="mt-auto rounded-2xl bg-slate-900 p-4">

          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">
              Storage
            </span>

            <span className="text-xs text-slate-500">
              0%
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full w-0 rounded-full bg-indigo-500" />
          </div>

          <p className="mt-3 text-xs text-slate-500">
            0 MB of 10 GB used
          </p>

        </div>

      </div>
    </aside>
  );
};

export default Sidebar;