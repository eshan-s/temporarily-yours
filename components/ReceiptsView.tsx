"use client";

import { ArrowLeft, ExternalLink, Scale } from "lucide-react";
import { REAL_WORLD_CASES } from "@/data/receipts";

interface ReceiptsViewProps {
  onBackToStore: () => void;
}

export default function ReceiptsView({ onBackToStore }: ReceiptsViewProps) {
  return (
    <div className="space-y-10">
      {/* Thesis Intro Card */}
      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8">
        <div className="flex items-center gap-2 text-amber-400">
          <Scale className="h-5 w-5" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            The Fine Print — Behind the Satire
          </span>
        </div>

        <h2 className="mt-3 text-3xl font-bold text-white">
          You didn&rsquo;t buy it. You rented permission.
        </h2>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-300">
          When we click &ldquo;Buy Now&rdquo; on a digital storefront, the
          interface borrows the exact language of physical retail to make us
          feel like owners. In reality, End User License Agreements (EULAs)
          classify digital games, movies, and eBooks as conditionally revocable
          licenses. Companies can delist, alter, or remotely wipe the media you
          paid for whenever servers shut down or licensing deals expire.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={onBackToStore}
            className="flex items-center gap-2 rounded-xl bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Storefront
          </button>
        </div>
      </section>

      {/* Real-World Cases Grid */}
      <section className="space-y-4">
        <div>
          <h3 className="text-xl font-bold text-white">Real-World Receipts</h3>
          <p className="text-sm text-zinc-400">
            The jokes on this site are barely exaggerations. Here is where they
            actually happened.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {REAL_WORLD_CASES.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span className="font-semibold text-blue-400">
                    {item.company}
                  </span>
                  <span>
                    {item.mediaType} &bull; {item.year}
                  </span>
                </div>

                <h4 className="mt-2 text-lg font-bold text-white">
                  {item.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {item.summary}
                </p>
              </div>

              <div className="mt-5 rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5 text-xs text-zinc-400">
                <span className="font-semibold text-zinc-200">Takeaway: </span>
                {item.takeaway}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Project Context / Takeaway */}
      <section className="rounded-2xl border border-blue-900/40 bg-blue-950/20 p-6 text-sm text-zinc-300">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h4 className="font-bold text-white">About This Project</h4>
            <p className="mt-1 leading-relaxed text-zinc-400">
              <em>Temporarily Yours</em> was created for CT 11 (Digital Media
              Perspectives) to make the hidden terms of digital ownership
              visible through interactive design. If a company can take
              something back without your consent, you never really owned it.
            </p>
          </div>
          <ExternalLink className="h-5 w-5 shrink-0 text-blue-400" />
        </div>
      </section>
    </div>
  );
}