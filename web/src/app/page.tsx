"use client";

import { useMemo, useState } from "react";

type EnergyLevel = "any" | "chill" | "focused" | "high";
type TimeWindow = "any" | "quick" | "standard" | "deep";

type Activity = {
  id: string;
  title: string;
  description: string;
  energy: Exclude<EnergyLevel, "any">;
  window: Exclude<TimeWindow, "any">;
  vibe: "creative" | "wellness" | "connect" | "build";
  resources?: string[];
};

const activities: Activity[] = [
  {
    id: "micro-journal",
    title: "Micro-journal three wins",
    description: "Write three quick wins from the last 24 hours.",
    energy: "chill",
    window: "quick",
    vibe: "wellness",
    resources: ["Notebook", "Notes app"],
  },
  {
    id: "sunlight-lap",
    title: "Sunlight lap",
    description: "Step outside for ten minutes and walk a single block.",
    energy: "high",
    window: "quick",
    vibe: "wellness",
  },
  {
    id: "create-playlist",
    title: "Refresh a playlist",
    description: "Add five new tracks to your 'in rotation' playlist.",
    energy: "chill",
    window: "standard",
    vibe: "creative",
  },
  {
    id: "reach-out",
    title: "Send a gratitude ping",
    description: "Message someone and thank them for a recent moment.",
    energy: "chill",
    window: "quick",
    vibe: "connect",
  },
  {
    id: "ship-small",
    title: "Ship a micro feature",
    description: "Fix a papercut or polish a lingering rough edge.",
    energy: "focused",
    window: "standard",
    vibe: "build",
    resources: ["Issue tracker"],
  },
  {
    id: "vision-map",
    title: "Vision map refresh",
    description: "Sketch where you want to be in six months, no judgment.",
    energy: "focused",
    window: "deep",
    vibe: "creative",
  },
  {
    id: "cook-color",
    title: "Cook something colorful",
    description: "Make a meal using at least three different colors of produce.",
    energy: "high",
    window: "deep",
    vibe: "wellness",
  },
  {
    id: "idea-sprint",
    title: "Idea sprint",
    description: "Brain-dump ten ideas for a project without editing.",
    energy: "focused",
    window: "quick",
    vibe: "creative",
  },
  {
    id: "tidy-dash",
    title: "10-minute tidy dash",
    description: "Pick a small zone and reset it until the timer ends.",
    energy: "high",
    window: "quick",
    vibe: "wellness",
  },
  {
    id: "inbox-zero",
    title: "Inbox to zero",
    description: "Clear or snooze everything in a single inbox.",
    energy: "focused",
    window: "standard",
    vibe: "build",
  },
  {
    id: "deep-dive",
    title: "Deep dive hour",
    description: "Silence notifications and push one project forward.",
    energy: "focused",
    window: "deep",
    vibe: "build",
    resources: ["Do Not Disturb", "Focus playlist"],
  },
  {
    id: "micro-workout",
    title: "Micro workout",
    description: "Cycle three bodyweight movements for fifteen minutes.",
    energy: "high",
    window: "standard",
    vibe: "wellness",
  },
];

const energyFilters: { label: string; value: EnergyLevel }[] = [
  { label: "Any energy", value: "any" },
  { label: "Chill", value: "chill" },
  { label: "Focused", value: "focused" },
  { label: "High", value: "high" },
];

const windowFilters: { label: string; value: TimeWindow }[] = [
  { label: "Any time", value: "any" },
  { label: "Up to 10 min", value: "quick" },
  { label: "30 minute flow", value: "standard" },
  { label: "Immersive hour", value: "deep" },
];

const vibeCopy: Record<Activity["vibe"], string> = {
  creative: "Make something that didn't exist this morning.",
  wellness: "Treat your body like a co-founder.",
  connect: "Reach out and surprise someone.",
  build: "Ship just enough to move the needle.",
};

const vibeColors: Record<Activity["vibe"], string> = {
  creative: "from-amber-400 via-orange-500 to-rose-500",
  wellness: "from-emerald-400 via-teal-400 to-cyan-400",
  connect: "from-sky-400 via-indigo-400 to-purple-500",
  build: "from-violet-500 via-fuchsia-500 to-pink-500",
};

const vibeLabels: Record<Activity["vibe"], string> = {
  creative: "Creative spark",
  wellness: "Move + recharge",
  connect: "Connection boost",
  build: "Build momentum",
};

const pickRandom = (items: Activity[]): Activity =>
  items[Math.floor(Math.random() * items.length)] ?? activities[0];

export default function Home() {
  const [energy, setEnergy] = useState<EnergyLevel>("any");
  const [window, setWindow] = useState<TimeWindow>("any");
  const [customActivity, setCustomActivity] = useState("");
  const [customList, setCustomList] = useState<string[]>([]);

  const filteredActivities = useMemo(() => {
    return activities.filter((activity) => {
      const matchesEnergy = energy === "any" || activity.energy === energy;
      const matchesWindow = window === "any" || activity.window === window;
      return matchesEnergy && matchesWindow;
    });
  }, [energy, window]);

  const [featured, setFeatured] = useState<Activity>(() =>
    pickRandom(filteredActivities.length ? filteredActivities : activities),
  );

  const refreshFeatured = () => {
    const pool = filteredActivities.length ? filteredActivities : activities;
    setFeatured((prev) => {
      let next = pickRandom(pool);
      if (pool.length > 1) {
        while (next.id === prev.id) {
          next = pickRandom(pool);
        }
      }
      return next;
    });
  };

  const handleAddCustom = () => {
    if (!customActivity.trim()) {
      return;
    }
    setCustomList((prev) => [customActivity.trim(), ...prev.slice(0, 9)]);
    setCustomActivity("");
  };

  const visibleActivities = filteredActivities.slice(0, 6);

  return (
    <div className="min-h-screen bg-gray-950 font-sans text-gray-50">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="animate-pulse-slow absolute -left-32 top-12 h-72 w-72 rounded-full bg-pink-500/10 blur-3xl" />
        <div className="animate-pulse-slower absolute right-[-12rem] top-32 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="animate-pulse-slow absolute bottom-[-16rem] left-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 pb-24 pt-12 md:px-10 lg:px-16">
        <header className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm font-medium text-white/80 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Ready for a micro adventure?
          </div>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Do something that future-you will high-five you for.
          </h1>
          <p className="max-w-2xl text-balance text-lg text-white/70">
            Pick the energy you have, the time you can spare, and we&apos;ll
            surface one small, high-leverage move to make right now. Loop in
            your own ideas and build momentum on demand.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-[2fr_3fr]">
          <article className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/0 to-white/5" />
            <div className="relative flex h-full flex-col gap-6">
              <div>
                <span className="text-sm uppercase tracking-[0.2em] text-white/50">
                  Featured play
                </span>
                <h2 className="mt-3 text-3xl font-semibold text-white">
                  {featured.title}
                </h2>
                <p className="mt-3 text-base text-white/70">
                  {featured.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs font-medium uppercase tracking-wide text-white/70">
                  {vibeLabels[featured.vibe]}
                </span>
                <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs font-medium uppercase tracking-wide text-white/70">
                  {featured.energy === "chill"
                    ? "Low energy"
                    : featured.energy === "focused"
                      ? "Focused"
                      : "High energy"}
                </span>
                <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs font-medium uppercase tracking-wide text-white/70">
                  {featured.window === "quick"
                    ? "10 min"
                    : featured.window === "standard"
                      ? "30 min"
                      : "60 min"}
                </span>
              </div>

              {featured.resources && (
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                    Grab before you start
                  </p>
                  <ul className="mt-2 space-y-1 text-sm text-white/70">
                    {featured.resources.map((resource) => (
                      <li key={resource} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
                        {resource}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                type="button"
                onClick={refreshFeatured}
                className="group mt-auto inline-flex items-center justify-center gap-2 self-start rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium text-white transition hover:border-white/40 hover:bg-white/20"
              >
                New spark
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          </article>

          <div className="flex flex-col gap-6">
            <div className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur md:grid-cols-2">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                  Energy check-in
                </p>
                <div className="grid gap-2">
                  {energyFilters.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setEnergy(option.value)}
                      className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                        energy === option.value
                          ? "border-white/60 bg-white/20 text-white"
                          : "border-white/10 bg-black/20 text-white/70 hover:border-white/30 hover:text-white"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                  Time window
                </p>
                <div className="grid gap-2">
                  {windowFilters.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setWindow(option.value)}
                      className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                        window === option.value
                          ? "border-white/60 bg-white/20 text-white"
                          : "border-white/10 bg-black/20 text-white/70 hover:border-white/30 hover:text-white"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <section className="grid gap-4 md:grid-cols-2">
              {visibleActivities.map((activity) => (
                <article
                  key={activity.id}
                  className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-6"
                >
                  <div
                    className={`pointer-events-none absolute inset-0 opacity-70 blur-3xl transition ${`bg-gradient-to-br ${vibeColors[activity.vibe]}`}`}
                  />
                  <div className="relative flex h-full flex-col gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                        {vibeLabels[activity.vibe]}
                      </p>
                      <h3 className="mt-3 text-xl font-semibold text-white">
                        {activity.title}
                      </h3>
                      <p className="mt-2 text-sm text-white/70">
                        {activity.description}
                      </p>
                    </div>
                    <div className="mt-auto flex flex-wrap items-center gap-2 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-white/60">
                      <span>{activity.energy}</span>
                      <span className="opacity-60">•</span>
                      <span>{activity.window}</span>
                    </div>
                  </div>
                </article>
              ))}
            </section>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                Add your own spark
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-white">
                Queue a custom action
              </h2>
              <p className="mt-2 max-w-xl text-sm text-white/70">
                Keep it tiny, specific, and exciting. The aim is progress, not
                perfection. We&apos;ll save your last ten custom ideas for quick
                reuse.
              </p>
            </div>
            <div className="flex w-full items-center gap-3 rounded-full border border-white/20 bg-black/30 p-1.5 lg:max-w-lg">
              <input
                className="flex-1 bg-transparent px-4 text-sm text-white placeholder:text-white/40 focus:outline-none"
                placeholder="Ex: Book the climbing session for Friday"
                value={customActivity}
                onChange={(event) => setCustomActivity(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    handleAddCustom();
                  }
                }}
              />
              <button
                type="button"
                onClick={handleAddCustom}
                className="rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-gray-900 transition hover:bg-white"
              >
                Save
              </button>
            </div>
          </div>

          {customList.length > 0 && (
            <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {customList.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white/70"
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          {(Object.keys(vibeCopy) as Activity["vibe"][]).map((vibe) => (
            <article
              key={vibe}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-6"
            >
              <div
                className={`pointer-events-none absolute inset-0 opacity-60 blur-3xl ${`bg-gradient-to-br ${vibeColors[vibe]}`}`}
              />
              <div className="relative space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                  {vibeLabels[vibe]}
                </p>
                <p className="text-sm text-white/70">{vibeCopy[vibe]}</p>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
