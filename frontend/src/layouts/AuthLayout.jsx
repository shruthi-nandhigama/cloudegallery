const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="flex min-h-screen">

        {/* Left Side */}
        <div className="hidden w-1/2 flex-col justify-between bg-linear-to-br from-indigo-600 via-purple-600 to-pink-500 p-12 lg:flex">

          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-xl backdrop-blur">
                ☁️
              </div>

              <h1 className="text-2xl font-bold">
                CloudGallery
              </h1>
            </div>
          </div>

          <div className="max-w-lg">
            <h2 className="text-5xl font-bold leading-tight">
              Your memories.
              <br />

              <span className="text-white/80">
                Everywhere.
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-white/80">
              Store and access your favorite photos securely from anywhere.
            </p>
          </div>

          <p className="text-sm text-white/60">
            © 2026 CloudGallery
          </p>

        </div>

        {/* Right Side */}
        <div className="flex w-full items-center justify-center px-6 lg:w-1/2">
          <div className="w-full max-w-md">
            {children}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AuthLayout;