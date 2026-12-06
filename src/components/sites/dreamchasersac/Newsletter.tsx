"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * "Become a Dream Chaser" MailerLite-style newsletter block.
 * The source embeds a MailerLite form (storage.mlcdn.com); here the CTA
 * state transition mirrors it without shipping the third-party script.
 */
export function Newsletter({ className }: { className?: string }) {
  const [sent, setSent] = useState(false);

  return (
    <div className={cn("mx-auto w-full max-w-[560px]", className)}>
      <div className="bg-white/60 px-8 py-12 text-center shadow-sm ring-1 ring-white/70 md:px-12">
        {sent ? (
          <>
            <h4 className="font-sans text-[30px] leading-[36px] text-black">Thank you!</h4>
            <p className="mt-4 text-[15px] leading-7 text-dc-ink">
              You have successfully joined our community.
            </p>
          </>
        ) : (
          <>
            <h4 className="font-sans text-[30px] leading-[36px] text-black">
              Become a Dream Chaser
            </h4>
            <p className="mx-auto mt-4 max-w-[420px] text-[15px] leading-7 text-dc-ink">
              Join our community and receive inspiration, reflections, and updates from Dream
              Chasers Academy.
            </p>
            <form
              className="mx-auto mt-7 flex max-w-[460px] flex-col gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  name="first_name"
                  placeholder="First Name"
                  required
                  className="h-[46px] flex-1 rounded-[4px] border border-black/30 bg-white px-3 text-[14px] text-dc-ink outline-none focus:border-dc-primary"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  required
                  className="h-[46px] flex-1 rounded-[4px] border border-black/30 bg-white px-3 text-[14px] text-dc-ink outline-none focus:border-dc-primary"
                />
              </div>
              <button
                type="submit"
                className="h-[46px] rounded-[4px] bg-black px-6 text-[14px] font-medium text-white transition-colors hover:bg-dc-ink-dark"
              >
                Stay Connected
              </button>
              <p className="text-[11px] text-dc-ink/70">
                By signing up, you agree to receive updates and promos from us. Unsubscribe at
                any time.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
