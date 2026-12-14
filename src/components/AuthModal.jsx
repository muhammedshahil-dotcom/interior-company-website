import { useEffect, useState } from "react";
import { HiX } from "react-icons/hi";
import { useAuth } from "../context/useAuth";

export default function AuthModal({ mode, onClose, onModeChange }) {
  const { login, register, loading } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const isRegistering = mode === "register";

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      if (isRegistering) await register(form);
      else await login({ email: form.email, password: form.password });
      onClose();
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#171914]/65 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        className="auth-modal-enter relative w-full max-w-md rounded-[1.75rem] border border-[#e8e3d8] bg-[#f9f8f4] p-6 shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[#716e64] transition hover:bg-[#eeece4] hover:text-[#282820]"
        >
          <HiX className="h-5 w-5" />
        </button>

        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#92774f]">
          Elora Interiors
        </p>
        <h2 id="auth-modal-title" className="mt-2 font-serif text-3xl font-medium text-[#282820]">
          {isRegistering ? "Create your account" : "Welcome back"}
        </h2>
        <p className="mt-1 text-sm text-[#716e64]">
          {isRegistering ? "Join the conversation and share your experience." : "Sign in to share a review or send us a message."}
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          {isRegistering && (
            <label className="flex flex-col gap-2 text-sm text-[#514f47]" htmlFor="auth-name">
              Full name
              <input
                required
                autoComplete="name"
                id="auth-name"
                value={form.name}
                onChange={(event) => setForm((value) => ({ ...value, name: event.target.value }))}
                className="rounded-xl border border-[#ded9cd] bg-white px-3 py-3 text-sm text-[#282820] outline-none transition focus:border-[#92774f]"
              />
            </label>
          )}
          <label className="flex flex-col gap-2 text-sm text-[#514f47]" htmlFor="auth-email">
            Email
            <input
              required
              type="email"
              autoComplete="email"
              id="auth-email"
              value={form.email}
              onChange={(event) => setForm((value) => ({ ...value, email: event.target.value }))}
              className="rounded-xl border border-[#ded9cd] bg-white px-3 py-3 text-sm text-[#282820] outline-none transition focus:border-[#92774f]"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-[#514f47]" htmlFor="auth-password">
            Password
            <input
              required
              type="password"
              autoComplete={isRegistering ? "new-password" : "current-password"}
              id="auth-password"
              value={form.password}
              onChange={(event) => setForm((value) => ({ ...value, password: event.target.value }))}
              className="rounded-xl border border-[#ded9cd] bg-white px-3 py-3 text-sm text-[#282820] outline-none transition focus:border-[#92774f]"
            />
          </label>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#292a22] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#706044] disabled:cursor-wait disabled:opacity-60"
          >
            {loading ? "Please wait..." : isRegistering ? "Create account" : "Login"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-[#716e64]">
          {isRegistering ? "Already have an account?" : "New to Elora?"}{" "}
          <button
            type="button"
            onClick={() => {
              setError("");
              onModeChange(isRegistering ? "login" : "register");
            }}
            className="font-semibold text-[#65563c] underline decoration-[#c6aa79] underline-offset-4"
          >
            {isRegistering ? "Login" : "Create an account"}
          </button>
        </p>
      </section>
    </div>
  );
}
