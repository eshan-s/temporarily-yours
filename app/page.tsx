"use client";

import { useState } from "react";
import {
  ShoppingBag,
  Library,
  FileText,
  Lock,
  Ban,
  ArrowRight,
  Search,
  AlertCircle,
} from "lucide-react";
import { CATALOG, MediaItem } from "@/data/catalog";
import CheckoutModal from "@/components/CheckoutModal";
import ReceiptsView from "@/components/ReceiptsView";
import Footer from "@/components/Footer";

type ActiveTab = "store" | "library" | "receipts";
type CategoryFilter = "All" | "Game" | "Movie" | "TV Show" | "eBook";

interface OwnedItem {
  item: MediaItem;
  revoked: boolean;
  appealTicket?: string;
}

const FILTER_OPTIONS: { value: CategoryFilter; label: string }[] = [
  { value: "All", label: "All Media" },
  { value: "Game", label: "Games" },
  { value: "Movie", label: "Movies" },
  { value: "TV Show", label: "TV Shows" },
  { value: "eBook", label: "eBooks" },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("store");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
  const [library, setLibrary] = useState<OwnedItem[]>([]);

  const filteredCatalog = CATALOG.filter((item) => {
    const matchesCategory =
      categoryFilter === "All" || item.category === categoryFilter;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.publisher.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const hasRevokedItem = library.some((entry) => entry.revoked);
  const totalSpent = library.reduce((sum, entry) => sum + entry.item.price, 0);

  const handlePurchaseComplete = (item: MediaItem) => {
    setSelectedItem(null);
    setActiveTab("library");

    setLibrary((prev) => {
      if (prev.some((entry) => entry.item.id === item.id)) return prev;
      return [{ item, revoked: false }, ...prev];
    });

    setTimeout(() => {
      setLibrary((prev) =>
        prev.map((entry) =>
          entry.item.id === item.id ? { ...entry, revoked: true } : entry
        )
      );
    }, 3000);
  };

  const handleAppeal = (itemId: string) => {
    const ticketNumber = Math.floor(10000 + Math.random() * 90000).toString();
    setLibrary((prev) =>
      prev.map((entry) =>
        entry.item.id === itemId && !entry.appealTicket
          ? { ...entry, appealTicket: ticketNumber }
          : entry
      )
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-100">
      {/* Global Header */}
      <header className="sticky top-0 z-30 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <button
            onClick={() => setActiveTab("store")}
            className="text-left transition hover:opacity-80"
          >
            <h1 className="text-xl font-bold tracking-tight">
              TEMPORARILY YOURS
            </h1>
            <p className="text-xs text-zinc-400">
              The Premier Digital Storefront™
            </p>
          </button>

          <nav className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab("store")}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                activeTab === "store"
                  ? "bg-zinc-100 text-zinc-950"
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              Store
            </button>

            <button
              onClick={() => setActiveTab("library")}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                activeTab === "library"
                  ? "bg-zinc-100 text-zinc-950"
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
              }`}
            >
              <Library className="h-4 w-4" />
              My Library ({library.length})
            </button>

            <button
              onClick={() => setActiveTab("receipts")}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                activeTab === "receipts"
                  ? "bg-zinc-100 text-zinc-950"
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
              }`}
            >
              <FileText className="h-4 w-4" />
              The Fine Print
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
        {activeTab === "store" && (
          <>
            {/* Hero Banner */}
            <section className="mb-8 rounded-2xl border border-zinc-800 bg-gradient-to-r from-zinc-900 to-zinc-900/40 p-8">
              <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
                Digital Ownership Redefined
              </span>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Build your dream digital library today.
              </h2>
              <p className="mt-2 max-w-2xl text-zinc-400">
                Instant access to the latest games, 4K films, TV series, and
                eBooks. Click &ldquo;Buy Now&rdquo; to start enjoying your media
                immediately.
              </p>
            </section>

            {/* Category Filter Bar + Search */}
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-2">
                {FILTER_OPTIONS.map(({ value, label }) => (
                  <button
                    key={value}
                    onClick={() => setCategoryFilter(value)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                      categoryFilter === value
                        ? "bg-blue-600 text-white"
                        : "border border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-700 hover:text-white"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 60 titles..."
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2 pl-9 pr-3 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Product Grid */}
            {filteredCatalog.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-800 p-12 text-center text-sm text-zinc-500">
                No titles match &ldquo;{searchQuery}&rdquo; (probably because we
                already delisted them).
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCatalog.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 transition hover:border-zinc-700"
                  >
                    <div>
                      <div
                        className={`flex h-40 flex-col justify-between bg-gradient-to-br ${item.accentColor} p-5`}
                      >
                        <span className="w-fit rounded bg-black/30 px-2.5 py-1 text-xs font-medium backdrop-blur-sm">
                          {item.category}
                        </span>
                        <h3 className="line-clamp-2 text-xl font-bold text-white">
                          {item.title}
                        </h3>
                      </div>

                      <div className="p-5">
                        <p className="text-xs font-medium text-zinc-400">
                          {item.publisher}
                        </p>
                        <p className="mt-2 text-sm text-zinc-300">
                          {item.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-zinc-800 px-5 py-4">
                      <span className="text-lg font-bold">
                        ${item.price.toFixed(2)}
                      </span>
                      <button
                        onClick={() => setSelectedItem(item)}
                        className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "library" && (
          <section className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">My Library</h2>
              <p className="text-sm text-zinc-400">
                All the media you &ldquo;own.&rdquo;
              </p>
            </div>

            {/* Total Paid vs. Actually Owned Stats Bar */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Total Paid
                </p>
                <p className="mt-1 text-2xl font-bold text-white">
                  ${totalSpent.toFixed(2)}
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Items Legally Owned
                </p>
                <p className="mt-1 text-2xl font-bold text-red-400">0</p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Ownership Value
                </p>
                <p className="mt-1 text-2xl font-bold text-red-400">$0.00</p>
              </div>
            </div>

            {hasRevokedItem && (
              <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-bold text-amber-300">
                    Wait—why did my purchase just get revoked?
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-300">
                    This isn&rsquo;t just a joke. Real companies have done this
                    to paying customers.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab("receipts")}
                  className="flex shrink-0 items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-black transition hover:bg-amber-400"
                >
                  See Real-World Receipts
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {library.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-800 p-12 text-center text-zinc-500">
                Your library is empty. Go &ldquo;buy&rdquo; something from the
                store first.
              </div>
            ) : (
              <div className="space-y-4">
                {library.map(({ item, revoked, appealTicket }) => (
                  <div
                    key={item.id}
                    className={`rounded-2xl border p-6 transition-all ${
                      revoked
                        ? "border-red-900/60 bg-red-950/20"
                        : "border-zinc-800 bg-zinc-900/60"
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3
                            className={`text-lg font-bold ${
                              revoked
                                ? "text-zinc-500 line-through"
                                : "text-white"
                            }`}
                          >
                            {item.title}
                          </h3>
                          {revoked ? (
                            <span className="flex items-center gap-1 rounded-full bg-red-500/20 px-2.5 py-0.5 text-xs font-semibold text-red-400">
                              <Ban className="h-3 w-3" />
                              LICENSE REVOKED
                            </span>
                          ) : (
                            <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-400">
                              ACTIVE (FOR NOW)
                            </span>
                          )}
                        </div>

                        {revoked ? (
                          <p className="text-sm text-red-300">
                            {item.revocationReason}
                          </p>
                        ) : (
                          <p className="text-sm text-zinc-400">
                            Verifying DRM permissions with server...
                          </p>
                        )}
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2">
                        {revoked && (
                          <button
                            onClick={() => handleAppeal(item.id)}
                            disabled={Boolean(appealTicket)}
                            className="rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-zinc-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {appealTicket
                              ? "Appeal Denied"
                              : "Appeal / Request Refund"}
                          </button>
                        )}

                        <button
                          disabled={revoked}
                          className="flex items-center justify-center gap-2 rounded-xl bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-zinc-950 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
                        >
                          {revoked ? (
                            <>
                              <Lock className="h-4 w-4" />
                              Access Denied
                            </>
                          ) : (
                            "Launch"
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Deadpan Corporate Appeal Rejection */}
                    {appealTicket && (
                      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-zinc-800 bg-zinc-950/80 p-3.5 text-xs text-zinc-300">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                        <p>
                          <span className="font-semibold text-white">
                            Support Ticket #{appealTicket} — Automatically
                            Closed:
                          </span>{" "}
                          Per Section 42.B of the Non-Ownership Agreement, all
                          sales are final, even when the product is removed from
                          your account. Thank you for choosing Temporarily
                          Yours™!
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === "receipts" && (
          <ReceiptsView onBackToStore={() => setActiveTab("store")} />
        )}
      </main>

      <Footer onOpenReceipts={() => setActiveTab("receipts")} />

      {selectedItem && (
        <CheckoutModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onComplete={handlePurchaseComplete}
        />
      )}
    </div>
  );
}