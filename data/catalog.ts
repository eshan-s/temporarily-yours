export interface MediaItem {
  id: string;
  title: string;
  category: "Game" | "Movie" | "TV Show" | "eBook";
  price: number;
  publisher: string;
  tagline: string;
  accentColor: string;
  finePrint: string;
  revocationReason: string;
}

export const CATALOG: MediaItem[] = [
  // ==========================================
  // GAMES (15)
  // ==========================================
  {
    id: "cyber-lease-2077",
    title: "CyberLease 2077: Deluxe Permission Edition",
    category: "Game",
    price: 69.99,
    publisher: "CD Projekt Rent",
    tagline: "Experience 100+ hours of open-world gameplay (until servers sunset).",
    accentColor: "from-yellow-500 to-amber-700",
    finePrint: "Requires persistent online verification every 14 minutes.",
    revocationReason:
      "License terminated due to regional licensing expiration. Thank you for your $69.99 donation.",
  },
  {
    id: "red-dead-revocation-2",
    title: "Red Dead Revocation 2",
    category: "Game",
    price: 59.99,
    publisher: "Lockstar Games",
    tagline: "An epic tale of outlaws in America's unforgiving DRM heartland.",
    accentColor: "from-red-700 to-rose-950",
    finePrint: "Single-player story mode requires an active launcher login at all times.",
    revocationReason:
      "Launcher authentication server retired. Your 90-hour save file is now inaccessible.",
  },
  {
    id: "grand-theft-license-v",
    title: "Grand Theft License V",
    category: "Game",
    price: 39.99,
    publisher: "Lockstar Games",
    tagline: "Buy it once on PS3, again on PS4, again on PS5, and still own none of them.",
    accentColor: "from-emerald-600 to-green-900",
    finePrint: "Previous console licenses do not transfer to new hardware.",
    revocationReason:
      "Access revoked: Please upgrade to the Expanded & Enhanced Re-License Edition.",
  },
  {
    id: "elden-rent",
    title: "Elden Rent",
    category: "Game",
    price: 59.99,
    publisher: "FromSubware",
    tagline: "Rise, Tarnished, and be guided by grace to accept our updated EULA.",
    accentColor: "from-amber-600 to-stone-800",
    finePrint: "Cloud saves are leased separately and purged after 30 days of inactivity.",
    revocationReason:
      "YOU DIED (and so did your license key due to an automated compliance audit).",
  },
  {
    id: "minelease",
    title: "MineLease: Cloud-Only Edition",
    category: "Game",
    price: 29.99,
    publisher: "MicroLease Studios",
    tagline: "Build infinite worlds that you legally have zero right to keep.",
    accentColor: "from-green-600 to-emerald-900",
    finePrint: "Requires mandatory account migration every 18 months or account deletion occurs.",
    revocationReason:
      "You missed the 48-hour account migration window. Your 2013 purchase has been voided.",
  },
  {
    id: "zelda-tears-of-the-eula",
    title: "The Legend of Zelda: Tears of the EULA",
    category: "Game",
    price: 69.99,
    publisher: "Nintendon't Own",
    tagline: "Explore the skies and depths of Hyrule on a strictly revocable basis.",
    accentColor: "from-teal-600 to-emerald-800",
    finePrint: "Backing up your own save data violates Section 19.C of the Hardware Agreement.",
    revocationReason:
      "Digital eShop closed for this console generation. Re-downloads permanently disabled.",
  },
  {
    id: "cod-modern-tos",
    title: "Call of Duty: Modern Terms of Service",
    category: "Game",
    price: 69.99,
    publisher: "Activision Blizzard Rent",
    tagline: "250GB download required just to view the menu for a game you're renting.",
    accentColor: "from-slate-700 to-zinc-900",
    finePrint: "Mandatory 80GB shader update required before we tell you your license expired.",
    revocationReason:
      "Annual cycle complete. Please purchase next year's identical release to regain access.",
  },
  {
    id: "god-of-war-revoked",
    title: "God of War: Revoked",
    category: "Game",
    price: 69.99,
    publisher: "Pony Interactive",
    tagline: "Embark on a mythic journey across the Nine Realms—until we link a new account.",
    accentColor: "from-sky-700 to-indigo-950",
    finePrint: "Single-player PC port requires a mandatory console network account.",
    revocationReason:
      "Access suspended: Third-party network account is not supported in your region.",
  },
  {
    id: "baldurs-paywall-3",
    title: "Baldur's Paywall 3",
    category: "Game",
    price: 59.99,
    publisher: "Larian-ish Licensing",
    tagline: "Gather your party and roll a natural 1 on consumer ownership rights.",
    accentColor: "from-purple-700 to-red-950",
    finePrint: "Roll for initiative: Publisher retains full discretion to delist without notice.",
    revocationReason:
      "Critical failure! Your digital entitlement has been removed from your storefront.",
  },
  {
    id: "witcher-3-wild-lease",
    title: "The Witcher 3: Wild Lease",
    category: "Game",
    price: 39.99,
    publisher: "CD Projekt Rent",
    tagline: "Toss a coin to your publisher—repeatedly, for temporary access.",
    accentColor: "from-rose-800 to-zinc-900",
    finePrint: "Includes all DLCs until music licensing agreements expire in 2027.",
    revocationReason:
      "Title delisted due to an expired third-party soundtrack license.",
  },
  {
    id: "skyrim-annual-relicense",
    title: "Skyrim: Annual Re-License Edition",
    category: "Game",
    price: 49.99,
    publisher: "Bethesda Rentworks",
    tagline: "Now available on your PC, console, smart fridge, and revoked on all of them.",
    accentColor: "from-slate-600 to-blue-950",
    finePrint: "Automatically updates your installation to break all community mods.",
    revocationReason:
      "Your 2024 license has been superseded by the 2026 Anniversary Re-License Edition.",
  },
  {
    id: "galactic-troopers-2",
    title: "Galactic Troopers II: Account Required",
    category: "Game",
    price: 39.99,
    publisher: "Pony Entertainment",
    tagline: "Spread managed democracy across the galaxy (excluding 177 countries).",
    accentColor: "from-sky-600 to-blue-800",
    finePrint: "Third-party account mandatory post-purchase, even if unavailable in your country.",
    revocationReason:
      "Access suspended: Please link a mandatory third-party account to continue playing.",
  },
  {
    id: "last-of-us-servers-close",
    title: "The Last of Us (Until Servers Close)",
    category: "Game",
    price: 69.99,
    publisher: "Naughty Lease",
    tagline: "Survive a post-apocalyptic world—and a post-ownership digital economy.",
    accentColor: "from-stone-600 to-emerald-950",
    finePrint: "Remastered license does not include access to the Remastered Remaster.",
    revocationReason:
      "Entitlement revoked to encourage migration to the upcoming Director's Cut.",
  },
  {
    id: "super-mario-borrowed-odyssey",
    title: "Super Mario: Borrowed Odyssey",
    category: "Game",
    price: 59.99,
    publisher: "Nintendon't Own",
    tagline: "A globe-trotting 3D adventure locked strictly to one piece of hardware.",
    accentColor: "from-red-600 to-red-900",
    finePrint: "Digital copy is non-transferable, non-lendable, and permanently priced at $59.99.",
    revocationReason:
      "Console account verification failed. Game locked until you reconnect to Wi-Fi.",
  },
  {
    id: "ea-fc-12-month-rental",
    title: "EA Sports FC: 12-Month Rental",
    category: "Game",
    price: 69.99,
    publisher: "EA Lease",
    tagline: "Build your Ultimate Team from scratch before it vanishes next September.",
    accentColor: "from-lime-600 to-green-900",
    finePrint: "All in-game items and squad progress expire permanently when servers shut down.",
    revocationReason:
      "Legacy servers sunsetted. Your Ultimate Team and game access have been retired.",
  },

  // ==========================================
  // MOVIES (15)
  // ==========================================
  {
    id: "the-dark-lease",
    title: "The Dark Lease",
    category: "Movie",
    price: 19.99,
    publisher: "Warner-ish Digital",
    tagline: "You either die a physical DVD, or live long enough to see yourself delisted.",
    accentColor: "from-slate-800 to-blue-950",
    finePrint: "4K HDR playback downgraded to 480p on unsupported browsers.",
    revocationReason:
      "Removed from your library due to an exclusive streaming window deal.",
  },
  {
    id: "sand-planet-part-two",
    title: "Sand Planet: Part Two (4K Temporary Stream)",
    category: "Movie",
    price: 24.99,
    publisher: "Warner-ish Digital",
    tagline: "Own it forever* in stunning 4K HDR.",
    accentColor: "from-amber-600 to-orange-800",
    finePrint: "*'Forever' is legally defined as until our distribution deal lapses next Tuesday.",
    revocationReason:
      "This title has been removed from your library to optimize our Q4 tax write-offs.",
  },
  {
    id: "incepted-terms",
    title: "Incepted Terms",
    category: "Movie",
    price: 17.99,
    publisher: "Warner-ish Digital",
    tagline: "A license inside a sub-license inside a revocable agreement.",
    accentColor: "from-cyan-700 to-slate-900",
    finePrint: "If the spinning top stops, your streaming rights have expired.",
    revocationReason:
      "Distribution rights shifted to a competing platform. Playback disabled.",
  },
  {
    id: "interstellar-region-locked",
    title: "Interstellar (Region-Locked Cut)",
    category: "Movie",
    price: 19.99,
    publisher: "Paramount Lease",
    tagline: "One hour on this planet is seven years of copyright expiration on Earth.",
    accentColor: "from-indigo-800 to-slate-950",
    finePrint: "Traveling outside your home billing ZIP code disables playback.",
    revocationReason:
      "Geo-fence violation detected. You cannot watch this movie while on vacation.",
  },
  {
    id: "avengers-end-user-license",
    title: "Avengers: End-User License",
    category: "Movie",
    price: 24.99,
    publisher: "MouseVault Digital",
    tagline: "Half of your purchased digital library disappears with a single snap.",
    accentColor: "from-purple-700 to-indigo-950",
    finePrint: "Subject to spontaneous return to the corporate vault without warning.",
    revocationReason:
      "Title vaulted! Subscribe to our $18.99/month tier to watch the movie you bought.",
  },
  {
    id: "godfather-offer-cant-decline",
    title: "The Godfather: Offer You Can't Decline (ToS)",
    category: "Movie",
    price: 14.99,
    publisher: "Paramount Lease",
    tagline: "Leave the ownership. Take the revocable streaming token.",
    accentColor: "from-stone-700 to-red-950",
    finePrint: "Binding arbitration clause prohibits disputing sudden library removals.",
    revocationReason:
      "Studio licensing agreement expired. Nothing personal, it's strictly business.",
  },
  {
    id: "spider-man-no-way-to-own",
    title: "Spider-Man: No Way To Own",
    category: "Movie",
    price: 19.99,
    publisher: "Pony Pictures",
    tagline: "When two studios argue over rights, your purchased copy gets erased from memory.",
    accentColor: "from-red-600 to-blue-900",
    finePrint: "Co-ownership disputes between studios may result in immediate delisting.",
    revocationReason:
      "Cross-studio licensing dispute triggered an automated revocation from your account.",
  },
  {
    id: "matrix-reloaded-drm",
    title: "The Matrix: Reloaded DRM",
    category: "Movie",
    price: 14.99,
    publisher: "Warner-ish Digital",
    tagline: "Take the blue pill and believe the 'Buy Now' button. Take the red pill and read the EULA.",
    accentColor: "from-emerald-700 to-zinc-950",
    finePrint: "Screen recording or HDMI capture immediately blackens the video feed.",
    revocationReason:
      "HDCP handshake error: Your monitor is not authorized to display pixels you paid for.",
  },
  {
    id: "star-wars-empire-revokes-back",
    title: "Star Wars: The Empire Revokes Back",
    category: "Movie",
    price: 19.99,
    publisher: "MouseVault Digital",
    tagline: "We are altering the deal. Pray we do not alter it any further.",
    accentColor: "from-blue-800 to-zinc-950",
    finePrint: "Original theatrical cut may be silently replaced with edited versions at any time.",
    revocationReason:
      "Your copy has been pulled back into the streaming catalog to boost subscriber retention.",
  },
  {
    id: "jurassic-licensing-park",
    title: "Jurassic Licensing Park",
    category: "Movie",
    price: 14.99,
    publisher: "Universal Lease",
    tagline: "Your lawyers were so preoccupied with whether they could revoke it, they didn't stop to think if they should.",
    accentColor: "from-amber-700 to-red-950",
    finePrint: "License expires automatically after 3 device activations.",
    revocationReason:
      "Device authorization limit exceeded. Please repurchase to watch on your new laptop.",
  },
  {
    id: "lord-of-the-rentals",
    title: "The Lord of the Rentals: Fellowship of the EULA",
    category: "Movie",
    price: 22.99,
    publisher: "New Line Lease",
    tagline: "One Terms of Service to rule them all, and in the cloud bind them.",
    accentColor: "from-yellow-700 to-stone-900",
    finePrint: "Extended Edition scenes may be paywalled retroactively.",
    revocationReason:
      "Your entitlement has passed into shadow due to an upstream rights transfer.",
  },
  {
    id: "pulp-subscription",
    title: "Pulp Subscription",
    category: "Movie",
    price: 14.99,
    publisher: "Miramax-ish Digital",
    tagline: "They call it a 'Royale with Lease' in Europe.",
    accentColor: "from-yellow-600 to-red-800",
    finePrint: "Ad-free viewing on purchased titles now requires an additional monthly add-on.",
    revocationReason:
      "Catalog ownership changed hands. Previous store purchases are no longer honored.",
  },
  {
    id: "oppenheimer-server-dependent",
    title: "Oppenheimer (Server-Dependent IMAX)",
    category: "Movie",
    price: 19.99,
    publisher: "Universal Lease",
    tagline: "Christopher Nolan warned you to buy the Blu-ray.",
    accentColor: "from-orange-600 to-zinc-900",
    finePrint: "Offline downloads self-destruct 48 hours after pressing play.",
    revocationReason:
      "Offline download token expired. Reconnect to our servers to verify you still deserve this.",
  },
  {
    id: "parasite-ad-supported",
    title: "Parasite (Ad-Supported Tier)",
    category: "Movie",
    price: 14.99,
    publisher: "Neon-ish Digital",
    tagline: "Uninvited corporate ads living quietly inside the movie you already paid full price for.",
    accentColor: "from-zinc-700 to-emerald-950",
    finePrint: "Subtitles and original audio track subject to regional licensing tiers.",
    revocationReason:
      "Regional distribution rights expired. Movie removed without refund.",
  },
  {
    id: "toy-story-lease-in-me",
    title: "Toy Story: You've Got a Lease in Me",
    category: "Movie",
    price: 19.99,
    publisher: "MouseVault Digital",
    tagline: "You are a sad, strange little consumer, and you don't own this file.",
    accentColor: "from-sky-500 to-blue-800",
    finePrint: "Family sharing disabled across separate household IP addresses.",
    revocationReason:
      "Account flagged for watching outside your primary Wi-Fi network. License revoked.",
  },

  // ==========================================
  // TV SHOWS (15 - Original Titles)
  // ==========================================
  {
    id: "breaking-bad",
    title: "Breaking Bad (Complete Series)",
    category: "TV Show",
    price: 59.99,
    publisher: "Pony Pictures TV",
    tagline: "All 62 episodes, ready to binge until our distribution window closes.",
    accentColor: "from-emerald-700 to-lime-950",
    finePrint: "Licensed for streaming playback only; no local file ownership granted.",
    revocationReason:
      "Series removed from your library after licensing rights reverted to another network.",
  },
  {
    id: "game-of-thrones",
    title: "Game of Thrones (Seasons 1–8)",
    category: "TV Show",
    price: 79.99,
    publisher: "HBO / Max Digital",
    tagline: "Winter is coming—and so is our next catalog purge.",
    accentColor: "from-slate-700 to-zinc-950",
    finePrint: "Season 8 cannot be refunded, even though you probably want to.",
    revocationReason:
      "Access revoked following a corporate merger and content library consolidation.",
  },
  {
    id: "the-sopranos",
    title: "The Sopranos (Complete Series)",
    category: "TV Show",
    price: 69.99,
    publisher: "HBO / Max Digital",
    tagline: "All six seasons of television's greatest drama, held in our cloud.",
    accentColor: "from-red-900 to-zinc-950",
    finePrint: "Just like the finale, your access can cut to black without warning.",
    revocationReason:
      "Playback terminated abruptly mid-scene due to an expired storefront contract.",
  },
  {
    id: "better-call-saul",
    title: "Better Call Saul (Complete Series)",
    category: "TV Show",
    price: 59.99,
    publisher: "Pony Pictures TV",
    tagline: "Six seasons of legal drama—ironically protected by an airtight EULA.",
    accentColor: "from-amber-600 to-red-900",
    finePrint: "Even Jimmy McGill couldn't get you out of Section 14 of our Terms of Service.",
    revocationReason:
      "Your purchase was legally classified as a revocable stream, which we just revoked.",
  },
  {
    id: "stranger-things",
    title: "Stranger Things (Complete Collection)",
    category: "TV Show",
    price: 49.99,
    publisher: "StreamFlix Digital",
    tagline: "Watch your favorite episodes disappear straight into the Upside Down.",
    accentColor: "from-red-700 to-indigo-950",
    finePrint: "Requires an active account in good standing to retain purchased episodes.",
    revocationReason:
      "Series pulled from digital storefronts to drive subscriptions to our ad-tier.",
  },
  {
    id: "the-office",
    title: "The Office (Complete Series)",
    category: "TV Show",
    price: 69.99,
    publisher: "NBCUniversal Digital",
    tagline: "All 9 seasons of Dunder Mifflin—until we move it to our own app.",
    accentColor: "from-sky-700 to-slate-900",
    finePrint: "Episodes may be edited or removed retroactively without notifying buyers.",
    revocationReason:
      "Title recalled to become an exclusive on our proprietary streaming platform.",
  },
  {
    id: "succession",
    title: "Succession (Seasons 1–4)",
    category: "TV Show",
    price: 49.99,
    publisher: "HBO / Max Digital",
    tagline: "Watch billionaires fight over media empires while they revoke your media.",
    accentColor: "from-zinc-600 to-stone-900",
    finePrint: "You are not serious owners.",
    revocationReason:
      "Removed from your library to boost quarterly shareholder value.",
  },
  {
    id: "the-last-of-us-tv",
    title: "The Last of Us (Complete Series)",
    category: "TV Show",
    price: 39.99,
    publisher: "HBO / Max Digital",
    tagline: "Stream every episode in 4K until the licensing agreement collapses.",
    accentColor: "from-emerald-800 to-stone-950",
    finePrint: "4K access downgraded to HD unless you subscribe to our Ultimate Tier.",
    revocationReason:
      "License revoked due to regional distribution restructuring.",
  },
  {
    id: "severance",
    title: "Severance (Seasons 1–2)",
    category: "TV Show",
    price: 34.99,
    publisher: "Lumon Digital Store",
    tagline: "Your Innie bought the show. Your Outie has no rights to it.",
    accentColor: "from-teal-700 to-slate-900",
    finePrint: "Please try to enjoy each revoked episode equally.",
    revocationReason:
      "Your digital entitlement has been severed from your account.",
  },
  {
    id: "the-bear",
    title: "The Bear (Complete Series)",
    category: "TV Show",
    price: 39.99,
    publisher: "FX / MouseVault Digital",
    tagline: "High-stress kitchen drama, paired with high-stress DRM checks.",
    accentColor: "from-blue-700 to-zinc-900",
    finePrint: "Yes, Chef! No, Refund!",
    revocationReason:
      "86'd from your library due to an expiring music rights clearance.",
  },
  {
    id: "chernobyl",
    title: "Chernobyl (Limited Series)",
    category: "TV Show",
    price: 19.99,
    publisher: "HBO / Max Digital",
    tagline: "The acclaimed 5-part miniseries, stored safely on someone else's server.",
    accentColor: "from-stone-600 to-zinc-900",
    finePrint: "Not great, not terrible—actually, you don't own it at all.",
    revocationReason:
      "Miniseries delisted from storefront. Previously purchased access terminated.",
  },
  {
    id: "true-detective-s1",
    title: "True Detective: Season 1",
    category: "TV Show",
    price: 24.99,
    publisher: "HBO / Max Digital",
    tagline: "Time is a flat circle—you'll keep buying this same season over and over.",
    accentColor: "from-amber-800 to-zinc-950",
    finePrint: "Offline viewing expires every 7 days unless re-verified online.",
    revocationReason:
      "License lapsed. Everything you've ever bought, you'll have to buy again and again.",
  },
  {
    id: "avatar-last-airbender",
    title: "Avatar: The Last Airbender (Complete Series)",
    category: "TV Show",
    price: 39.99,
    publisher: "Paramount Digital",
    tagline: "Water, Earth, Fire, Air—long ago, the four formats lived in harmony.",
    accentColor: "from-orange-500 to-sky-800",
    finePrint: "Then everything changed when the licensing agreements expired.",
    revocationReason:
      "When you needed your purchased episodes most, they vanished.",
  },
  {
    id: "the-boys",
    title: "The Boys (Complete Collection)",
    category: "TV Show",
    price: 49.99,
    publisher: "Vought Prime Video",
    tagline: "A sharp satire of unchecked corporate power—sold under unchecked corporate terms.",
    accentColor: "from-red-700 to-slate-900",
    finePrint: "We reserve the right to insert unskippable ads into shows you bought outright.",
    revocationReason:
      "Access revoked. Complaining violates your Vought+ arbitration agreement.",
  },
  {
    id: "friends",
    title: "Friends (Complete Series)",
    category: "TV Show",
    price: 79.99,
    publisher: "Warner-ish Digital",
    tagline: "So no one told you licensing was gonna be this way.",
    accentColor: "from-purple-600 to-rose-800",
    finePrint: "Could this purchase BE any less permanent?",
    revocationReason:
      "Series pulled from digital libraries to negotiate a $400M streaming deal.",
  },

  // ==========================================
  // EBOOKS / SERIES (15 - Original Titles)
  // ==========================================
  {
    id: "1984-ebook",
    title: "1984",
    category: "eBook",
    price: 14.99,
    publisher: "AetherBooks",
    tagline: "George Orwell's dystopian classic, delivered instantly to your e-reader.",
    accentColor: "from-emerald-700 to-teal-950",
    finePrint: "Publisher reserves the right to remotely delete this file while you're on Chapter 4.",
    revocationReason:
      "File remotely wiped from your device (along with your highlights) due to a rights dispute.",
  },
  {
    id: "harry-potter-collection",
    title: "Harry Potter: Complete 7-Book Collection",
    category: "eBook",
    price: 59.99,
    publisher: "PotterCloud Digital",
    tagline: "All seven wizarding novels, bound strictly by proprietary DRM.",
    accentColor: "from-indigo-700 to-amber-900",
    finePrint: "Cannot be lent to a friend, resold, or opened on a competing e-reader.",
    revocationReason:
      "Obliviate! Your cloud bookshelf has been cleared due to an account region change.",
  },
  {
    id: "dune-ebook",
    title: "Dune",
    category: "eBook",
    price: 12.99,
    publisher: "Ace Digital Press",
    tagline: "Frank Herbert's sci-fi masterpiece, synced directly to our servers.",
    accentColor: "from-amber-600 to-yellow-900",
    finePrint: "He who controls the DRM controls the bookshelf.",
    revocationReason:
      "Edition replaced with a movie-tie-in cover; your original license was invalidated.",
  },
  {
    id: "lotr-trilogy-ebook",
    title: "The Lord of the Rings Trilogy",
    category: "eBook",
    price: 29.99,
    publisher: "HarperCloud",
    tagline: "The complete fantasy epic, readable only inside our proprietary app.",
    accentColor: "from-emerald-800 to-amber-950",
    finePrint: "Converting this file to EPUB for personal backup violates the DMCA.",
    revocationReason:
      "Publisher updated formatting; legacy eBook licenses have been deprecated.",
  },
  {
    id: "asoiaf-box-set",
    title: "A Song of Ice and Fire (5-Book Box Set)",
    category: "eBook",
    price: 39.99,
    publisher: "Bantam Cloud",
    tagline: "All five published novels, guaranteed to vanish before Book 6 releases.",
    accentColor: "from-slate-700 to-red-950",
    finePrint: "Download permissions expire if your e-reader remains offline for 90 days.",
    revocationReason:
      "License revoked by publisher. Your bookmarks and notes have been purged.",
  },
  {
    id: "hunger-games-trilogy",
    title: "The Hunger Games Trilogy",
    category: "eBook",
    price: 24.99,
    publisher: "Scholastic Digital",
    tagline: "May the licensing terms be ever in our favor.",
    accentColor: "from-orange-600 to-red-900",
    finePrint: "Transferring this eBook to a family member's device is strictly prohibited.",
    revocationReason:
      "Digital rights expired after publisher switched distribution aggregators.",
  },
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    category: "eBook",
    price: 16.99,
    publisher: "Avery Digital",
    tagline: "Build tiny habits—like re-buying the same digital book every few years.",
    accentColor: "from-amber-500 to-stone-800",
    finePrint: "Text may be silently updated or abridged without notifying prior buyers.",
    revocationReason:
      "Access removed due to an automated account verification mismatch.",
  },
  {
    id: "the-great-gatsby",
    title: "The Great Gatsby",
    category: "eBook",
    price: 9.99,
    publisher: "Scribner Cloud",
    tagline: "Even though it's in the public domain, we still put DRM on this edition.",
    accentColor: "from-yellow-600 to-emerald-950",
    finePrint: "Annotated edition license is revocable at any time without refund.",
    revocationReason:
      "Annotated edition delisted. Your copy has been removed from your device.",
  },
  {
    id: "percy-jackson-series",
    title: "Percy Jackson & the Olympians (Series)",
    category: "eBook",
    price: 34.99,
    publisher: "Hyperion Cloud",
    tagline: "The complete 5-book series, locked permanently to a single ecosystem.",
    accentColor: "from-cyan-600 to-blue-950",
    finePrint: "Closing your retail account permanently forfeits all purchased eBooks.",
    revocationReason:
      "Linked retail account flagged for inactivity. Entire eBook library revoked.",
  },
  {
    id: "the-hobbit",
    title: "The Hobbit",
    category: "eBook",
    price: 11.99,
    publisher: "HarperCloud",
    tagline: "There and Back Again—mostly our server taking your file back again.",
    accentColor: "from-green-700 to-amber-900",
    finePrint: "No physical ownership rights conferred; single-account cloud stream only.",
    revocationReason:
      "DRM certificate expired on your older e-reader model. File can no longer open.",
  },
  {
    id: "fahrenheit-451",
    title: "Fahrenheit 451",
    category: "eBook",
    price: 12.99,
    publisher: "Simon & Cloud",
    tagline: "You don't have to burn books when you can just remotely revoke the license.",
    accentColor: "from-red-600 to-orange-950",
    finePrint: "Remote file deletion can occur silently the next time you connect to Wi-Fi.",
    revocationReason:
      "File remotely deleted from your library per an upstream publisher request.",
  },
  {
    id: "brave-new-world",
    title: "Brave New World",
    category: "eBook",
    price: 11.99,
    publisher: "HarperCloud",
    tagline: "Aldous Huxley's classic vision of a world where nobody owns anything.",
    accentColor: "from-teal-600 to-indigo-950",
    finePrint: "Reading analytics and page-turn speeds are logged and monetized.",
    revocationReason:
      "License invalidated after publisher revised international territory rights.",
  },
  {
    id: "the-alchemist",
    title: "The Alchemist",
    category: "eBook",
    price: 13.99,
    publisher: "HarperOne Digital",
    tagline: "When you want something, all the universe conspires to lease it to you temporarily.",
    accentColor: "from-orange-500 to-amber-900",
    finePrint: "Highlighting more than 10% of the text is disabled by DRM restrictions.",
    revocationReason:
      "Title removed from storefront catalog; cloud access permanently revoked.",
  },
  {
    id: "sapiens",
    title: "Sapiens: A Brief History of Humankind",
    category: "eBook",
    price: 16.99,
    publisher: "HarperCloud",
    tagline: "From hunter-gatherers to digital renters who own nothing.",
    accentColor: "from-rose-700 to-stone-900",
    finePrint: "Subject to silent cloud edits and retroactive DRM updates.",
    revocationReason:
      "Digital entitlement revoked following a platform terms-of-service update.",
  },
  {
    id: "project-hail-mary",
    title: "Project Hail Mary",
    category: "eBook",
    price: 15.99,
    publisher: "Ballantine Digital",
    tagline: "A lone astronaut saves Earth—only to find his eBook library expired while in space.",
    accentColor: "from-blue-600 to-slate-950",
    finePrint: "Requires periodic Earth-based internet check-in to confirm ownership.",
    revocationReason:
      "Offline DRM timer expired. Access denied until you re-authenticate.",
  },
];