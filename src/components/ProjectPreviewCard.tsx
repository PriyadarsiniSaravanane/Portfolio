interface ProjectPreviewCardProps {
  projectId: string;
}

export function ProjectPreviewCard({ projectId }: ProjectPreviewCardProps) {
  if (projectId === 'neuronnook') {
    return (
      <div className="rounded-xl border border-white/10 bg-[#070b14] p-3.5 text-[11px] text-zinc-300">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
          <span className="font-mono-tabular text-[10px] font-medium text-sky-400">
            CLOUD WORKSPACE · OAUTH 2.0
          </span>
          <span className="font-mono-tabular text-[10px] text-emerald-400">Live on Vercel</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-2.5">
            <p className="text-[10px] text-zinc-400">Providers Connected</p>
            <p className="font-display mt-1 text-sm font-semibold text-white">Google + MS</p>
            <p className="mt-1 text-[10px] text-sky-300">Unified Token Flow</p>
          </div>
          <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-2.5">
            <p className="text-[10px] text-zinc-400">TypeScript Coverage</p>
            <p className="font-mono-tabular mt-1 text-sm font-semibold text-white">97.4%</p>
            <p className="mt-1 text-[10px] text-emerald-300">Next.js App Router</p>
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-between rounded-lg border border-white/[0.06] bg-black/40 px-2.5 py-1.5 text-[10px] text-zinc-400">
          <span>Session Sync</span>
          <span className="font-mono-tabular text-zinc-200">Multi-Tenant Auth</span>
        </div>
      </div>
    );
  }

  if (projectId === 'nexus-lab') {
    return (
      <div className="rounded-xl border border-white/10 bg-[#070b14] p-3.5 text-[11px] text-zinc-300">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
          <span className="font-mono-tabular text-[10px] font-medium text-indigo-400">
            TURBOREPO · COGNITIVE GRAPH
          </span>
          <span className="font-mono-tabular text-[10px] text-zinc-400">4 Packages</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-2.5">
            <p className="text-[10px] text-zinc-400">Graph + Relational</p>
            <p className="font-display mt-1 text-sm font-semibold text-white">Neo4j + PgSQL</p>
            <p className="mt-1 text-[10px] text-indigo-300">Prisma ORM Layer</p>
          </div>
          <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-2.5">
            <p className="text-[10px] text-zinc-400">Realtime Stream</p>
            <p className="font-display mt-1 text-sm font-semibold text-white">Socket.io</p>
            <p className="mt-1 text-[10px] text-emerald-300">Docker Compose</p>
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-between rounded-lg border border-white/[0.06] bg-black/40 px-2.5 py-1.5 text-[10px] text-zinc-400">
          <span>core · database · ai-engine · ui</span>
          <span className="font-mono-tabular text-zinc-200">CI Verified</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#070b14] p-3.5 text-[11px] text-zinc-300">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
        <span className="font-mono-tabular text-[10px] font-medium text-rose-400">
          ML ROUTING · FASTAPI + XGBOOST
        </span>
        <span className="font-mono-tabular text-[10px] text-emerald-400">PostGIS Ready</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-2.5">
          <p className="text-[10px] text-zinc-400">Hazard Scoring</p>
          <p className="font-display mt-1 text-sm font-semibold text-white">XGBoost API</p>
          <p className="mt-1 text-[10px] text-rose-300">Corridor Risk Weights</p>
        </div>
        <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-2.5">
          <p className="text-[10px] text-zinc-400">Mobile Vector UI</p>
          <p className="font-display mt-1 text-sm font-semibold text-white">Flutter + MapLibre</p>
          <p className="mt-1 text-[10px] text-sky-300">MongoDB Telemetry</p>
        </div>
      </div>
      <div className="mt-2.5 flex items-center justify-between rounded-lg border border-white/[0.06] bg-black/40 px-2.5 py-1.5 text-[10px] text-zinc-400">
        <span>Spatial Corridor Index</span>
        <span className="font-mono-tabular text-zinc-200">Dockerized Stack</span>
      </div>
    </div>
  );
}
