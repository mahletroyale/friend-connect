"use client";

import { useEffect, useMemo, useState } from "react";

type Profile = {
  id: string;
  name: string;
  age: number;
  city: string;
  bio: string;
  interests: string[];
  avatarUrl: string;
};

const profiles: Profile[] = [
  {
    id: "mia-nyc",
    name: "Mia Chen",
    age: 27,
    city: "New York, NY",
    bio: "Product designer who hosts cozy board game nights and loves dim sum.",
    interests: ["Board games", "Brunch", "Indie films", "Pilates"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Mia&radius=50",
  },
  {
    id: "jay-denver",
    name: "Jay Morales",
    age: 31,
    city: "Denver, CO",
    bio: "Weekend hiker, espresso nerd, and always down for live music.",
    interests: ["Hiking", "Coffee", "Live music", "Photography"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Jay&radius=50",
  },
  {
    id: "sana-seattle",
    name: "Sana Rahman",
    age: 25,
    city: "Seattle, WA",
    bio: "Software engineer who bakes sourdough and organizes book swaps.",
    interests: ["Baking", "Book clubs", "Tech talks", "Thrifting"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Sana&radius=50",
  },
  {
    id: "lucas-austin",
    name: "Lucas Park",
    age: 29,
    city: "Austin, TX",
    bio: "Into pickleball, taco crawls, and late-night vinyl listening sessions.",
    interests: ["Pickleball", "Vinyl", "Tacos", "Travel"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Lucas&radius=50",
  },
  {
    id: "ariel-chi",
    name: "Ariel Johnson",
    age: 26,
    city: "Chicago, IL",
    bio: "Nonprofit marketer, museum buddy, and winter hot chocolate explorer.",
    interests: ["Museums", "Yoga", "Hot chocolate", "Volunteering"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Ariel&radius=50",
  },
  {
    id: "sam-sf",
    name: "Sam Patel",
    age: 33,
    city: "San Francisco, CA",
    bio: "Runner, house-plant dad, and curious about trying pottery next.",
    interests: ["Running", "Plants", "Startups", "Podcasts"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Sam&radius=50",
  },
  {
    id: "lena-bos",
    name: "Lena Petrova",
    age: 28,
    city: "Boston, MA",
    bio: "Data viz nerd who loves cozy coffee chats and contemporary art.",
    interests: ["Coffee chats", "Art shows", "Cycling", "Data viz"],
    avatarUrl: "https://api.dicebear.com/8.x/avataaars/svg?seed=Lena&radius=50",
  },
];

export default function DiscoverPage() {
  const [viewer, setViewer] = useState<{ name?: string; city?: string }>({});
  const [connected, setConnected] = useState<Record<string, boolean>>({});

  const connectedCount = useMemo(
    () => Object.values(connected).filter(Boolean).length,
    [connected],
  );

  useEffect(() => {
    try {
      const stored = localStorage.getItem("fc_profile");
      if (!stored) return;
      const parsed = JSON.parse(stored);
      setViewer({
        name: typeof parsed?.name === "string" ? parsed.name : "",
        city: typeof parsed?.city === "string" ? parsed.city : "",
      });
    } catch (error) {
      console.error("Failed to load saved profile", error);
    }
  }, []);

  const toggleConnect = (id: string) => {
    setConnected((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const displayName = viewer.name?.trim() || "there";
  const displayCity = viewer.city?.trim() || "your area";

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
          </div>
          <div className="flex items-center gap-3 self-start rounded-2xl border border-amber-100 bg-white/70 px-4 py-3 text-sm font-semibold text-amber-800 shadow-sm backdrop-blur">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_6px_rgba(16,185,129,0.2)]" />
            {connectedCount > 0
              ? `${connectedCount} connected`
              : "Ready to make a move?"}
          </div>
        </header>

        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {profiles.map((profile) => {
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
                    <p className="text-sm text-zinc-500">{profile.city}</p>
                  </div>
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
                  onClick={() => toggleConnect(profile.id)}
                  className={`relative mt-6 inline-flex w-full items-center justify-center rounded-full px-4 py-3 text-sm font-semibold shadow-lg transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isConnected
                      ? "bg-emerald-600 text-white shadow-emerald-300/50 hover:bg-emerald-700 focus-visible:outline-emerald-200"
                      : "bg-zinc-900 text-white shadow-amber-200/60 hover:-translate-y-0.5 hover:bg-black focus-visible:outline-amber-200"
                  }`}
                >
                  {isConnected ? "Connected" : "Connect"}
                </button>
              </article>
            );
          })}
        </section>
      </main>
    </div>
  );
}

