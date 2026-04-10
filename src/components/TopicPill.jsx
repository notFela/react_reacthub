export default function TopicPill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
        active
          ? "bg-[#58a6ff]/15 text-[#58a6ff] border-[#58a6ff]/30"
          : "bg-white/5 text-white/50 border-white/10 hover:border-white/20 hover:text-white/70"
      }`}
    >
      {label}
    </button>
  );
}
