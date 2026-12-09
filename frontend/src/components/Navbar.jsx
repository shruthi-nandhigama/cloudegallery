import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { logoutUser } from "../services/authService";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [error, setError] = useState("");
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      setError("");
      setIsLoggingOut(true);
      await logoutUser();
      logout();
      navigate("/login", { replace: true });
    } catch (error) {
      setError(error.message || "Logout failed. Please try again.");
    } finally {
      setIsLoggingOut(false);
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
                disabled={isLoggingOut}
                className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-red-400 transition hover:bg-slate-800 hover:text-red-300"
              >
                <span>
                  ↪
                </span>

                {isLoggingOut ? "Logging out..." : "Logout"}
              </button>

              {error && <p role="alert" className="px-4 pb-3 text-sm text-red-400">{error}</p>}

            </div>
          )}

        </div>

      </div>
    </header>
  );
};

export default Navbar;
