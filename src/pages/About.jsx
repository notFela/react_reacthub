import { useState, useEffect } from "react";
import { Mail, MapPin, Calendar } from "lucide-react";
import { ClipLoader, PulseLoader } from "react-spinners";

const contributors = [
  {
    name: "Dan Abramov",
    role: "React Core",
    initials: "D",
    color: "from-orange-500 to-red-500",
  },
  {
    name: "Sophie Alpert",
    role: "Engineering",
    initials: "S",
    color: "from-violet-500 to-purple-600",
  },
  {
    name: "Sebastian M",
    role: "Architecture",
    initials: "S",
    color: "from-blue-400 to-cyan-500",
  },
  {
    name: "Andrew Clark",
    role: "Core Team",
    initials: "A",
    color: "from-emerald-400 to-teal-500",
  },
];

const stats = [
  { label: "Articles", value: "50+" },
  { label: "Contributors", value: "12" },
  { label: "Readers", value: "10K" },
  { label: "Since", value: "2024" },
];

// ─── Skeletons ─────────────────────────────────────────────────────────────
function ProfileSkeleton() {
  return (
    <div className="flex items-start gap-6 mb-8">
      <div className="w-24 h-24 rounded-3xl bg-white/10 animate-pulse shrink-0" />
      <div className="space-y-2 pt-2">
        <div className="h-5 rounded-full bg-white/10 w-32 animate-pulse" />
        <div className="h-3.5 rounded-full bg-white/5 w-48 animate-pulse" />
      </div>
    </div>
  );
}

function StatsSkeleton() {
  return (
    <div className="grid grid-cols-4 gap-3 mb-8">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="rounded-xl bg-[#0d1422] border border-white/5 p-4 flex flex-col items-center gap-2"
        >
          <div className="h-6 rounded-full bg-white/10 w-10 animate-pulse" />
          <div className="h-2.5 rounded-full bg-white/5 w-14 animate-pulse" />
        </div>
      ))}
    </div>
  );
}

function AboutSkeleton() {
  return (
    <div className="mb-8 space-y-3">
      <div className="h-4 rounded-full bg-white/10 w-16 animate-pulse mb-3" />
      {[
        ["full", "5/6", "4/5"],
        ["full", "3/4"],
      ].map((lines, i) => (
        <div key={i} className="space-y-2">
          {lines.map((w, j) => (
            <div
              key={j}
              className={`h-3 rounded-full bg-white/5 animate-pulse w-${w}`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function ContributorsSkeleton() {
  return (
    <div className="mb-8">
      <div className="h-4 rounded-full bg-white/10 w-28 animate-pulse mb-4" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-xl bg-[#0d1422] border border-white/5 p-4 flex flex-col items-center gap-3"
          >
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center animate-pulse">
              <PulseLoader color="#6366f1" size={5} speedMultiplier={0.7} />
            </div>
            <div className="space-y-1.5 w-full flex flex-col items-center">
              <div className="h-3 rounded-full bg-white/10 w-3/4 animate-pulse" />
              <div className="h-2.5 rounded-full bg-white/5 w-1/2 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactSkeleton() {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#161b2e] to-[#0d1422] border border-white/10 p-6">
      <div className="h-4 rounded-full bg-white/10 w-28 animate-pulse mb-4" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-white/10 animate-pulse shrink-0" />
            <div className="h-3 rounded-full bg-white/5 w-36 animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────
export default function About() {
  const [pageLoading, setPageLoading] = useState(true);
  const [contributorsLoading, setContributorsLoading] = useState(true);

  // Simulate page load
  useEffect(() => {
    const t1 = setTimeout(() => setPageLoading(false), 1200);
    const t2 = setTimeout(() => setContributorsLoading(false), 1800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // Full-page loader
  if (pageLoading) {
    return (
      <div className="p-6 max-w-3xl mx-auto min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <ClipLoader color="#6366f1" size={40} speedMultiplier={0.8} />
        <p className="text-white/30 text-sm tracking-wide">Loading about...</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Profile header */}
      <div className="flex items-start gap-6 mb-8">
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-3xl font-bold shrink-0">
          R
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">ReactHub</h1>
          <p className="text-white/40 text-sm">
            Advanced React Learning Platform
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3 mb-8">
        {stats.map(({ label, value }) => (
          <div
            key={label}
            className="rounded-xl bg-[#0d1422] border border-white/5 p-4 text-center"
          >
            <p className="text-white font-bold text-xl">{value}</p>
            <p className="text-white/30 text-xs mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="text-white font-semibold mb-3">About</h2>
        <div className="space-y-3 text-white/50 text-sm leading-relaxed">
          <p>
            ReactHub is a curated platform for learning advanced React concepts.
            We collaborate with React core team members and industry experts to
            bring you in-depth tutorials, real-world patterns, and insider
            knowledge about the React ecosystem.
          </p>
          <p>
            Whether you're mastering hooks, exploring concurrent features, or
            building production applications, our content is designed to
            accelerate your journey from intermediate to expert React developer.
          </p>
        </div>
      </div>

      {/* Contributors — staggered load */}
      {contributorsLoading ? (
        <ContributorsSkeleton />
      ) : (
        <div className="mb-8">
          <h2 className="text-white font-semibold mb-4">Contributors</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {contributors.map(({ name, role, initials, color }) => (
              <div
                key={name}
                className="rounded-xl bg-[#0d1422] border border-white/5 hover:border-white/10 p-4 flex flex-col items-center gap-2 text-center transition-all cursor-pointer group"
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white font-bold text-lg group-hover:scale-105 transition-transform`}
                >
                  {initials}
                </div>
                <div>
                  <p className="text-white/80 text-xs font-semibold">{name}</p>
                  <p className="text-white/30 text-[10px]">{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Get in touch */}
      <div className="rounded-2xl bg-gradient-to-br from-[#161b2e] to-[#0d1422] border border-white/10 p-6">
        <h2 className="text-white font-semibold mb-4">Get in Touch</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { icon: Mail, text: "hello@reacthub.dev" },
            { icon: MapPin, text: "San Francisco, CA" },
            { icon: Calendar, text: "Mon-Fri, 9am-6pm PST" },
          ].map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="flex items-center gap-3 text-white/40 text-sm"
            >
              <Icon size={15} className="text-white/25 shrink-0" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
