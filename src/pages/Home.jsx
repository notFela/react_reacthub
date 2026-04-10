import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Star,
  TrendingUp,
  FileText,
  User,
  Tag,
} from "lucide-react";
import { ClipLoader, PulseLoader, BeatLoader } from "react-spinners";
import articles from "../data/reactBlogs.json";
import ArticleCard from "../components/ArticleCard";
import CodePreview from "../components/CodePreview";

const featured = articles
  .filter((a) => a.difficulty === "Advanced")
  .slice(0, 2);
const recent = articles.slice(0, 3);
const spotlight = articles[3];

export default function Home() {
  const navigate = useNavigate();

  // Simulate initial page load
  const [pageLoading, setPageLoading] = useState(true);

  // Simulate featured articles loading
  const [featuredLoading, setFeaturedLoading] = useState(true);

  // Simulate recent articles loading
  const [recentLoading, setRecentLoading] = useState(true);

  useEffect(() => {
    // Simulate page data fetch (1.2s)
    const pageTimer = setTimeout(() => setPageLoading(false), 1200);

    // Simulate featured fetch (1.8s)
    const featuredTimer = setTimeout(() => setFeaturedLoading(false), 1800);

    // Simulate recent fetch (2.2s)
    const recentTimer = setTimeout(() => setRecentLoading(false), 2200);

    return () => {
      clearTimeout(pageTimer);
      clearTimeout(featuredTimer);
      clearTimeout(recentTimer);
    };
  }, []);

  // Full-page loading overlay
  if (pageLoading) {
    return (
      <div className="bg-[#020617] min-h-screen flex flex-col items-center justify-center gap-4">
        <ClipLoader color="#6366f1" size={48} speedMultiplier={0.8} />
        <p className="text-white/40 text-sm tracking-wide">
          Loading articles...
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[#020617] min-h-screen text-white px-6 py-10">
      <div className="max-w-6xl mx-auto">
        {/* HERO */}
        <div className="relative rounded-3xl p-10 mb-10 overflow-hidden border border-white/10 bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#4c1d95]">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_#8b5cf6,_transparent_60%)]" />

          <div className="relative z-10 max-w-xl">
            <div className="flex items-center gap-2 mb-3 text-xs text-white/60">
              ⚡ <span>New: React 19 Compiler</span>
            </div>

            <h1 className="text-4xl font-bold mb-3">Master Modern React</h1>

            <p className="text-white/70 text-sm mb-6 leading-relaxed">
              Deep dives into React internals, hooks, patterns, and the
              ecosystem.
              <br />
              Written by core team members and industry experts.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => navigate("/articles")}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-sm font-semibold transition"
              >
                Explore Articles <ArrowRight size={16} />
              </button>

              <button
                onClick={() => navigate("/playground")}
                className="px-5 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-white/70"
              >
                Try Playground
              </button>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10 max-w-5xl mx-auto">
          {[
            { icon: FileText, label: "Articles", value: "50+" },
            { icon: User, label: "Authors", value: "12" },
            { icon: Tag, label: "Topics", value: "8" },
          ].map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="bg-[#020617] border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:bg-white/5 transition-all duration-300"
            >
              <div className="p-3 rounded-lg mb-3">
                <Icon size={30} className="text-[#7c86ff]" />
              </div>
              <p className="text-2xl font-semibold text-white">{value}</p>
              <p className="text-sm text-white/50">{label}</p>
            </div>
          ))}
        </div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* LEFT — Featured */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2 text-sm text-white/70">
              <Star size={14} className="text-yellow-400" />
              Featured Deep Dives
            </div>

            {featuredLoading ? (
              <div className="grid sm:grid-cols-2 gap-5">
                {[0, 1].map((i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 flex items-center justify-center min-h-[180px]"
                  >
                    <BeatLoader
                      color="#6366f1"
                      size={10}
                      speedMultiplier={0.7}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-5">
                {featured.map((a) => (
                  <ArticleCard key={a.id} article={a} featured />
                ))}
              </div>
            )}
          </div>

          {/* RIGHT */}
          <div className="space-y-6">
            {/* RECENT */}
            <div>
              <div className="flex items-center gap-2 mb-3 text-sm text-white/70">
                <TrendingUp size={14} className="text-emerald-400" />
                Recently Published
              </div>

              {recentLoading ? (
                <div className="flex flex-col gap-3">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-white/10 bg-white/5 p-4 flex items-center justify-center h-[72px]"
                    >
                      <PulseLoader
                        color="#34d399"
                        size={8}
                        speedMultiplier={0.7}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {recent.map((a) => (
                    <ArticleCard key={a.id} article={a} />
                  ))}
                </div>
              )}
            </div>

            {/* CODE SPOTLIGHT */}
            <div>
              <h2 className="text-sm text-white/70 mb-3">Code Spotlight</h2>
              <div className="rounded-xl border border-white/10 overflow-hidden bg-[#020617]">
                <CodePreview code={spotlight.codeSnippet} lang="jsx" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
