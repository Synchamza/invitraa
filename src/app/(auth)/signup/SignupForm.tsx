"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function SignupForm() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const pwStrength = password.length === 0 ? 0
    : password.length < 6 ? 1
    : password.length < 10 ? 2
    : 3;

  const strengthLabel = ["", "Weak", "Good", "Strong"];
  const strengthColor = ["", "bg-red-400", "bg-yellow-400", "bg-green-500"];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);
  }

  if (success) {
    return (
      <div className="text-center py-8">
        <div className="w-14 h-14 rounded-full bg-wine/10 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={28} className="text-wine" />
        </div>
        <h2
          className="text-ink text-2xl font-light mb-2"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          Check your inbox
        </h2>
        <p className="font-body text-smoke text-sm leading-relaxed max-w-xs mx-auto">
          We&apos;ve sent a confirmation link to{" "}
          <span className="text-wine font-medium">{email}</span>. Click it to
          activate your account.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 font-body text-sm px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      {/* Full name */}
      <div>
        <label className="font-body text-xs font-medium text-smoke uppercase tracking-widest block mb-1.5">
          Full name
        </label>
        <input
          type="text"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Sophie Williams"
          className="w-full font-body text-sm bg-white border border-rose/30 text-ink placeholder:text-smoke/40 rounded-xl px-4 py-3 outline-none focus:border-wine focus:ring-2 focus:ring-wine/10 transition-all"
        />
      </div>

      {/* Email */}
      <div>
        <label className="font-body text-xs font-medium text-smoke uppercase tracking-widest block mb-1.5">
          Email
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full font-body text-sm bg-white border border-rose/30 text-ink placeholder:text-smoke/40 rounded-xl px-4 py-3 outline-none focus:border-wine focus:ring-2 focus:ring-wine/10 transition-all"
        />
      </div>

      {/* Password */}
      <div>
        <label className="font-body text-xs font-medium text-smoke uppercase tracking-widest block mb-1.5">
          Password
        </label>
        <div className="relative">
          <input
            type={showPw ? "text" : "password"}
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Min. 6 characters"
            className="w-full font-body text-sm bg-white border border-rose/30 text-ink placeholder:text-smoke/40 rounded-xl px-4 py-3 pr-11 outline-none focus:border-wine focus:ring-2 focus:ring-wine/10 transition-all"
          />
          <button
            type="button"
            onClick={() => setShowPw(!showPw)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-smoke/50 hover:text-smoke transition-colors"
          >
            {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        {/* Strength bar */}
        {password.length > 0 && (
          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 flex gap-1">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                    pwStrength >= i ? strengthColor[pwStrength] : "bg-rose/20"
                  }`}
                />
              ))}
            </div>
            <span className={`font-body text-xs ${
              pwStrength === 1 ? "text-red-400" :
              pwStrength === 2 ? "text-yellow-500" : "text-green-500"
            }`}>
              {strengthLabel[pwStrength]}
            </span>
          </div>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full font-body text-sm font-semibold bg-wine text-blush py-3.5 rounded-xl hover:bg-wine-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading && <Loader2 size={16} className="animate-spin" />}
        {loading ? "Creating account…" : "Create free account"}
      </button>

      {/* Divider */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-rose/20" />
        <span className="font-body text-xs text-smoke/50">or</span>
        <div className="flex-1 h-px bg-rose/20" />
      </div>

      {/* Google OAuth */}
      <button
        type="button"
        onClick={async () => {
          const supabase = createClient();
          await supabase.auth.signInWithOAuth({
            provider: "google",
            options: { redirectTo: `${window.location.origin}/auth/callback` },
          });
        }}
        className="w-full font-body text-sm font-medium bg-white border border-rose/30 text-ink py-3.5 rounded-xl hover:bg-rose/5 hover:border-rose/50 transition-all flex items-center justify-center gap-3"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4"/>
          <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" fill="#34A853"/>
          <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
          <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
        </svg>
        Continue with Google
      </button>
    </form>
  );
}
