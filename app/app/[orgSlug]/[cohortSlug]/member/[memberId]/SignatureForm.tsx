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
          window.location.reload();
        }, 1500);
      }
    } catch {
      setError("something went wrong, try again");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="w-full scrapbook-card p-6 text-left group transition-all hover:scale-[1.01] tilt-1"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-mustard/20 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
            <span className="text-mustard">+</span>
          </div>
          <div>
            <p 
              className="text-xl text-ink group-hover:text-coral transition-colors"
              style={{ fontFamily: "var(--font-handwriting)" }}
            >
              sign {recipientName}'s yearbook
            </p>
            <p 
              className="text-ink/60 text-sm"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              leave a message
            </p>
          </div>
        </div>
      </button>
    );
  }

  if (success) {
    return (
      <div className="scrapbook-card p-8 text-center bg-sage/20 tilt-1">
        <p 
          className="text-xl text-ink"
          style={{ fontFamily: "var(--font-handwriting)" }}
        >
          signed — thanks
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="scrapbook-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 
          className="text-xl text-ink"
          style={{ fontFamily: "var(--font-handwriting)" }}
        >
          signing {recipientName}'s yearbook
        </h3>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="text-ink/40 hover:text-ink text-2xl leading-none"
        >
          ×
        </button>
      </div>

      {error && (
        <div 
          className="mb-6 p-4 bg-coral/20 border-2 border-dashed border-coral text-ink text-sm"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          {error}
        </div>
      )}

      <div className="space-y-6">
        <div>
          <label 
            htmlFor="authorName" 
            className="block text-sm text-ink/60 mb-2"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            your name
          </label>
          <input
            type="text"
            id="authorName"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="enter your name"
            required
            className="input-retro"
          />
        </div>

        <div>
          <label 
            htmlFor="message" 
            className="block text-sm text-ink/60 mb-2"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            your message
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="write something..."
            required
            rows={4}
            className="input-retro resize-none"
            style={{ fontFamily: "var(--font-handwriting)", fontSize: "20px" }}
          />
        </div>

        <div className="flex gap-4 pt-2">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="btn-outline flex-1"
          >
            cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-retro flex-1 disabled:opacity-50"
          >
            {isSubmitting ? "signing..." : "sign"}
          </button>
        </div>
      </div>
    </form>
  );
}
