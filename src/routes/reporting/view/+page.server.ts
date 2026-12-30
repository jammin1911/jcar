import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getSelectedVehicle, getSettings, getUserVehicles } from '$lib/server/vehicles';
import {
  getCharts,
  getSpendingSeries,
  getVehicleAverages,
  fmtReportVal,
  type ChartDef,
  type ChartPoint
} from '$lib/server/charts';
import { retentionCutoff } from '$lib/server/plans';
import { fmtDate } from '$lib/format';

const RANGES = [
  { key: 'this-month', label: 'This Month', months: -1 },
  { key: '1m', label: '1M', months: 1 },
  { key: '3m', label: '3M', months: 3 },
  { key: '6m', label: '6M', months: 6 },
  { key: '1y', label: '1Y', months: 12 },
  { key: 'all', label: 'All', months: 0 }
];

const W = 400;
const H = 250;
const L = 52;
const R = 10;
const T = 14;
const B = 30;
const MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const monthLabel = (t: number) => {
  const d = new Date(t);
  return `${MN[d.getMonth()]} ${d.getFullYear()}`;
};

interface InspectPoint {
  x: number;
  y: number;
  date: string;
  value: string;
}

function statsOf(def: ChartDef, vals: number[]) {
  if (!vals.length) return null;
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  return {
    count: vals.length,
    min: fmtReportVal(def, min),
    avg: fmtReportVal(def, avg),
    max: fmtReportVal(def, max),
    avgRaw: avg
  };
}

export const load: PageServerLoad = async ({ locals, cookies, url }) => {
  const user = locals.user!;
  const access = await getSelectedVehicle(cookies, user.id);
  if (!access) throw redirect(303, '/vehicle/new');
  const s = await getSettings(user.id);
  const cutoffRet = await retentionCutoff(user.id);
  const defs = await getCharts(access.vehicle.id, s, cutoffRet, access.vehicle.costTracking === 1);
  const key = url.searchParams.get('chart') ?? '';
  const def = defs.find((d) => d.key === key);
  if (!def) throw redirect(303, '/reporting');

  const rangeParam = url.searchParams.get('range') ?? 'all';
  const range = RANGES.some((r) => r.key === rangeParam) ? rangeParam : 'all';
  const months = RANGES.find((r) => r.key === range)!.months;

  // The period anchors at the newest data point, not wall-clock now,
  // so historical data still filters sensibly. This Month is the one
  // exception, it means the current calendar month by the clock.
  const end = def.points.length ? def.points[def.points.length - 1].t : Date.now();
  let cutoff: number;
  if (range === 'this-month') {
    const now = new Date();
    cutoff = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  } else if (months > 0) {
    const d = new Date(end);
    d.setMonth(d.getMonth() - months);
    cutoff = d.getTime();
  } else {
    cutoff = Number.NEGATIVE_INFINITY;
  }

  // Spending toggles, All Vehicles plus record types, carried in the
  // URL so switching period keeps them.
  const SPEND_TYPES = ['fuel', 'service', 'expense'];
  const spendAll = url.searchParams.get('veh') === 'all';
  const typesCustom = url.searchParams.has('tf') || url.searchParams.has('types');
  const rawTypes = url.searchParams.getAll('types').flatMap((v) => v.split(',')).filter(Boolean);
  const spendTypes = typesCustom ? SPEND_TYPES.filter((t) => rawTypes.includes(t)) : [...SPEND_TYPES];
  const spendExtra =
    key === 'spending'
      ? `${spendAll ? '&veh=all' : ''}${typesCustom ? `&tf=1${spendTypes.length ? `&types=${spendTypes.join(',')}` : ''}` : ''}`
      : '';

  const ranges = RANGES.map((r) => ({
    key: r.key,
    label: r.label,
    active: r.key === range,
    href: `/reporting/view?chart=${key}&range=${r.key}${spendExtra}`
  }));

  const base = {
    title: def.title,
    color: def.color,
    ranges,
    vehicleName: spendAll && key === 'spending' ? 'All Vehicles' : access.vehicle.name,
    readingLabel: def.readingLabel
  };

  if (def.kind === 'compare') {
    const vehicles = (await getUserVehicles(user.id))
      .filter((a) => a.vehicle.active === 1 && a.vehicle.costTracking !== 1)
      .map((a) => ({ id: a.vehicle.id, name: a.vehicle.name }));
    const averages = await getVehicleAverages(vehicles, s, cutoffRet);
    const max = Math.max(...averages.map((a) => a.v), 1);
    const mean = averages.length ? averages.reduce((a, b) => a + b.v, 0) / averages.length : 0;
    const mine = averages.find((a) => a.id === access.vehicle.id);
    return {
      ...base,
      kind: 'compare' as const,
      rangeLabel: 'All recorded history',
      headlineLabel: 'Average efficiency',
      headline: mine ? fmtReportVal(def, mine.v) : 'No data',
      chart: null,
      bars: null,
      inspect: [] as InspectPoint[],
      stats: averages.length
        ? {
            count: averages.length,
            min: fmtReportVal(def, Math.min(...averages.map((a) => a.v))),
            avg: fmtReportVal(def, mean),
            max: fmtReportVal(def, Math.max(...averages.map((a) => a.v)))
          }
        : null,
      summary:
        mine && averages.length > 1
          ? `${access.vehicle.name} averages ${fmtReportVal(def, mine.v)}, ${fmtReportVal(def, Math.abs(mine.v - mean))} ${mine.v >= mean ? 'above' : 'below'} the average of ${averages.length} vehicles.`
          : averages.length === 1
            ? 'Only one vehicle has enough full-tank history to compare.'
            : 'No vehicle has enough full-tank history yet.',
      cmpBars: averages.map((a) => ({
        name: a.name,
        value: fmtReportVal(def, a.v),
        h: Number(((a.v / max) * 190).toFixed(1)),
        mine: a.id === access.vehicle.id
      })),
      spend: null
    };
  }

  let srcPoints = def.points;
  if (key === 'spending' && (spendAll || typesCustom)) {
    const ids = spendAll
      ? (await getUserVehicles(user.id)).filter((a) => a.vehicle.active === 1 && a.vehicle.costTracking !== 1).map((a) => a.vehicle.id)
      : [access.vehicle.id];
    srcPoints = await getSpendingSeries(ids, spendTypes, cutoffRet);
  }
  const pts = srcPoints.filter((p) => p.t >= cutoff);
  const recorded = def.kind === 'bars' ? pts.filter((p) => (p.n ?? 0) > 0) : pts;
  const stats = statsOf(def, recorded.map((p) => p.v));
  const rangeLabel = pts.length
    ? `${fmtDate(new Date(pts[0].t).toISOString(), s)} - ${fmtDate(new Date(pts[pts.length - 1].t).toISOString(), s)}`
    : 'No data in this period';
  const spend =
    key === 'spending'
      ? {
          all: spendAll,
          typeOptions: [
            { key: 'fuel', label: 'Fuel', on: spendTypes.includes('fuel') },
            { key: 'service', label: 'Service', on: spendTypes.includes('service') },
            { key: 'expense', label: 'Expenses', on: spendTypes.includes('expense') }
          ]
        }
      : null;

  if (def.kind === 'bars') {
    const total = recorded.reduce((a, p) => a + p.v, 0);
    let bars = null;
    let inspect: InspectPoint[] = [];
    if (pts.length >= 1 && recorded.length >= 1) {
      const first = pts[0].t;
      const lastD = new Date(pts[pts.length - 1].t);
      const spanEnd = new Date(lastD.getFullYear(), lastD.getMonth() + 1, 1).getTime();
      const spanMonths = Math.max(1, pts.length);
      const plotW = W - L - R;
      const slot = plotW / spanMonths;
      const barW = Math.max(1.5, slot * 0.68);
      const vmax = Math.max(...recorded.map((p) => p.v)) || 1;
      const hi = vmax * 1.08;
      const Y = (v: number) => T + (1 - v / hi) * (H - T - B);
      const baseY = Y(0);
      const rects = pts
        .filter((p) => (p.n ?? 0) > 0)
        .map((p) => {
          const slotX = L + ((p.t - first) / (spanEnd - first)) * plotW;
          const x = slotX + (slot - barW) / 2;
          const y = Y(p.v);
          return {
            x: Number(x.toFixed(1)),
            y: Number(y.toFixed(1)),
            w: Number(barW.toFixed(1)),
            h: Number(Math.max(1.5, baseY - y).toFixed(1))
          };
        });
      inspect = pts.map((p) => {
        const slotX = L + ((p.t - first) / (spanEnd - first)) * plotW;
        return {
          x: Number((slotX + slot / 2).toFixed(1)),
          y: Number(Y(Math.max(0, p.v)).toFixed(1)),
          date: monthLabel(p.t),
          value: (p.n ?? 0) > 0 ? fmtReportVal(def, p.v) : 'No records'
        };
      });
      bars = {
        rects,
        baseY: Number(baseY.toFixed(1)),
        yTicks: [0, 0.5, 1].map((f) => ({
          y: Number(Y(vmax * f).toFixed(1)),
          label: fmtReportVal({ ...def, decimals: def.decimals > 0 ? 0 : 0, suffix: '' }, vmax * f)
        })),
        xTicks: [
          { x: L, label: monthLabel(first), anchor: 'start' },
          ...(pts.length > 2
            ? [{ x: L + plotW / 2, label: monthLabel(pts[Math.floor(pts.length / 2)].t), anchor: 'middle' }]
            : []),
          { x: W - R, label: monthLabel(pts[pts.length - 1].t), anchor: 'end' }
        ]
      };
    }
    return {
      ...base,
      kind: 'bars' as const,
      rangeLabel,
      headlineLabel: 'Total for the period',
      headline: recorded.length ? fmtReportVal(def, total) : 'No data',
      chart: null,
      bars,
      inspect,
      stats: stats ? { count: stats.count, min: stats.min, avg: stats.avg, max: stats.max } : null,
      summary: recorded.length
        ? `${fmtReportVal(def, total)} over ${recorded.length} recorded month${recorded.length === 1 ? '' : 's'}, averaging ${stats?.avg} a month.`
        : 'Nothing recorded in this period.',
      cmpBars: null,
      spend
    };
  }

  // Line report. Raw and trailing-three smooth share one y scale, the
  // summary and stats always describe the raw readings.
  let chart = null;
  let inspect: InspectPoint[] = [];
  if (pts.length >= 1) {
    let tmin = pts[0].t;
    let tmax = pts[pts.length - 1].t;
    if (tmax - tmin < 86400000) {
      tmin -= 43200000;
      tmax += 43200000;
    }
    const X = (t: number) => L + ((t - tmin) / (tmax - tmin)) * (W - L - R);
    const vals = pts.map((p) => p.v);
    let vmin = Math.min(...vals);
    let vmax = Math.max(...vals);
    if (vmax - vmin < 1e-9) {
      vmin -= 1;
      vmax += 1;
    }
    const pad = (vmax - vmin) * 0.08;
    const lo = vmin - pad;
    const hi = vmax + pad;
    const Y = (v: number) => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);

    // Break the line after long gaps so distant history does not draw
    // a fake slope across years with no readings.
    const gaps = pts.slice(1).map((p, i) => p.t - pts[i].t).sort((a, b) => a - b);
    const medianGap = gaps.length ? gaps[Math.floor(gaps.length / 2)] : 0;
    const breakAfter = Math.min(730, Math.max(120, (medianGap / 86400000) * 8)) * 86400000;

    const segments: ChartPoint[][] = [[pts[0]]];
    for (let i = 1; i < pts.length; i++) {
      if (pts[i].t - pts[i - 1].t > breakAfter) segments.push([]);
      segments[segments.length - 1].push(pts[i]);
    }
    const pathOf = (points: { x: number; y: number }[][]) =>
      points
        .filter((seg) => seg.length > 1)
        .map((seg) => `M ${seg.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L ')}`)
        .join(' ');
    const areaOf = (points: { x: number; y: number }[][]) =>
      points
        .filter((seg) => seg.length > 1)
        .map(
          (seg) =>
            `M ${seg.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L ')} L ${seg[seg.length - 1].x.toFixed(1)},${(H - B).toFixed(1)} L ${seg[0].x.toFixed(1)},${(H - B).toFixed(1)} Z`
        )
        .join(' ');

    const rawSegs = segments.map((seg) => seg.map((p) => ({ x: X(p.t), y: Y(p.v) })));
    const smoothVals = pts.map((p, i) => {
      const from = Math.max(0, i - 2);
      const window = pts.slice(from, i + 1);
      return window.reduce((a, q) => a + q.v, 0) / window.length;
    });
    let idx = 0;
    const smoothSegs = segments.map((seg) =>
      seg.map((p) => ({ x: X(p.t), y: Y(smoothVals[idx++]) }))
    );

    inspect = pts.map((p) => ({
      x: Number(X(p.t).toFixed(1)),
      y: Number(Y(p.v).toFixed(1)),
      date: fmtDate(new Date(p.t).toISOString(), s),
      value: fmtReportVal(def, p.v)
    }));

    const tickVals = [0, 0.25, 0.5, 0.75, 1].map((f) => vmin + (vmax - vmin) * f);
    chart = {
      rawPath: pathOf(rawSegs),
      rawArea: areaOf(rawSegs),
      smoothPath: pathOf(smoothSegs),
      smoothArea: areaOf(smoothSegs),
      dots: pts.length <= 90 ? inspect.map((p) => ({ x: p.x, y: p.y })) : [],
      baseY: H - B,
      yTicks: tickVals.map((v) => ({
        y: Number(Y(v).toFixed(1)),
        label: fmtReportVal({ ...def, prefix: '', suffix: '' }, v)
      })),
      xTicks: [
        { x: L, label: fmtDate(new Date(tmin).toISOString(), s), anchor: 'start' },
        ...(pts.length > 2
          ? [{ x: L + (W - L - R) / 2, label: fmtDate(new Date((tmin + tmax) / 2).toISOString(), s), anchor: 'middle' }]
          : []),
        { x: W - R, label: fmtDate(new Date(tmax).toISOString(), s), anchor: 'end' }
      ]
    };
  }
  const latest = pts[pts.length - 1];
  return {
    ...base,
    kind: 'line' as const,
    rangeLabel,
    headlineLabel: 'Latest reading',
    headline: latest ? fmtReportVal(def, latest.v) : 'No data',
    chart,
    bars: null,
    inspect,
    stats: stats ? { count: stats.count, min: stats.min, avg: stats.avg, max: stats.max } : null,
    summary:
      latest && stats
        ? `The latest reading is ${fmtReportVal(def, Math.abs(latest.v - stats.avgRaw))} ${latest.v >= stats.avgRaw ? 'above' : 'below'} the period average.`
        : 'Nothing recorded in this period.',
    cmpBars: null,
    spend
  };
};
