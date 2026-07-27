"use client";

import { useState } from "react";
import Link from "next/link";
import { requestPasswordReset } from "../login/actions";
import { Button } from "@/components/ui/Button";
import { Leaf } from "lucide-react";

export default function ForgotPasswordPage() {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    setSuccess(null);
    const result = await requestPasswordReset(formData);
    if (result?.error) {
      setError(result.error);
    } else if (result?.success) {
      setSuccess(result.success);
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-ivory)] px-4 py-24">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-[var(--color-accent)]/20">
        <div className="flex justify-center mb-6">
          <div className="bg-[var(--color-ivory)] p-3 rounded-full">
            <Leaf className="w-8 h-8 text-[var(--color-primary)]" />
          </div>
        </div>
        
        <h1 className="font-serif text-3xl font-bold text-center text-[var(--color-charcoal)] mb-2">
          Reset Password
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Enter your email and we'll send you instructions to reset your password.
        </p>

        {success && (
          <div className="bg-green-50 text-green-700 p-4 rounded-lg mb-6 text-sm text-center">
            {success}
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6 text-sm text-center">
            {error}
          </div>
        )}

        {!success && (
          <form action={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
              <input
                type="email"
                name="email"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all outline-none"
                placeholder="you@example.com"
              />
            </div>

            <Button type="submit" className="w-full py-4 text-lg" disabled={loading}>
              {loading ? "Sending..." : "Send Reset Link"}
            </Button>
          </form>
        )}

        <div className="mt-8 text-center text-sm text-gray-500">
          Remember your password?{" "}
          <Link href="/login" className="text-[var(--color-primary)] font-semibold hover:underline">
            Back to login
          </Link>
        </div>
      </div>
    </div>
  );
}
