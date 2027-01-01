import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  X,
} from 'lucide-react';
import { GameWorld } from './components/GameWorld';
import { DATA_SHARDS, PROFILE, STATIONS, Station } from './data/portfolio';

export default function App() {
  const [nearbyStationId, setNearbyStationId] = useState<string | null>('hq');
  const [activeStation, setActiveStation] = useState<Station | null>(null);
  const [discoveredIds, setDiscoveredIds] = useState<Set<string>>(() => new Set(['hq']));
  const [collectedShards, setCollectedShards] = useState<Set<string>>(() => new Set());
  const [warpTarget, setWarpTarget] = useState<{
    position: [number, number, number];
    seq: number;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const dronePosRef = useRef({ x: 0, z: 2.6 });
  const [radarDrone, setRadarDrone] = useState({ x: 0, z: 2.6 });

  // Sync radar dot smoothly at ~15fps without re-rendering 3D Canvas
  useEffect(() => {
    const id = window.setInterval(() => {
      setRadarDrone({ x: dronePosRef.current.x, z: dronePosRef.current.z });
    }, 65);
    return () => window.clearInterval(id);
  }, []);

  const nearbyStation = useMemo(
    () => STATIONS.find((s) => s.id === nearbyStationId) ?? null,
    [nearbyStationId]
  );

  const handleNearbyChange = useCallback((stationId: string | null) => {
    setNearbyStationId(stationId);
    if (stationId) {
      setDiscoveredIds((prev) => {
        if (prev.has(stationId)) return prev;
        const next = new Set(prev);
        next.add(stationId);
        return next;
      });
    }
  }, []);

  const handleSelectStation = useCallback((station: Station) => {
    setActiveStation(station);
    setDiscoveredIds((prev) => {
      if (prev.has(station.id)) return prev;
      const next = new Set(prev);
      next.add(station.id);
      return next;
    });
    setWarpTarget((prev) => ({
      position: station.position,
      seq: (prev?.seq ?? 0) + 1,
    }));
  }, []);

  const handleCollectShard = useCallback((shardId: string) => {
    setCollectedShards((prev) => {
      if (prev.has(shardId)) return prev;
      const next = new Set(prev);
      next.add(shardId);
      return next;
    });
  }, []);

  // Keyboard shortcuts: E / Enter to inspect nearby station, Escape to close panel
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveStation(null);
      } else if (
        (e.key.toLowerCase() === 'e' || e.key === 'Enter') &&
        nearbyStation &&
        !activeStation
      ) {
        setActiveStation(nearbyStation);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nearbyStation, activeStation]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#06080c] text-[#e8eaed] select-none">
      {/* Full-viewport Playable 3D World */}
      <GameWorld
        activeStationId={activeStation?.id ?? null}
        nearbyStationId={nearbyStationId}
        discoveredIds={discoveredIds}
        collectedShards={collectedShards}
        warpTarget={warpTarget}
        onNearbyChange={handleNearbyChange}
        onSelectStation={handleSelectStation}
        onCollectShard={handleCollectShard}
        dronePosRef={dronePosRef}
      />

      {/* Top HUD Bar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-start justify-between p-4 sm:p-6">
        {/* Identity & Discovery Telemetry */}
        <div className="pointer-events-auto flex flex-col gap-2">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#090c12]/80 px-3.5 py-2 backdrop-blur-md">
            <img
              src="./favicon.svg"
              alt="BS monogram"
              className="h-8 w-8 shrink-0 rounded-lg border border-white/10 shadow-sm"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-sm font-semibold tracking-tight text-white">
                  {PROFILE.name}
                </h1>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              </div>
              <p className="font-mono text-[10.5px] tracking-wide text-white/50">
                {PROFILE.role} · {PROFILE.location}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-[10.5px] text-white/60">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#090c12]/75 px-3 py-1 backdrop-blur-md">
              <Compass className="h-3 w-3 text-white/50" />
              Nodes {discoveredIds.size}/{STATIONS.length}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#090c12]/75 px-3 py-1 backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-sky-400" />
              Shards {collectedShards.size}/{DATA_SHARDS.length}
            </span>
          </div>
        </div>

        {/* Quick External Actions */}
        <div className="pointer-events-auto flex items-center gap-2">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#090c12]/80 text-white/70 backdrop-blur-md transition-colors hover:border-white/30 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#090c12]/80 text-white/70 backdrop-blur-md transition-colors hover:border-white/30 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white px-4 text-xs font-semibold text-[#06080c] transition-opacity hover:opacity-90"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </a>
        </div>
      </header>

      {/* Proximity Action Prompt */}
      {nearbyStation && !activeStation && (
        <div className="pointer-events-none fixed inset-x-0 bottom-24 z-20 flex justify-center px-4">
          <button
            type="button"
            onClick={() => setActiveStation(nearbyStation)}
            className="pointer-events-auto flex cursor-pointer items-center gap-3 rounded-full border border-white/25 bg-[#0b0f18]/90 px-5 py-2.5 text-xs text-white shadow-[0_8px_30px_rgba(0,0,0,0.55)] backdrop-blur-md transition-transform hover:scale-[1.03]"
          >
            <span className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
              E
            </span>
            <span className="text-white/60">Inspect</span>
            <span className="font-display font-medium text-white">
              {nearbyStation.title}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-white/70" />
          </button>
        </div>
      )}

      {/* Bottom HUD: Controls (Left), Fast Travel Dock (Center), Live Mini-Radar (Right) */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 p-4 sm:p-6">
        {/* Controls Legend */}
        <div className="hidden items-center gap-3 rounded-xl border border-white/10 bg-[#090c12]/75 px-3.5 py-2 font-mono text-[10.5px] text-white/50 backdrop-blur-md lg:flex">
          <span>
            <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 text-white/80">
              WASD
            </kbd>{' '}
            Fly
          </span>
          <span>
            <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 text-white/80">
              Shift
            </kbd>{' '}
            Boost
          </span>
          <span>
            <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 text-white/80">
              Click
            </kbd>{' '}
            Steer
          </span>
          <span>
            <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 text-white/80">
              E
            </kbd>{' '}
            Inspect
          </span>
        </div>

        {/* Fast Travel / Station Warp Dock */}
        <nav
          aria-label="Station fast travel"
          className="pointer-events-auto mx-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/12 bg-[#090c12]/85 p-1.5 backdrop-blur-md"
        >
          {STATIONS.map((station) => {
            const isCurrent =
              activeStation?.id === station.id || nearbyStationId === station.id;
            const isVisited = discoveredIds.has(station.id);
            return (
              <button
                key={station.id}
                type="button"
                onClick={() => handleSelectStation(station)}
                className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1.5 font-mono text-[11px] transition-all ${
                  isCurrent
                    ? 'bg-white text-[#06080c] font-semibold'
                    : 'text-white/60 hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: isCurrent ? '#06080c' : station.accent,
                    opacity: isVisited || isCurrent ? 1 : 0.4,
                  }}
                />
                <span>{station.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Live Minimal Radar */}
        <div className="pointer-events-auto hidden flex-col items-end gap-1.5 md:flex">
          <div className="relative h-28 w-28 overflow-hidden rounded-2xl border border-white/12 bg-[#090c12]/85 p-2 backdrop-blur-md">
            <svg viewBox="-15 -15 30 30" className="h-full w-full">
              <circle
                cx="0"
                cy="0"
                r="13"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="0.3"
              />
              <circle
                cx="0"
                cy="0"
                r="6.5"
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="0.3"
              />
              <line
                x1="-14"
                y1="0"
                x2="14"
                y2="0"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="0.25"
              />
              <line
                x1="0"
                y1="-14"
                x2="0"
                y2="14"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="0.25"
              />

              {/* Station blips */}
              {STATIONS.map((s) => (
                <circle
                  key={s.id}
                  cx={s.position[0]}
                  cy={s.position[2]}
                  r={nearbyStationId === s.id ? 1.35 : 0.95}
                  fill={s.accent}
                  opacity={discoveredIds.has(s.id) ? 0.95 : 0.45}
                  className="cursor-pointer"
                  onClick={() => handleSelectStation(s)}
                />
              ))}

              {/* Live drone blip */}
              <circle
                cx={radarDrone.x}
                cy={radarDrone.z}
                r="1.15"
                fill="#ffffff"
              />
            </svg>
            <span className="pointer-events-none absolute bottom-1.5 left-2 font-mono text-[8.5px] uppercase tracking-widest text-white/35">
              Radar
            </span>
          </div>
        </div>
      </div>

      {/* Station Briefing Drawer */}
      {activeStation && (
        <aside className="fixed inset-y-4 right-4 z-30 flex w-[calc(100%-2rem)] max-w-md flex-col justify-between overflow-y-auto rounded-2xl border border-white/15 bg-[#090c13]/92 p-5 shadow-2xl backdrop-blur-xl sm:inset-y-5 sm:right-5">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-white/50">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: activeStation.accent }}
                  />
                  <span>
                    Node {activeStation.code}
                    {activeStation.year ? ` · ${activeStation.year}` : ''}
                  </span>
                </div>
                <h2 className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-white">
                  {activeStation.title}
                </h2>
                <p className="mt-0.5 text-xs text-white/55">
                  {activeStation.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveStation(null)}
                aria-label="Close panel"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/70 transition-colors hover:border-white/30 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-white/75">
              {activeStation.summary}
            </p>

            <div className="mt-4 border-t border-white/[0.08] pt-4">
              <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/45">
                Key Details
              </h3>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-white/70">
                {activeStation.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: activeStation.accent }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {activeStation.stack && activeStation.stack.length > 0 && (
              <div className="mt-4 border-t border-white/[0.08] pt-4">
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/45">
                  Technologies
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {activeStation.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-white/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Drawer Footer Actions */}
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-4">
            {activeStation.liveUrl && (
              <a
                href={activeStation.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#06080c] transition-opacity hover:opacity-90"
              >
                {activeStation.liveLabel ?? 'Open Live'}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {activeStation.extraLinks?.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/85 transition-colors hover:border-white/30 hover:bg-white/[0.08]"
              >
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5 text-white/70" />
              </a>
            ))}
            {activeStation.repoUrl && (
              <a
                href={activeStation.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white/85 transition-colors hover:border-white/30 hover:bg-white/[0.08]"
              >
                <Github className="h-3.5 w-3.5" />
                Source Code
              </a>
            )}

            {activeStation.type === 'contact' && (
              <>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#06080c] transition-opacity hover:opacity-90"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Send Email
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white/85 transition-colors hover:border-white/30 hover:bg-white/[0.08]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Email
                    </>
                  )}
                </button>
              </>
            )}

            {activeStation.type === 'hq' && (
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#06080c] transition-opacity hover:opacity-90"
              >
                <FileText className="h-3.5 w-3.5" />
                Open Resume
              </a>
            )}
          </div>
        </aside>
      )}
    </div>
  );
}
