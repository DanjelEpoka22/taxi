'use client';

import { useApp } from '../lib/context';
import { ALBANIA } from '../lib/albania';
import { ELBASAN, LISTED, byId } from '../lib/config';

// Vijë e butë që kalon nëpër të gjitha pikat (Catmull-Rom).
function smooth(points) {
  let d = `M${points[0]}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const [a, b, c, e] = [points[i - 1] || points[i], points[i], points[i + 1], points[i + 2] || points[i + 1]];
    const f = (p, q, r, s) => [p[0] + (r[0] - q[0]) / s, p[1] + (r[1] - q[1]) / s].map((v) => v.toFixed(1));
    d += `C${f(b, a, c, 6)} ${f(c, e, b, 6)} ${c}`;
  }
  return d;
}
const PATHS = Object.fromEntries(LISTED.map((r) => [r.id, smooth([ELBASAN, ...r.via, r.xy])]));

export default function RouteMap() {
  const { t, lang, trip, update } = useApp();
  const active = byId(trip.dest);

  return (
    <svg viewBox="24 78 712 496" className="route-map block w-full h-auto" role="img" aria-label={t('routes_title')}>
      <rect x="0" y="0" width="800" height="604" fill="var(--map-far)" />
      <rect x="-20" y="0" width="420" height="604" fill="var(--map-sea)" />
      <path d={ALBANIA} fill="var(--map-land)" stroke="var(--map-line)" strokeWidth="1.5" />
      <path d="M682 261C706 262 718 278 720 294C724 318 722 340 718 356C708 390 694 408 666 413C650 408 641 396 644 386C638 368 640 350 646 344C644 320 650 304 656 300C662 284 668 266 682 261Z" fill="var(--map-sea)" stroke="var(--map-line)" strokeWidth="1.5" />
      <text x="42" y="330" className="map-water">{t('sea')}</text>
      <text x="683" y="338" className="map-water" textAnchor="middle" transform="rotate(-84 683 338)">{t('lake')}</text>

      {LISTED.map((r) => <path key={r.id} d={PATHS[r.id]} className="map-road" />)}
      {active.km && (
        <g key={active.id}>
          <path d={PATHS[active.id]} className="map-glow" />
          <path d={PATHS[active.id]} className="map-active" pathLength="1" />
          <circle r="6" className="map-car"><animateMotion dur="4.500s" repeatCount="indefinite" path={PATHS[active.id]} calcMode="spline" keyTimes="0;0.85;1" keyPoints="0;1;1" keySplines=".4 0 .3 1;0 0 1 1" /></circle>
        </g>
      )}
      {LISTED.map((r) => {
        const on = r.id === trip.dest;
        const [dx, dy, anchor] = r.label;
        return (
          <g key={r.id} onClick={() => update({ dest: r.id })} className="cursor-pointer">
            <circle cx={r.xy[0]} cy={r.xy[1]} r="26" fill="transparent" />
            <circle cx={r.xy[0]} cy={r.xy[1]} r={on ? 8 : 5.5} fill={on ? 'var(--accent)' : 'var(--map-dot)'} />
            <text x={r.xy[0] + dx} y={r.xy[1] + dy} textAnchor={anchor} className={`map-city ${on ? 'on' : ''}`}>{r.name.al}</text>
          </g>
        );
      })}
      <circle cx={ELBASAN[0]} cy={ELBASAN[1]} r="17" fill="var(--taxi)" opacity=".22" />
      <circle cx={ELBASAN[0]} cy={ELBASAN[1]} r="8" fill="var(--taxi)" />
      <text x={ELBASAN[0] + 24} y={ELBASAN[1] + 22} className="map-city on">Elbasan</text>
    </svg>
  );
}
