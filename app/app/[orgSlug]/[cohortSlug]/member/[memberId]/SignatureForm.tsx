"use client";

import { useState } from "react";
import { signYearbook } from "./actions";

interface SignatureFormProps {
  recipientId: string;
  recipientName: string;
}

export default function SignatureForm({ recipientId, recipientName }: SignatureFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const result = await signYearbook({
        recipientId,
        authorName,
        message,
      });

      if (result.error) {
        setError(result.error);
      } else {
        setSuccess(true);
        setMessage("");
        setAuthorName("");
        setTimeout(() => {
          setIsOpen(false);
          setSuccess(false);
          // Refresh page to show new signature
          window.location.reload();
        }, 1500);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="w-full card-elevated rounded-sm p-8 text-left group hover:border-copper/30 transition-colors"
      >
        <div className="flex items-center gap-6">
          <div className="w-14 h-14 rounded-full bg-copper/10 flex items-center justify-center text-copper text-xl group-hover:bg-copper/20 transition-colors">
            ✍
          </div>
          <div>
            <p className="display-text text-lg text-charcoal group-hover:text-copper transition-colors">
              Sign {recipientName}'s Yearbook
            </p>
            <p className="text-slate text-sm mt-1">
              Leave a message they'll remember forever
            </p>
          </div>
        </div>
      </button>
    );
  }

  if (success) {
    return (
      <div className="card-elevated rounded-sm p-8 text-center bg-forest/5 border-forest/20">
        <div className="text-3xl mb-3">✓</div>
        <p className="text-forest font-medium">Signature added successfully</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-elevated rounded-sm p-8">
      <div className="flex items-center justify-between mb-8">
        <h3 className="display-text text-xl text-charcoal">
          Sign {recipientName}'s Yearbook
        </h3>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="text-slate hover:text-charcoal transition-colors text-2xl leading-none"
        >
          ×
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-sm text-red-800 text-sm">
          {error}
        </div>
      )}

      <div className="space-y-6">
        <div>
          <label htmlFor="authorName" className="block text-sm text-slate mb-2 tracking-wide uppercase">
            Your Name
          </label>
          <input
            type="text"
            id="authorName"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Enter your full name"
            required
            className="input-refined"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm text-slate mb-2 tracking-wide uppercase">
            Your Message
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write something memorable..."
            required
            rows={4}
            className="input-refined resize-none"
            style={{ fontFamily: "var(--font-handwriting), cursive", fontSize: "1.25rem" }}
          />
        </div>

        <div className="flex gap-4 pt-4">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="btn-secondary flex-1"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Signing..." : "Sign Yearbook"}
          </button>
        </div>
      </div>
    </form>
  );
}
