"use client";

import { useState } from "react";
import { X, AlertTriangle, ShieldAlert, CheckCircle2 } from "lucide-react";
import { MediaItem } from "@/data/catalog";

interface CheckoutModalProps {
  item: MediaItem;
  onClose: () => void;
  onComplete: (item: MediaItem) => void;
}

export default function CheckoutModal({
  item,
  onClose,
  onComplete,
}: CheckoutModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [agreedToEula, setAgreedToEula] = useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-zinc-100 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-zinc-400 hover:text-white"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {/* STEP 1: Looks like a normal corporate checkout */}
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Express Checkout
              </span>
              <h2 className="mt-1 text-xl font-bold">{item.title}</h2>
              <p className="text-sm text-zinc-400">{item.publisher}</p>
            </div>

            <div className="space-y-2 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-400">Digital Copy</span>
                <span>${item.price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Actual Ownership Rights</span>
                <span className="text-zinc-500">$0.00 (Not Included)</span>
              </div>
              <div className="flex justify-between border-t border-zinc-800 pt-2 text-base font-bold">
                <span>Total</span>
                <span>${item.price.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-500"
            >
              Buy Now — ${item.price.toFixed(2)}
            </button>
          </div>
        )}

        {/* STEP 2: The satirical EULA reveal */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-amber-400">
              <AlertTriangle className="h-5 w-5" />
              <h2 className="text-lg font-bold">
                Quick Clarification Before You &ldquo;Buy&rdquo;
              </h2>
            </div>

            <div className="max-h-48 space-y-3 overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-xs leading-relaxed text-zinc-300">
              <p className="font-semibold text-white">
                SECTION 42.B — REVOCABLE NON-OWNERSHIP AGREEMENT
              </p>
              <p>
                By clicking &ldquo;Buy Now,&rdquo; you acknowledge that the word{" "}
                <strong>&ldquo;Buy&rdquo;</strong> is purely decorative. You are
                not purchasing a copy of <em>{item.title}</em>. You are renting
                a temporary, revocable license to view pixels at our discretion.
              </p>
              <p>{item.finePrint}</p>
              <p>
                We reserve the right to alter, delist, or remotely delete this
                item from your library at any time, for any reason, without
                refund.
              </p>
            </div>

            <label className="flex cursor-pointer items-start gap-3 text-sm text-zinc-300">
              <input
                type="checkbox"
                checked={agreedToEula}
                onChange={(e) => setAgreedToEula(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-zinc-700 bg-zinc-900"
              />
              <span>
                I accept that I own nothing and waive my right to be mad about
                it on Reddit.
              </span>
            </label>

            <button
              disabled={!agreedToEula}
              onClick={() => setStep(3)}
              className="w-full rounded-xl bg-amber-500 py-3 font-semibold text-black transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Confirm Temporary Permission
            </button>
          </div>
        )}

        {/* STEP 3: Final confirmation before adding to library */}
        {step === 3 && (
          <div className="space-y-5 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-7 w-7" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xl font-bold">License Granted!</h2>
              <p className="text-sm text-zinc-400">
                <em>{item.title}</em> has been added to your library. Enjoy it
                while we let you.
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 rounded-lg border border-red-900/50 bg-red-950/30 p-3 text-xs text-red-300">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>
                Heads up: License server check scheduled in 3 seconds...
              </span>
            </div>

            <button
              onClick={() => onComplete(item)}
              className="w-full rounded-xl bg-white py-3 font-semibold text-black transition hover:bg-zinc-200"
            >
              Go to My Library
            </button>
          </div>
        )}
      </div>
    </div>
  );
}