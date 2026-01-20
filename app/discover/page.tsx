"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Profile = {
  id: string;
  name: string;
  age: number;
  city: string;
  neighborhood: string;
  bio: string;
  interests: string[];
  avatarUrl: string;
  createdAt: number;
};

const profiles: Profile[] = [
  {
    id: "mia-nyc",
    name: "Mia Chen",
    age: 27,
    city: "New York, NY",
    neighborhood: "Lower East Side",
    bio: "Product designer who hosts cozy board game nights and loves dim sum.",
    interests: ["Board games", "Brunch", "Indie films", "Pilates"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Mia&radius=50",
    createdAt: 5,
  },
  {
    id: "jay-denver",
    name: "Jay Morales",
    age: 31,
    city: "Denver, CO",
    neighborhood: "RiNo",
    bio: "Weekend hiker, espresso nerd, and always down for live music.",
    interests: ["Hiking", "Coffee", "Live music", "Photography"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Jay&radius=50",
    createdAt: 4,
  },
  {
    id: "sana-seattle",
    name: "Sana Rahman",
    age: 25,
    city: "Seattle, WA",
    neighborhood: "Capitol Hill",
    bio: "Software engineer who bakes sourdough and organizes book swaps.",
    interests: ["Baking", "Book clubs", "Tech talks", "Thrifting"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Sana&radius=50",
    createdAt: 6,
  },
  {
    id: "lucas-austin",
    name: "Lucas Park",
    age: 29,
    city: "Austin, TX",
    neighborhood: "East Austin",
    bio: "Into pickleball, taco crawls, and late-night vinyl listening sessions.",
    interests: ["Pickleball", "Vinyl", "Tacos", "Travel"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Lucas&radius=50",
    createdAt: 3,
  },
  {
    id: "ariel-chi",
    name: "Ariel Johnson",
    age: 26,
    city: "Chicago, IL",
    neighborhood: "Wicker Park",
    bio: "Nonprofit marketer, museum buddy, and winter hot chocolate explorer.",
    interests: ["Museums", "Yoga", "Hot chocolate", "Volunteering"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Ariel&radius=50",
    createdAt: 7,
  },
  {
    id: "sam-sf",
    name: "Sam Patel",
    age: 33,
    city: "San Francisco, CA",
    neighborhood: "Inner Sunset",
    bio: "Runner, house-plant dad, and curious about trying pottery next.",
    interests: ["Running", "Plants", "Startups", "Podcasts"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Sam&radius=50",
    createdAt: 2,
  },
  {
    id: "lena-bos",
    name: "Lena Petrova",
    age: 28,
    city: "Boston, MA",
    neighborhood: "Cambridge",
    bio: "Data viz nerd who loves cozy coffee chats and contemporary art.",
    interests: ["Coffee chats", "Art shows", "Cycling", "Data viz"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Lena&radius=50",
    createdAt: 8,
  },
  {
    id: "diego-la",
    name: "Diego Alvarez",
    age: 30,
    city: "Los Angeles, CA",
    neighborhood: "Silver Lake",
    bio: "Filmmaker, sneakerhead, and late-night taco truck explorer.",
    interests: ["Film", "Street food", "Sneakers", "Running"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Diego&radius=50",
    createdAt: 1,
  },
  {
    id: "priya-atx",
    name: "Priya Iyer",
    age: 27,
    city: "Austin, TX",
    neighborhood: "Mueller",
    bio: "Product marketer who loves coffee tastings and live indie shows.",
    interests: ["Coffee", "Indie music", "Yoga", "Travel"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Priya&radius=50",
    createdAt: 9,
  },
  {
    id: "noah-nyc",
    name: "Noah Davis",
    age: 32,
    city: "New York, NY",
    neighborhood: "Brooklyn Heights",
    bio: "Cyclist, occasional poet, and fan of gallery nights and ramen.",
    interests: ["Cycling", "Poetry", "Art shows", "Ramen hunts"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Noah&radius=50",
    createdAt: 10,
  },
  {
    id: "fatima-sea",
    name: "Fatima Khan",
    age: 29,
    city: "Seattle, WA",
    neighborhood: "Fremont",
    bio: "Community builder into ceramics, chai walks, and climate meetups.",
    interests: ["Ceramics", "Chai", "Climate", "Hiking"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Fatima&radius=50",
    createdAt: 11,
  },
  {
    id: "kenji-sf",
    name: "Kenji Watanabe",
    age: 34,
    city: "San Francisco, CA",
    neighborhood: "Hayes Valley",
    bio: "Engineer, jazz vinyl collector, and host of cozy dumpling nights.",
    interests: ["Jazz", "Vinyl", "Dumplings", "Board games"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Kenji&radius=50",
    createdAt: 12,
  },
];

export default function DiscoverPage() {
  const [viewer, setViewer] = useState<{
    name?: string;
    city?: string;
    interests?: string[];
  }>({});
  const [connected, setConnected] = useState<Record<string, boolean>>({});
  const [searchTerm, setSearchTerm] = useState("");
  const [onlyShared, setOnlyShared] = useState(false);
  const [sortBy, setSortBy] = useState<"best" | "nearby" | "new">("best");
  const [toast, setToast] = useState<string | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

  const connectedCount = useMemo(
    () => Object.values(connected).filter(Boolean).length,
    [connected],
  );

  useEffect(() => {
    try {
      const stored = localStorage.getItem("friendconnect_profile");
      if (!stored) return;
      const parsed = JSON.parse(stored);
      setViewer({
        name: typeof parsed?.name === "string" ? parsed.name : "",
        city: typeof parsed?.city === "string" ? parsed.city : "",
        interests: Array.isArray(parsed?.interests) ? parsed.interests : [],
      });
    } catch (error) {
      console.error("Failed to load saved profile", error);
    } finally {
      setLoadingProfile(false);
    }
  }, []);

  const toggleConnect = (id: string) => {
    setConnected((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const displayName = viewer.name?.trim() || "there";
  const displayCity = viewer.city?.trim() || "your area";
  const hasProfile = Boolean(viewer.name || viewer.city);
  const viewerInterests = useMemo(
    () =>
      (viewer.interests || [])
        .map((item) => `${item}`.trim())
        .filter(Boolean)
        .map((item) => item.toLowerCase()),
    [viewer.interests],
  );

  const filteredProfiles = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const scored = profiles.map((profile) => {
      const sharedCount = profile.interests.filter((interest) =>
        viewerInterests.includes(interest.toLowerCase()),
      ).length;
      return { profile, sharedCount };
    });

    let list = scored.filter(({ profile }) => {
      if (!term) return true;
      const haystack = `${profile.name} ${profile.bio}`.toLowerCase();
      return haystack.includes(term);
    });

    if (onlyShared) {
      list = list.filter(({ sharedCount }) => sharedCount > 0);
    }

    list.sort((a, b) => {
      if (sortBy === "best") {
        if (b.sharedCount !== a.sharedCount) {
          return b.sharedCount - a.sharedCount;
        }
        return a.profile.name.localeCompare(b.profile.name);
      }

      if (sortBy === "nearby") {
        const viewerCity = viewer.city?.toLowerCase() || "";
        const aNear = viewerCity && a.profile.city.toLowerCase() === viewerCity;
        const bNear = viewerCity && b.profile.city.toLowerCase() === viewerCity;
        if (aNear !== bNear) return Number(bNear) - Number(aNear);
        return a.profile.name.localeCompare(b.profile.name);
      }

      // sortBy === "new"
      return b.profile.createdAt - a.profile.createdAt;
    });

    return list;
  }, [onlyShared, searchTerm, sortBy, viewer.city, viewerInterests]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-rose-50 text-zinc-900">
      <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 pb-16 pt-14 sm:px-10">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <p className="inline-flex items-center rounded-full border border-amber-200 bg-white/80 px-4 py-1 text-sm font-medium text-amber-700 shadow-sm backdrop-blur">
              Discover matches
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Welcome, {displayName} 👋
            </h1>
            <p className="max-w-2xl text-lg text-zinc-600">
              Here are people near {displayCity}. Warm intros to folks who share
              your energy—say hi and plan something low-pressure.
            </p>
            {!hasProfile && (
              <Link
                href="/onboarding"
                className="mt-4 inline-flex w-fit items-center justify-center rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-amber-200/60 transition hover:-translate-y-0.5 hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200"
              >
                Complete your profile
              </Link>
            )}
          </div>
          <div className="flex items-center gap-3 self-start rounded-2xl border border-amber-100 bg-white/70 px-4 py-3 text-sm font-semibold text-amber-800 shadow-sm backdrop-blur">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_6px_rgba(16,185,129,0.2)]" />
            {connectedCount > 0
              ? `${connectedCount} connected`
              : "Ready to make a move?"}
            <button
              type="button"
              onClick={() => {
                localStorage.removeItem("friendconnect_profile");
                window.location.href = "/onboarding";
              }}
              className="ml-3 inline-flex items-center rounded-full border border-amber-200 bg-white px-3 py-1.5 text-xs font-semibold text-amber-800 shadow-sm transition hover:-translate-y-0.5 hover:border-amber-300 hover:bg-amber-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200"
            >
              Reset demo
            </button>
          </div>
        </header>

        <section className="flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/80 p-6 shadow-lg shadow-amber-100/40 backdrop-blur sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <label className="relative w-full sm:max-w-sm">
              <span className="sr-only">Search</span>
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name or bio..."
                className="w-full rounded-2xl border border-amber-100 bg-white px-4 py-3 text-sm text-zinc-800 shadow-inner shadow-amber-50 outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-100"
              />
              <span className="pointer-events-none absolute right-3 top-3 text-xs text-zinc-400">
                ⌘K
              </span>
            </label>

            <label className="inline-flex items-center gap-2 rounded-full border border-amber-100 bg-amber-50/60 px-4 py-2 text-sm font-semibold text-amber-800 shadow-sm transition hover:border-amber-200">
              <input
                type="checkbox"
                checked={onlyShared}
                onChange={(e) => setOnlyShared(e.target.checked)}
                className="h-4 w-4 rounded border-amber-200 text-amber-600 focus:ring-amber-200"
              />
              Share an interest
            </label>
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="sort"
              className="text-xs font-semibold uppercase tracking-wide text-zinc-500"
            >
              Sort
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "best" | "nearby" | "new")
              }
              className="rounded-2xl border border-amber-100 bg-white px-3 py-2 text-sm font-semibold text-zinc-800 shadow-inner shadow-amber-50 outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-100"
            >
              <option value="best">Best match</option>
              <option value="nearby">Nearby</option>
              <option value="new">New</option>
            </select>
          </div>
        </section>

        {loadingProfile ? (
          <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <article
                key={`skeleton-${index}`}
                className="relative overflow-hidden rounded-3xl border border-amber-100 bg-white/80 p-5 shadow-sm backdrop-blur"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-100/30 via-transparent to-rose-100/20" />
                <div className="relative flex items-start gap-4 animate-pulse">
                  <div className="h-14 w-14 rounded-2xl bg-amber-100" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-32 rounded bg-amber-100" />
                    <div className="h-3 w-20 rounded bg-amber-100" />
                  </div>
                </div>
                <div className="relative mt-4 space-y-2 animate-pulse">
                  <div className="h-3 w-full rounded bg-amber-100" />
                  <div className="h-3 w-5/6 rounded bg-amber-100" />
                </div>
                <div className="relative mt-4 flex flex-wrap gap-2 animate-pulse">
                  <span className="h-6 w-16 rounded-full bg-amber-100" />
                  <span className="h-6 w-14 rounded-full bg-amber-100" />
                  <span className="h-6 w-20 rounded-full bg-amber-100" />
                  <span className="h-6 w-12 rounded-full bg-amber-100" />
                </div>
                <div className="relative mt-6 h-10 w-full rounded-full bg-amber-100 animate-pulse" />
              </article>
            ))}
          </section>
        ) : (
          <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProfiles.map(({ profile, sharedCount }) => {
              const isConnected = connected[profile.id];
              return (
                <article
                  key={profile.id}
                  className="group relative overflow-hidden rounded-3xl border border-amber-100 bg-white/80 p-5 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-100/40 via-transparent to-rose-100/30 opacity-0 transition group-hover:opacity-100" />
                  <div className="relative flex items-start gap-4">
                    <div className="h-14 w-14 overflow-hidden rounded-2xl bg-gradient-to-br from-amber-200 to-rose-200 shadow-inner">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={profile.avatarUrl}
                        alt={profile.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-lg font-semibold leading-tight">
                          {profile.name}
                        </h2>
                        <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800">
                          {profile.age}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-500">
                        {profile.neighborhood} · {profile.city}
                      </p>
                    </div>
                    {viewerInterests.length > 0 && (
                      <span className="absolute right-0 top-0 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 shadow-sm">
                        {sharedCount} shared
                      </span>
                    )}
                  </div>

                  <p className="relative mt-4 text-sm leading-relaxed text-zinc-700">
                    {profile.bio}
                  </p>

                  <div className="relative mt-4 flex flex-wrap gap-2">
                    {profile.interests.map((interest) => (
                      <span
                        key={interest}
                        className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800 shadow-sm"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      toggleConnect(profile.id);
                      setToast(`Request sent to ${profile.name}`);
                      setTimeout(() => setToast(null), 1800);
                    }}
                    className={`relative mt-6 inline-flex w-full items-center justify-center rounded-full px-4 py-3 text-sm font-semibold shadow-lg transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isConnected
                        ? "bg-emerald-600 text-white shadow-emerald-300/50 hover:bg-emerald-700 focus-visible:outline-emerald-200"
                        : "bg-zinc-900 text-white shadow-amber-200/60 hover:-translate-y-0.5 hover:bg-black focus-visible:outline-amber-200"
                    }`}
                  >
                    {isConnected ? "Requested" : "Connect"}
                  </button>
                </article>
              );
            })}
          </section>
        )}

        {toast && (
          <div className="fixed bottom-6 right-6 z-50 rounded-2xl border border-emerald-100 bg-white px-4 py-3 text-sm font-semibold text-emerald-700 shadow-xl shadow-emerald-100/60">
            {toast}
          </div>
        )}
      </main>
    </div>
  );
}

