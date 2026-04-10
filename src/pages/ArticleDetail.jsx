import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Calendar,
  Zap,
  Anchor,
  Server,
  Sparkles,
  Accessibility,
  GitBranch,
  Palette,
  Smartphone,
} from "lucide-react";
import { ClipLoader, PulseLoader } from "react-spinners";
import articles from "../data/reactBlogs.json";
import CodePreview from "../components/CodePreview";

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

// ─── Header Skeleton ───────────────────────────────────────────────────────
function HeaderSkeleton() {
  return (
    <div className="relative rounded-2xl bg-gradient-to-br from-[#131929] to-[#0d1422] border border-white/10 p-8 mb-6 overflow-hidden">
      <div className="space-y-5">
        {/* Icon + badge */}
        <div className="flex items-start justify-between">
          <div className="w-14 h-14 rounded-2xl bg-white/10 animate-pulse" />
          <div className="w-20 h-6 rounded-full bg-white/10 animate-pulse" />
        </div>
        {/* Title */}
        <div className="space-y-2">
          <div className="h-5 rounded-full bg-white/10 w-3/4 animate-pulse" />
          <div className="h-5 rounded-full bg-white/10 w-1/2 animate-pulse" />
        </div>
        {/* Excerpt */}
        <div className="space-y-2">
          <div className="h-3 rounded-full bg-white/5 w-full animate-pulse" />
          <div className="h-3 rounded-full bg-white/5 w-5/6 animate-pulse" />
          <div className="h-3 rounded-full bg-white/5 w-2/3 animate-pulse" />
        </div>
        {/* Author row */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/10 animate-pulse" />
            <div className="space-y-1.5">
              <div className="h-3 rounded-full bg-white/10 w-24 animate-pulse" />
              <div className="h-2.5 rounded-full bg-white/5 w-16 animate-pulse" />
            </div>
          </div>
          <div className="flex gap-3">
            <div className="h-3 rounded-full bg-white/5 w-14 animate-pulse" />
            <div className="h-3 rounded-full bg-white/5 w-20 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Tags Skeleton ─────────────────────────────────────────────────────────
function TagsSkeleton() {
  return (
    <div className="flex gap-2 mb-6">
      {[60, 72, 52, 80].map((w, i) => (
        <div
          key={i}
          className="h-6 rounded-full bg-white/5 animate-pulse"
          style={{ width: w }}
        />
      ))}
    </div>
  );
}

// ─── Code Block Skeleton ───────────────────────────────────────────────────
function CodeSkeleton() {
  return (
    <div className="mb-8">
      <div className="h-4 rounded-full bg-white/10 w-28 animate-pulse mb-3" />
      <div className="rounded-xl border border-white/10 bg-[#0d1117] p-5 space-y-2.5 min-h-[140px] flex flex-col justify-center items-center gap-3">
        <PulseLoader color="#6366f1" size={8} speedMultiplier={0.7} />
        <p className="text-white/20 text-xs">Loading code example...</p>
      </div>
    </div>
  );
}

// ─── Body Skeleton ─────────────────────────────────────────────────────────
function BodySkeleton() {
  return (
    <div className="space-y-6 mb-10">
      {[
        ["full", "5/6", "4/5"],
        ["full", "full", "3/4"],
        ["full", "5/6", "1/2"],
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

// ─── Related Skeleton ──────────────────────────────────────────────────────
function RelatedSkeleton() {
  return (
    <div>
      <div className="h-4 rounded-full bg-white/10 w-32 animate-pulse mb-3" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[0, 1].map((i) => (
          <div
            key={i}
            className="flex items-center gap-3 p-3 rounded-xl bg-[#0d1422] border border-white/5"
          >
            <div className="w-8 h-8 rounded-xl bg-white/10 animate-pulse shrink-0" />
            <div className="space-y-1.5 flex-1">
              <div className="h-3 rounded-full bg-white/10 animate-pulse w-4/5" />
              <div className="h-2.5 rounded-full bg-white/5 animate-pulse w-1/4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────
export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [codeLoading, setCodeLoading] = useState(true);

  // Simulate article fetch
  useEffect(() => {
    setLoading(true);
    setCodeLoading(true);
    const t1 = setTimeout(() => setLoading(false), 1200);
    const t2 = setTimeout(() => setCodeLoading(false), 2000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [id]);

  const article = articles.find((a) => a.id === Number(id));

  // Not found (after loading)
  if (!loading && !article) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-6">
        <h2 className="text-white text-xl font-bold mb-2">Article not found</h2>
        <button
          onClick={() => navigate("/articles")}
          className="text-[#58a6ff] text-sm"
        >
          ← Back to Articles
        </button>
      </div>
    );
  }

  const Icon = article ? iconMap[article.icon] || Zap : Zap;
  const related = article
    ? articles
        .filter((a) => a.id !== article.id && a.category === article.category)
        .slice(0, 2)
    : [];

  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* Back button */}
      <button
        onClick={() => navigate("/articles")}
        className="flex items-center gap-2 text-white/40 hover:text-white/70 text-sm mb-6 transition-colors"
      >
        <ArrowLeft size={14} /> Back to Articles
      </button>

      {/* ── Loading skeleton ── */}
      {loading ? (
        <>
          <HeaderSkeleton />
          <TagsSkeleton />
          <CodeSkeleton />
          <BodySkeleton />
          <RelatedSkeleton />
        </>
      ) : (
        <>
          {/* Header */}
          <div className="relative rounded-2xl bg-gradient-to-br from-[#131929] to-[#0d1422] border border-white/10 p-8 mb-6 overflow-hidden">
            <div
              className={`absolute inset-0 bg-gradient-to-br ${article.color} opacity-5`}
            />
            <div className="relative">
              <div className="flex items-start justify-between mb-6">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${article.color} flex items-center justify-center`}
                >
                  <Icon size={24} className="text-white" />
                </div>
                <span
                  className={`text-xs px-3 py-1 rounded-full border font-medium ${difficultyColors[article.difficulty]}`}
                >
                  {article.difficulty}
                </span>
              </div>
              <h1 className="text-2xl font-bold text-white leading-tight mb-3">
                {article.title}
              </h1>
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                {article.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center text-sm font-bold">
                    {article.author[0]}
                  </div>
                  <div>
                    <p className="text-white/80 text-sm font-semibold">
                      {article.author}
                    </p>
                    <p className="text-white/40 text-xs">{article.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-white/30 text-xs">
                  <div className="flex items-center gap-1">
                    <Clock size={12} />
                    <span>{article.readTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={12} />
                    <span>
                      {new Date(article.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-xs bg-white/5 text-white/50 border border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Code snippet */}
          <div className="mb-8">
            <h2 className="text-white font-semibold text-sm mb-3">
              Code Example
            </h2>
            {codeLoading ? (
              <div className="rounded-xl border border-white/10 bg-[#0d1117] p-5 min-h-[140px] flex flex-col items-center justify-center gap-3">
                <PulseLoader color="#6366f1" size={8} speedMultiplier={0.7} />
                <p className="text-white/20 text-xs">Loading code example...</p>
              </div>
            ) : (
              <CodePreview code={article.codeSnippet} lang="jsx" />
            )}
          </div>

          {/* Article body */}
          <div className="space-y-4 mb-10">
            {[
              `This article explores ${article.title.toLowerCase()} in depth. ${article.excerpt}`,
              `Understanding the fundamentals is key to mastering this concept. React's approach to this problem is both elegant and practical, providing developers with powerful tools to build better applications.`,
              `In practice, you'll find that applying these patterns consistently leads to more maintainable and performant code. The community has evolved best practices over time, and this guide reflects the most current thinking from core team members.`,
            ].map((para, i) => (
              <p key={i} className="text-white/50 leading-relaxed text-sm">
                {para}
              </p>
            ))}
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div>
              <h2 className="text-white font-semibold text-sm mb-3">
                Related Articles
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {related.map((a) => {
                  const RelIcon = iconMap[a.icon] || Zap;
                  return (
                    <div
                      key={a.id}
                      onClick={() => navigate(`/articles/${a.id}`)}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#0d1422] border border-white/5 hover:border-white/15 cursor-pointer transition-all"
                    >
                      <div
                        className={`w-8 h-8 rounded-xl bg-gradient-to-br ${a.color} flex items-center justify-center shrink-0`}
                      >
                        <RelIcon size={14} className="text-white" />
                      </div>
                      <div>
                        <p className="text-white/70 text-xs font-medium">
                          {a.title}
                        </p>
                        <p className="text-white/30 text-[10px]">
                          {a.readTime}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
