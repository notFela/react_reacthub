import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  X,
  Clock,
  ArrowUpRight,
  Zap,
  Anchor,
  Server,
  Sparkles,
  Accessibility,
  GitBranch,
  Palette,
  Smartphone,
} from "lucide-react";
import { ClipLoader } from "react-spinners";

import articles from "../data/reactBlogs.json";
import TopicPill from "../components/TopicPill";

const iconMap = {
  Zap,
  Anchor,
  Server,
  Sparkles,
  Accessibility,
  GitBranch,
  Palette,
  Smartphone,
};

const difficultyColors = {
  Beginner: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  Intermediate: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  Advanced: "text-rose-400 bg-rose-400/10 border-rose-400/20",
};

const categories = ["All", ...new Set(articles.map((a) => a.category))];

// ─── Large Card Skeleton ───────────────────────────────────────────────────
function LargeCardSkeleton() {
  return (
    <div className="xl:row-span-2 relative rounded-2xl border border-white/10 bg-[#131929] p-6 overflow-hidden min-h-[280px] flex flex-col justify-between">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="w-10 h-10 rounded-2xl bg-white/10 animate-pulse" />
          <div className="w-16 h-5 rounded-full bg-white/10 animate-pulse" />
        </div>
        <div className="space-y-2">
          <div className="h-4 rounded-full bg-white/10 w-4/5 animate-pulse" />
          <div className="h-4 rounded-full bg-white/10 w-3/5 animate-pulse" />
        </div>
        <div className="space-y-2 pt-1">
          <div className="h-3 rounded-full bg-white/5 w-full animate-pulse" />
          <div className="h-3 rounded-full bg-white/5 w-full animate-pulse" />
          <div className="h-3 rounded-full bg-white/5 w-2/3 animate-pulse" />
        </div>
      </div>
      <div className="flex items-center justify-between pt-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-white/10 animate-pulse" />
          <div className="space-y-1">
            <div className="h-2.5 rounded-full bg-white/10 w-20 animate-pulse" />
            <div className="h-2 rounded-full bg-white/5 w-14 animate-pulse" />
          </div>
        </div>
        <div className="w-12 h-3 rounded-full bg-white/5 animate-pulse" />
      </div>
    </div>
  );
}

// ─── Small Card Skeleton ───────────────────────────────────────────────────
function SmallCardSkeleton() {
  return (
    <div className="relative rounded-2xl border border-white/10 bg-[#0d1422] p-4 overflow-hidden">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
          <ClipLoader color="#6366f1" size={12} speedMultiplier={0.7} />
        </div>
        <div className="flex-1 min-w-0 space-y-2">
          <div className="h-3.5 rounded-full bg-white/10 w-4/5 animate-pulse" />
          <div className="h-2.5 rounded-full bg-white/5 w-1/3 animate-pulse" />
          <div className="flex gap-1 pt-0.5">
            <div className="h-4 w-12 rounded bg-white/5 animate-pulse" />
            <div className="h-4 w-10 rounded bg-white/5 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────
export default function Articles() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [pageLoading, setPageLoading] = useState(true);
  const [gridLoading, setGridLoading] = useState(false);
  const navigate = useNavigate();

  // Simulate initial page load
  useEffect(() => {
    const t = setTimeout(() => setPageLoading(false), 1400);
    return () => clearTimeout(t);
  }, []);

  // Simulate grid re-fetch when category changes
  useEffect(() => {
    if (pageLoading) return;
    setGridLoading(true);
    const t = setTimeout(() => setGridLoading(false), 700);
    return () => clearTimeout(t);
  }, [activeCategory]);

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const matchesSearch =
        !search ||
        a.title.toLowerCase().includes(search.toLowerCase()) ||
        a.author.toLowerCase().includes(search.toLowerCase()) ||
        a.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory =
        activeCategory === "All" || a.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts = { All: articles.length };
    articles.forEach((a) => {
      counts[a.category] = (counts[a.category] || 0) + 1;
    });
    return counts;
  }, []);

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All");
  };

  // ── Full-page loader ──
  if (pageLoading) {
    return (
      <div className="p-6 max-w-7xl mx-auto min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <ClipLoader color="#6366f1" size={40} speedMultiplier={0.8} />
        <p className="text-white/30 text-sm tracking-wide">
          Loading articles...
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* TITLE */}
      <h1 className="text-2xl font-bold text-white mb-6">All Articles</h1>

      {/* SEARCH */}
      <div className="flex gap-3 mb-4">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles, authors, or tags..."
            className="w-full pl-10 pr-10 py-3 rounded-xl bg-[#0b1220] border border-white/10 text-white/80 text-sm placeholder:text-white/30 focus:outline-none focus:border-white/20"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
            >
              <X size={14} />
            </button>
          )}
        </div>
        <button className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#0b1220] border border-white/10 text-white/50 text-sm hover:bg-white/5">
          <SlidersHorizontal size={16} />
          Filters
        </button>
      </div>

      {/* CATEGORY */}
      <div className="p-4 rounded-xl bg-[#0d1422] border border-white/5 mb-5">
        <p className="text-xs text-white/30 uppercase tracking-widest mb-3">
          Filter by Topic
        </p>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <TopicPill
              key={cat}
              label={`${cat} ${categoryCounts[cat] || 0}`}
              active={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
            />
          ))}
        </div>
      </div>

      {/* COUNT */}
      <p className="text-sm text-white/40 mb-4">
        Showing{" "}
        <span className="font-semibold text-white">{filtered.length}</span> of{" "}
        {articles.length} articles
      </p>

      {/* GRID LOADING */}
      {gridLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 auto-rows-[minmax(120px,auto)]">
          <LargeCardSkeleton />
          {Array.from({ length: 5 }).map((_, i) => (
            <SmallCardSkeleton key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        /* EMPTY */
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mb-4">
            <Search size={22} className="text-white/20" />
          </div>
          <h3 className="text-white font-semibold text-lg mb-1">
            No articles found
          </h3>
          <p className="text-white/30 text-sm mb-4">
            Try adjusting your search or filters
          </p>
          <button
            onClick={clearFilters}
            className="px-4 py-2 rounded-lg bg-[#58a6ff] text-[#0d1117] text-sm font-semibold"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        /* GRID */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 auto-rows-[minmax(120px,auto)]">
          {filtered.map((a) => {
            const Icon = iconMap[a.icon] || Zap;
            const isLarge = a.id === 1 || a.id === 5;

            return (
              <div
                key={a.id}
                onClick={() => navigate(`/articles/${a.id}`)}
                className={`relative rounded-2xl border border-white/10 hover:border-white/20 cursor-pointer transition-all group overflow-hidden
                  ${isLarge ? "xl:row-span-2 p-6 bg-[#131929]" : "p-4 bg-[#0d1422]"}`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${a.color} opacity-5 group-hover:opacity-10 transition`}
                />

                <div className="relative">
                  {isLarge ? (
                    <>
                      <div className="flex items-start justify-between mb-4">
                        <div
                          className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${a.color} flex items-center justify-center`}
                        >
                          <Icon size={18} className="text-white" />
                        </div>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full border font-medium ${difficultyColors[a.difficulty]}`}
                        >
                          {a.difficulty}
                        </span>
                      </div>
                      <h3 className="text-white font-semibold text-lg leading-snug mb-2">
                        {a.title}
                      </h3>
                      <p className="text-white/40 text-sm mb-5 leading-relaxed line-clamp-3">
                        {a.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-bold">
                            {a.author[0]}
                          </div>
                          <div>
                            <p className="text-white/60 text-xs font-medium">
                              {a.author}
                            </p>
                            <p className="text-white/30 text-[10px]">
                              {a.role}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-white/25 text-xs">
                          <Clock size={11} />
                          <span>{a.readTime}</span>
                          <ArrowUpRight
                            size={13}
                            className="ml-1 group-hover:text-white/60"
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-8 h-8 rounded-xl bg-gradient-to-br ${a.color} flex items-center justify-center shrink-0`}
                      >
                        <Icon size={14} className="text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white/80 text-sm font-medium leading-tight truncate">
                          {a.title}
                        </p>
                        <p className="text-white/30 text-xs mt-0.5">
                          {a.author}
                        </p>
                        <div className="flex gap-1 mt-1.5">
                          {a.tags.slice(0, 2).map((t) => (
                            <span
                              key={t}
                              className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-white/30"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
