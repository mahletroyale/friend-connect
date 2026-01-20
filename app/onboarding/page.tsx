"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";

const interestSuggestions = [
  "Hiking",
  "Coffee chats",
  "Board games",
  "Live music",
  "Cooking",
  "Book clubs",
];

export default function OnboardingPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [interestsInput, setInterestsInput] = useState("");
  const [status, setStatus] = useState<"idle" | "saved">("idle");

  const interests = useMemo(
    () =>
      interestsInput
        .split(/,|\n/)
        .map((item) => item.trim())
        .filter(Boolean),
    [interestsInput],
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedCity = city.trim();

    if (!trimmedName || !trimmedCity) {
      setStatus("idle");
      return;
    }

    const payload = { name: trimmedName, city: trimmedCity, interests };

    try {
      localStorage.setItem("friendconnect_profile", JSON.stringify(payload));
      setStatus("saved");
      router.push("/discover");
    } catch (error) {
      console.error("Failed to save profile", error);
      setStatus("idle");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-amber-50 text-zinc-900">
      <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-10 px-6 pb-20 pt-14 sm:px-10">
        <header className="space-y-3 text-center sm:text-left">
          <p className="inline-flex items-center rounded-full border border-amber-200 bg-white/80 px-4 py-1 text-sm font-medium text-amber-700 shadow-sm backdrop-blur">
            Friendly onboarding
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Tell us about you
          </h1>
          <p className="max-w-2xl text-lg text-zinc-600">
            We&apos;ll use this to suggest people nearby who share your vibe.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-amber-100 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-zinc-700"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Doe"
                  className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-base shadow-inner shadow-amber-100 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="city"
                  className="text-sm font-medium text-zinc-700"
                >
                  City
                </label>
                <input
                  id="city"
                  name="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Denver, CO"
                  className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-base shadow-inner shadow-amber-100 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                  required
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <label
                    htmlFor="interests"
                    className="text-sm font-medium text-zinc-700"
                  >
                    Interests
                  </label>
                  <span className="text-xs text-zinc-500">
                    Separate with commas or new lines
                  </span>
                </div>
                <textarea
                  id="interests"
                  name="interests"
                  value={interestsInput}
                  onChange={(e) => setInterestsInput(e.target.value)}
                  placeholder="Hiking, coffee chats, live music..."
                  rows={4}
                  className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-base shadow-inner shadow-amber-100 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                  required
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  {interestSuggestions.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() =>
                        setInterestsInput((prev) =>
                          prev
                            ? `${prev.replace(/[,\\s]*$/, "")}, ${tag}`
                            : tag,
                        )
                      }
                      className="rounded-full border border-amber-100 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 transition hover:border-amber-200 hover:bg-amber-100"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center rounded-full bg-zinc-900 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-amber-200/40 transition hover:-translate-y-0.5 hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200"
              >
                Continue
              </button>

              {status === "saved" && (
                <p className="text-sm font-medium text-emerald-600">
                  Saved! We&apos;ll use this to match you soon.
                </p>
              )}
            </div>
          </form>

          <aside className="rounded-2xl border border-amber-100 bg-white/80 p-6 shadow-sm backdrop-blur sm:p-8">
            <p className="text-sm font-semibold text-amber-800">Preview</p>
            <div className="mt-4 space-y-4 rounded-xl border border-amber-100 bg-amber-50/60 p-4 text-sm text-zinc-800">
              <div>
                <p className="text-xs uppercase tracking-wide text-zinc-500">
                  Name
                </p>
                <p className="mt-1 font-semibold">{name || "—"}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-zinc-500">
                  City
                </p>
                <p className="mt-1 font-semibold">{city || "—"}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-zinc-500">
                  Interests
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {interests.length > 0 ? (
                    interests.map((interest) => (
                      <span
                        key={interest}
                        className="rounded-full bg-white px-3 py-1 text-xs font-medium text-amber-800 shadow-sm"
                      >
                        {interest}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-zinc-500">Add a few</span>
                  )}
                </div>
              </div>
            </div>
            <p className="mt-6 text-sm text-zinc-600">
              This preview shows what others might see. You can always update
              your details later.
            </p>
          </aside>
        </div>
      </main>
    </div>
  );
}
