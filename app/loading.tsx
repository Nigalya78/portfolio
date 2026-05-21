export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--background)] px-6 text-[var(--foreground)]">
      <div className="flex flex-col items-center gap-6 rounded-[2rem] border border-white/10 bg-[var(--panel)]/80 px-8 py-10 shadow-[0_25px_80px_rgba(2,6,23,0.35)] backdrop-blur-xl">
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-cyan-300/20 border-t-cyan-200" />
          <div className="absolute inset-3 rounded-full border border-white/10 bg-white/5" />
        </div>
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-100/70">Loading portfolio</p>
          <p className="mt-3 text-sm text-slate-300">Preparing a polished, recruiter-ready experience.</p>
        </div>
      </div>
    </main>
  );
}