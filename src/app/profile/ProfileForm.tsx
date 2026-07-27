"use client";

import { useState } from "react";
import { User, Mail, Phone, CheckCircle2, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { updateProfile } from "./actions";

interface ProfileFormProps {
  initialEmail: string;
  initialFirstName: string;
  initialLastName: string;
  initialPhone: string;
}

export function ProfileForm({ initialEmail, initialFirstName, initialLastName, initialPhone }: ProfileFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [emailMessage, setEmailMessage] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    setSuccess(null);
    setEmailMessage(null);
    
    const result = await updateProfile(formData);
    
    if (result.error) {
      setError(result.error);
    } else {
      setSuccess(result.success || "Profile updated!");
      if (result.emailMessage) {
        setEmailMessage(result.emailMessage);
      }
    }
    setLoading(false);
  }

  return (
    <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100 max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-6">
        <div className="bg-[var(--color-primary)]/10 p-4 rounded-full">
          <User className="w-8 h-8 text-[var(--color-primary)]" />
        </div>
        <div>
          <h2 className="font-serif text-3xl font-bold text-[var(--color-charcoal)]">Profile Settings</h2>
          <p className="text-gray-500">Update your personal details</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6 text-sm flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {success && (
        <div className="bg-green-50 text-green-700 p-4 rounded-lg mb-6 text-sm flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <div>
            <p className="font-semibold">{success}</p>
            {emailMessage && <p className="mt-1 opacity-90">{emailMessage}</p>}
          </div>
        </div>
      )}

      <form action={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
            <input
              type="text"
              name="firstName"
              defaultValue={initialFirstName}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all outline-none bg-gray-50 focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
            <input
              type="text"
              name="lastName"
              defaultValue={initialLastName}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all outline-none bg-gray-50 focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Mail className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="email"
              name="email"
              defaultValue={initialEmail}
              required
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all outline-none bg-gray-50 focus:bg-white"
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Note: For security reasons, if you change your email address, we will send a verification link to your new inbox. The change won't fully take effect until you click that link.
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Phone className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="tel"
              name="phone"
              defaultValue={initialPhone}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all outline-none bg-gray-50 focus:bg-white"
              placeholder="+91 98765 43210"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <Button type="submit" className="w-full md:w-auto px-8 py-3" disabled={loading}>
            {loading ? "Saving Changes..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </div>
  );
}
