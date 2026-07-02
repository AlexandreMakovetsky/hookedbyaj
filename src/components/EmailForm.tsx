"use client";

import { useState } from "react";

export default function EmailForm({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: wire up to the real email list provider once one is chosen.
    setStatus("submitted");
  }

  if (status === "submitted") {
    return (
      <p
        className={`rounded-md border-2 border-ink bg-white px-4 py-3 font-semibold text-ink ${className}`}
      >
        You&apos;re on the list! We&apos;ll let you know when we launch.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col gap-3 sm:flex-row ${className}`}
    >
      <label htmlFor="email" className="sr-only">
        Email address
      </label>
      <input
        id="email"
        name="email"
        type="email"
        required
        placeholder="Enter your email"
        className="w-full rounded-md border-2 border-ink bg-white px-4 py-3 text-ink placeholder:text-ink/50 focus:outline-none focus:ring-2 focus:ring-blue sm:max-w-xs"
      />
      <button
        type="submit"
        className="whitespace-nowrap rounded-md border-2 border-ink bg-gold px-6 py-3 font-display text-sm tracking-wide text-ink shadow-[3px_3px_0_var(--color-ink)] transition-transform hover:-translate-y-0.5 active:translate-y-0 active:shadow-none"
      >
        STAY HOOKED
      </button>
    </form>
  );
}
