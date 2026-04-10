import { useNavigate } from "react-router-dom";
import {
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
  Advanced: "text-gray-400 bg-black-400/10 border-gray",
};

export default function ArticleCard({ article, featured = false }) {
  const navigate = useNavigate();
  const Icon = iconMap[article.icon] || Zap;

  if (featured) {
    return (
      <div
        onClick={() => navigate(`/articles/${article.id}`)}
        className="relative rounded-2xl bg-[#0d1422] border border-white/10 p-6 cursor-pointer hover:border-white/20 transition-all group overflow-hidden"
      >
        <div
          className={`absolute inset-0 bg-gradient-to-br ${article.color} opacity-5 group-hover:opacity-10 transition-opacity`}
        ></div>
        <div className="relative">
          <div className="flex items-start justify-between mb-4">
            <div
              className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${article.color} flex items-center justify-center`}
            >
              <Icon size={20} className="text-white" />
            </div>
            <span
              className={`text-xs px-2 py-0.5 rounded-full border font-medium ${difficultyColors[article.difficulty]}`}
            >
              {article.difficulty}
            </span>
          </div>
          <h3 className="text-white font-bold text-lg leading-tight mb-2">
            {article.title}
          </h3>
          <p className="text-white/50 text-sm leading-relaxed mb-4 line-clamp-2">
            {article.excerpt}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center text-xs font-bold">
                {article.author[0]}
              </div>
              <div>
                <p className="text-white/70 text-xs font-medium">
                  {article.author}
                </p>
                <p className="text-white/30 text-xs">{article.role}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-white/30 text-xs">
              <Clock size={11} />
              <span>{article.readTime}</span>
              <ArrowUpRight
                size={14}
                className="ml-1 text-white/20 group-hover:text-white/50 transition-colors"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => navigate(`/articles/${article.id}`)}
      className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-white/10 cursor-pointer transition-all group"
    >
      <div
        className={`w-8 h-8 rounded-xl bg-gradient-to-br ${article.color} flex items-center justify-center shrink-0`}
      >
        <Icon size={14} className="text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white/80 text-sm font-medium truncate group-hover:text-white transition-colors">
          {article.title}
        </p>
        <p className="text-white/30 text-xs">{article.author}</p>
        {article.tags?.length > 0 && (
          <div className="flex gap-1 mt-1">
            {article.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-white/30"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
