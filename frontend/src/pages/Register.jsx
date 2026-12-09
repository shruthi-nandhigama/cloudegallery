import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import { registerUser } from "../services/authService";

const EyeIcon = ({ visible }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
    {!visible && <path d="M3 3l18 18" />}
  </svg>
);

const Register = () => {
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError("");

    const form = new FormData(event.currentTarget);
    const name = form.get("name").trim();
    const email = form.get("email").trim();
    const password = form.get("password");
    const confirmPassword = form.get("confirmPassword");
    const nextErrors = {};

    if (!name) nextErrors.name = "Please enter your name.";
    if (!email) nextErrors.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!password) nextErrors.password = "Please enter a password.";
    else if (password.length < 6) nextErrors.password = "Password must be at least 6 characters.";
    if (!confirmPassword) nextErrors.confirmPassword = "Please confirm your password.";
    else if (password !== confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    try {
      setIsLoading(true);
      await registerUser(name, email, password);
      navigate("/login", { state: { registrationSuccess: true } });
    } catch (error) {
      setServerError(error.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div>

        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold">
            Create account
          </h2>

          <p className="mt-2 text-slate-500">
            Start building your personal gallery.
          </p>
        </div>

        {serverError && <p role="alert" className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">{serverError}</p>}

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5"
        >

          {/* Name */}
          <div>
            <label htmlFor="register-name" className="mb-2 block text-sm font-medium text-slate-300">
              Name
            </label>

            <input
              id="register-name"
              name="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "register-name-error" : undefined}
              type="text"
              placeholder="Your name"
              className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-indigo-500"
            />
            {errors.name && <p id="register-name-error" role="alert" className="mt-2 text-sm text-red-400">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="register-email" className="mb-2 block text-sm font-medium text-slate-300">
              Email
            </label>

            <input
              id="register-email"
              name="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "register-email-error" : undefined}
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-indigo-500"
            />
            {errors.email && <p id="register-email-error" role="alert" className="mt-2 text-sm text-red-400">{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="register-password" className="mb-2 block text-sm font-medium text-slate-300">
              Password
            </label>

            <div className="relative">
            <input
              id="register-password"
              name="password"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "register-password-error" : undefined}
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a password"
              className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 pr-12 text-sm text-white outline-none placeholder:text-slate-600 focus:border-indigo-500"
            />
            <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-4 text-slate-400 hover:text-white"><EyeIcon visible={showPassword} /></button>
            </div>
            {errors.password && <p id="register-password-error" role="alert" className="mt-2 text-sm text-red-400">{errors.password}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="register-confirm-password" className="mb-2 block text-sm font-medium text-slate-300">
              Confirm password
            </label>

            <div className="relative">
            <input
              id="register-confirm-password"
              name="confirmPassword"
              aria-invalid={Boolean(errors.confirmPassword)}
              aria-describedby={errors.confirmPassword ? "register-confirm-password-error" : undefined}
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Confirm your password"
              className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 pr-12 text-sm text-white outline-none placeholder:text-slate-600 focus:border-indigo-500"
            />
            <button type="button" aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"} aria-pressed={showConfirmPassword} onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-4 text-slate-400 hover:text-white"><EyeIcon visible={showConfirmPassword} /></button>
            </div>
            {errors.confirmPassword && <p id="register-confirm-password-error" role="alert" className="mt-2 text-sm text-red-400">{errors.confirmPassword}</p>}
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? "Creating account..." : "Create account"}
          </button>

        </form>

        {/* Login */}
        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{" "}

          <Link
            to="/login"
            className="font-medium text-indigo-400 hover:text-indigo-300"
          >
            Sign in
          </Link>
        </p>

      </div>
    </AuthLayout>
  );
};

export default Register;
