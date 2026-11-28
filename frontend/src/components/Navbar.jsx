import { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      // We will connect this to the backend logout API later.
      console.log("Logout");

      // After API logout:
      // navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <header className="border-b border-slate-800 bg-slate-950">
      <div className="flex h-16 items-center justify-between px-6">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600">
            ☁️
          </div>

          <span className="text-lg font-bold">
            CloudGallery
          </span>
        </div>

        {/* User */}
        <div className="relative">

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition hover:bg-slate-900"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold">
              S
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-medium">
                Shruthi
              </p>

              <p className="text-xs text-slate-500">
                Personal account
              </p>
            </div>

            <span className="text-xs text-slate-500">
              ▾
            </span>
          </button>

          {/* Dropdown */}
          {isMenuOpen && (
            <div className="absolute right-0 top-12 z-40 w-48 overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-xl">

              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-red-400 transition hover:bg-slate-800 hover:text-red-300"
              >
                <span>
                  ↪
                </span>

                Logout
              </button>

            </div>
          )}

        </div>

      </div>
    </header>
  );
};

export default Navbar;