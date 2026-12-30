import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getSelectedVehicle, getSettings, getUserVehicles } from '$lib/server/vehicles';
import { getCharts, getVehicleAverages, fmtReportVal, type ChartDef } from '$lib/server/charts';
import { retentionCutoff } from '$lib/server/plans';

// Card sparkline geometry, 100x56 viewBox. Dense histories group by
// screen column keeping first, min, max and last, so a spike never
// averages away on the card.
function sparkLine(def: ChartDef): { line: string; area: string; lastX: number; lastY: number } | null {
  const pts = def.points;
  if (pts.length < 2) return null;
  const W = 100;
  const H = 56;
  const t0 = pts[0].t;
  const t1 = pts[pts.length - 1].t;
  const vs = pts.map((p) => p.v);
  const vmin = Math.min(...vs);
  const vmax = Math.max(...vs);
  const span = vmax - vmin || 1;
  const X = (t: number) => (t1 > t0 ? ((t - t0) / (t1 - t0)) * (W - 4) + 2 : W / 2);
  const Y = (v: number) => H - 4 - ((v - vmin) / span) * (H - 10);
  let draw = pts;
  if (pts.length > 160) {
    const cols = new Map<number, typeof pts>();
    for (const p of pts) {
      const c = Math.floor(X(p.t));
      const arr = cols.get(c) ?? [];
      arr.push(p);
      cols.set(c, arr);
    }
    draw = [];
    for (const c of [...cols.keys()].sort((a, b) => a - b)) {
      const arr = cols.get(c)!;
      const keep = [arr[0], arr.reduce((a, b) => (b.v < a.v ? b : a)), arr.reduce((a, b) => (b.v > a.v ? b : a)), arr[arr.length - 1]];
      for (const p of keep.sort((a, b) => a.t - b.t)) {
        if (draw[draw.length - 1] !== p) draw.push(p);
      }
    }
  }
  const coords = draw.map((p) => `${X(p.t).toFixed(1)},${Y(p.v).toFixed(1)}`);
  const last = pts[pts.length - 1];
  return {
    line: coords.join(' '),
    area: `M ${coords[0]} L ${coords.slice(1).join(' L ')} L ${X(last.t).toFixed(1)},${H} L ${X(pts[0].t).toFixed(1)},${H} Z`,
    lastX: Number(X(last.t).toFixed(1)),
    lastY: Number(Y(last.v).toFixed(1))
  };
}

function sparkBars(def: ChartDef): { x: number; y: number; w: number; h: number }[] | null {
  const pts = def.points;
  if (!pts.length || !pts.some((p) => (p.n ?? 0) > 0)) return null;
  const W = 100;
  const H = 56;
  const vmax = Math.max(...pts.map((p) => p.v)) || 1;
  const slot = W / pts.length;
  const w = Math.max(1, slot * 0.68);
  return pts
    .filter((p) => (p.n ?? 0) > 0)
    .map((p) => {
      const i = pts.indexOf(p);
      const h = Math.max(1.5, (p.v / vmax) * (H - 8));
      return {
        x: Number((i * slot + (slot - w) / 2).toFixed(1)),
        y: Number((H - h).toFixed(1)),
        w: Number(w.toFixed(1)),
        h: Number(h.toFixed(1))
      };
    });
}

export const load: PageServerLoad = async ({ locals, cookies }) => {
  const user = locals.user!;
  const access = await getSelectedVehicle(cookies, user.id);
  if (!access) throw redirect(303, '/vehicle/new');
  const s = await getSettings(user.id);
  const cutoff = await retentionCutoff(user.id);
  const defs = await getCharts(access.vehicle.id, s, cutoff, access.vehicle.costTracking === 1);

  const vehicles = (await getUserVehicles(user.id))
    .filter((a) => a.vehicle.active === 1 && a.vehicle.costTracking !== 1)
    .map((a) => ({ id: a.vehicle.id, name: a.vehicle.name }));
  const averages = await getVehicleAverages(vehicles, s, cutoff);

  const card = (def: ChartDef) => {
    if (def.kind === 'compare') {
      const mine = averages.find((a) => a.id === access.vehicle.id);
      const max = Math.max(...averages.map((a) => a.v), 1);
      return {
        key: def.key,
        cap: def.cap,
        color: def.color,
        href: averages.length ? `/reporting/view?chart=${def.key}` : null,
        headline: mine ? fmtReportVal({ ...def, suffix: '' }, mine.v) : 'No data',
        sub: mine ? `${access.vehicle.name}${def.suffix ? ` ·${def.suffix}` : ''}` : 'No valid intervals',
        line: null,
        bars: null,
        cmpBars: averages.slice(0, 4).map((a) => ({
          h: Number(((a.v / max) * 48).toFixed(1)),
          mine: a.id === access.vehicle.id
        }))
      };
    }
    const recorded = def.kind === 'bars' ? def.points.filter((p) => (p.n ?? 0) > 0) : def.points;
    const has = recorded.length > 0 && (def.kind === 'bars' || def.points.length >= 2);
    const headlineVal =
      def.headline === 'total'
        ? recorded.reduce((a, p) => a + p.v, 0)
        : def.points[def.points.length - 1]?.v;
    return {
      key: def.key,
      cap: def.cap,
      color: def.color,
      href: has ? `/reporting/view?chart=${def.key}` : null,
      headline: has && headlineVal != null ? fmtReportVal(def, headlineVal) : 'No data',
      sub: !has
        ? 'Nothing recorded yet'
        : def.headline === 'total'
          ? 'Total'
          : def.key === 'fuel-per-100'
            ? `Last · 100 ${s.distanceUnit === 'Miles' ? 'mi' : 'km'}`
            : def.key === 'efficiency'
              ? `Last${def.suffix ? ` ·${def.suffix}` : ''}`
              : 'Latest',
      line: def.kind === 'line' ? sparkLine(def) : null,
      bars: def.kind === 'bars' ? sparkBars(def) : null,
      cmpBars: null
    };
  };

  return {
    vehicleName: access.vehicle.name,
    groups: [
      { label: 'Fuel-Ups', tick: '--orange', cards: defs.filter((d) => d.group === 'fuel').map(card) },
      { label: 'Services & Expenses', tick: '--blue', cards: defs.filter((d) => d.group === 'se').map(card) },
      { label: 'Overall', tick: '--purple', cards: defs.filter((d) => d.group === 'overall').map(card) }
    ]
  };
};
