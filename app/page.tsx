import Link from "next/link";

const steps = [
  {
    title: "Create profile",
    description: "Share your interests and pace so matches feel natural.",
  },
  {
    title: "Browse",
    description: "See people nearby who vibe like you—no awkward pressure.",
  },
  {
    title: "Connect",
    description: "Say hi, suggest a low-key hang, and build your circle.",
  },
];

const trust = [
  { title: "Verified profiles", icon: "✅" },
  { title: "Meet in public", icon: "🌿" },
  { title: "Report & block", icon: "🛡️" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-rose-50 text-zinc-900">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(251,191,36,0.10) 0, transparent 35%), radial-gradient(circle at 80% 10%, rgba(244,114,182,0.12) 0, transparent 32%), radial-gradient(circle at 60% 70%, rgba(52,211,153,0.10) 0, transparent 30%)",
        }}
      />

      <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-6 pb-20 pt-10 sm:px-10">
        <nav className="flex items-center justify-between gap-6 rounded-2xl border border-white/60 bg-white/80 px-5 py-3 shadow-sm backdrop-blur">
          <div className="text-lg font-semibold tracking-tight text-zinc-900">
            FriendConnect
          </div>
          <div className="hidden items-center gap-5 text-sm font-medium text-zinc-600 sm:flex">
            <a href="#how" className="transition hover:text-zinc-900">
              How it works
            </a>
            <a href="#trust" className="transition hover:text-zinc-900">
              Safety
            </a>
            <a href="#" className="transition hover:text-zinc-900">
              Sign in
            </a>
            <Link
              href="/onboarding"
              className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-zinc-900/15 transition hover:-translate-y-0.5 hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200"
            >
              Get Started
            </Link>
          </div>
        </nav>

        <header className="mt-14 flex flex-col items-center text-center sm:items-start sm:text-left">
          <div className="inline-flex items-center rounded-full border border-amber-200 bg-white/70 px-4 py-2 text-sm font-semibold text-amber-700 shadow-sm backdrop-blur">
            New in town? We got you.
          </div>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-5xl md:text-6xl">
            Make friends who share your energy, pace, and plans.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-zinc-600 sm:text-xl">
            Get matched with people nearby who actually feel like your vibe.
            No awkward small talk—just genuine connections and easy, low-key
            plans.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/onboarding"
              className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-amber-200/50 transition hover:-translate-y-0.5 hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200"
            >
              Get Started
            </Link>
            <a
              href="#how"
              className="text-sm font-semibold text-amber-700 underline-offset-4 transition hover:underline"
            >
              See how it works
            </a>
          </div>
        </header>

        <section
          id="how"
          className="mt-20 grid gap-6 rounded-3xl border border-white/70 bg-white/80 p-8 shadow-lg shadow-amber-100/40 backdrop-blur sm:grid-cols-3"
        >
          <div className="sm:col-span-3">
            <h2 className="text-xl font-semibold text-zinc-900">How it works</h2>
            <p className="mt-2 text-sm text-zinc-600">
              A simple flow to meet people who feel like instant friends.
            </p>
          </div>
          {steps.map((step) => (
            <div
              key={step.title}
              className="rounded-2xl border border-amber-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="text-sm font-semibold text-amber-700">
                {step.title}
              </div>
              <p className="mt-2 text-sm text-zinc-600">{step.description}</p>
            </div>
          ))}
        </section>

        <section
          id="trust"
          className="mt-12 flex flex-col gap-4 rounded-2xl border border-white/70 bg-white/80 p-6 shadow-md backdrop-blur sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h3 className="text-base font-semibold text-zinc-900">
              Built for safety and respect
            </h3>
            <p className="text-sm text-zinc-600">
              Ground rules that keep every interaction kind and comfortable.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {trust.map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-2 rounded-xl border border-amber-100 bg-amber-50/60 px-3 py-2 text-sm font-medium text-amber-800"
              >
                <span aria-hidden="true">{item.icon}</span>
                <span>{item.title}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
