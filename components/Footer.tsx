"use client";

import { useState } from "react";

interface FooterProps {
  onOpenReceipts: () => void;
}

export default function Footer({ onOpenReceipts }: FooterProps) {
  const [showRefundJoke, setShowRefundJoke] = useState(false);

  return (
    <footer className="mt-20 border-t border-zinc-800 bg-zinc-950 py-8 text-xs text-zinc-500">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div>
          <p className="font-semibold text-zinc-300">TEMPORARILY YOURS™</p>
          <p className="mt-0.5">
            All rights reserved by us. None reserved by you.
          </p>
        </div>

        <div className="relative flex flex-wrap items-center gap-6">
          <button
            onClick={onOpenReceipts}
            className="transition hover:text-zinc-200"
          >
            Terms of Non-Ownership
          </button>

          <button
            onClick={() => {
              setShowRefundJoke(true);
              setTimeout(() => setShowRefundJoke(false), 2500);
            }}
            className="transition hover:text-zinc-200"
          >
            Refund Policy
          </button>

          <button
            onClick={onOpenReceipts}
            className="text-blue-400 transition hover:text-blue-300"
          >
            About This Project (CT 11)
          </button>

          {showRefundJoke && (
            <div className="absolute -top-11 right-20 rounded-lg border border-red-900 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-red-400 shadow-lg">
              Refund Policy: No.
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}