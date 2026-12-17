import { getVehicleRecords, fuelCalcs, fuelSegments } from './stats';
import { vehicleVersion, vehicleVersions } from './computeCache';
import type { DisplaySettings } from '$lib/format';

// Report series shared by the Reporting grid cards and the full
// screen report page. Values come pre-converted into the users
// display units, and points carry their timestamp so the full view
// can filter by period and scale the x axis by time.
//
// Built reports are the heaviest compute in the app (thirteen series
// over the full history). They are cached under the vehicles data
// version plus everything else that shapes them (the viewers units,
// the retention cutoff), so a hit is always the report a fresh build
// would produce, and any write makes the entry unreachable.
const chartCache = new Map<string, ChartDef[]>();
const spendingCache = new Map<string, ChartPoint[]>();

/** Copy a cached report set for a caller, so sorting or annotating
 *  the copy never touches what the cache holds. */
function cloneCharts(defs: ChartDef[]): ChartDef[] {
  return defs.map((d) => ({ ...d, points: d.points.map((pt) => ({ ...pt })) }));
}

function cachePut<T>(map: Map<string, T>, key: string, value: T, cap: number): void {
  map.delete(key);
  map.set(key, value);
  while (map.size > cap) {
    const oldest = map.keys().next().value;
    if (oldest === undefined) break;
    map.delete(oldest);
  }
}

export interface ChartPoint {
  t: number; // epoch ms
  v: number;
  /** records behind a monthly bar, 0 marks an unrecorded month */
  n?: number;
}

export interface ChartDef {
  key: string;
  /** card title on the Reporting grid */
  cap: string;
  /** fuller title used on the full-screen page */
  title: string;
  group: 'fuel' | 'se' | 'overall';
  kind: 'line' | 'compare' | 'bars';
  /** css variable carrying this reports colour */
  color: string;
  /** value formatting for headlines, axes and inspection */
  decimals: number;
  prefix: string;
  suffix: string;
  /** the grid headline is the newest reading or the all-time total */
  headline: 'latest' | 'total';
  /** what one reading is called, for the stat tiles */
  readingLabel: string;
  points: ChartPoint[];
}

const pt = (iso: string, v: number | null): ChartPoint | null =>
  v == null || isNaN(v) ? null : { t: new Date(iso).getTime(), v };

function series(items: (ChartPoint | null)[]): ChartPoint[] {
  return items.filter((p): p is ChartPoint => p != null).sort((a, b) => a.t - b.t);
}

/** Format a report value the way its card and axes show it. */
export function fmtReportVal(d: Pick<ChartDef, 'decimals' | 'prefix' | 'suffix'>, v: number): string {
  const num = v.toLocaleString('en-CA', {
    minimumFractionDigits: d.decimals,
    maximumFractionDigits: d.decimals
  });
  return `${d.prefix}${num}${d.suffix}`;
}

/**
 * Monthly bars over the full span, first recorded month to last.
 * Months with no records stay in the series with n 0 so the bars
 * keep their calendar spacing and the gap shows as empty space. A
 * month whose records total zero still counts as recorded.
 */
function monthly(
  rows: { datetime: string; value: number }[],
  mode: 'sum' | 'count'
): ChartPoint[] {
  if (!rows.length) return [];
  const byMonth = new Map<string, { v: number; n: number }>();
  let first = Infinity;
  let last = -Infinity;
  for (const r of rows) {
    const d = new Date(r.datetime);
    if (isNaN(d.getTime())) continue;
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    const cur = byMonth.get(key) ?? { v: 0, n: 0 };
    cur.v += mode === 'count' ? 1 : r.value;
    cur.n += 1;
    byMonth.set(key, cur);
    const t = new Date(d.getFullYear(), d.getMonth(), 1).getTime();
    if (t < first) first = t;
    if (t > last) last = t;
  }
  if (!isFinite(first)) return [];
  const out: ChartPoint[] = [];
  const cur = new Date(first);
  while (cur.getTime() <= last) {
    const hit = byMonth.get(`${cur.getFullYear()}-${cur.getMonth()}`);
    out.push({
      t: cur.getTime(),
      v: hit ? hit.v : 0,
      n: hit ? hit.n : 0
    });
    cur.setMonth(cur.getMonth() + 1);
  }
  return out;
}

export async function getCharts(vehicleId: number, s: DisplaySettings, cutoff?: string | null, ignoreOdometer = false): Promise<ChartDef[]> {
  const version = await vehicleVersion(vehicleId);
  if (version === null) return buildCharts(vehicleId, s, cutoff, ignoreOdometer);
  const key = [vehicleId, version, cutoff ?? '', ignoreOdometer ? 1 : 0, s.distanceUnit, s.volumeUnit, s.efficiencyUnit].join('|');
  const hit = chartCache.get(key);
  if (hit) return cloneCharts(hit);
  const built = await buildCharts(vehicleId, s, cutoff, ignoreOdometer);
  cachePut(chartCache, key, built, 32);
  return built;
}

async function buildCharts(vehicleId: number, s: DisplaySettings, cutoff?: string | null, ignoreOdometer = false): Promise<ChartDef[]> {
  const all = await getVehicleRecords(vehicleId, cutoff, ignoreOdometer);
  const fuels = fuelCalcs(all);
  const gal = (l: number | null) => (l == null ? null : s.volumeUnit === 'Gallons' ? l / 3.78541 : l);
  const mi = (km: number | null) => (km == null ? null : s.distanceUnit === 'Miles' ? km / 1.60934 : km);
  const vu = s.volumeUnit === 'Gallons' ? 'gal' : 'L';
  const du = s.distanceUnit === 'Miles' ? 'mi' : 'km';
  const eff = (l100: number | null) =>
    l100 == null ? null : s.efficiencyUnit === 'MPG (US)' ? 235.214583 / l100 : l100;
  const effUnit = s.efficiencyUnit === 'MPG (US)' ? ' MPG' : ' L/100 km';

  const services = all.filter((r) => r.type === 'service');
  const expenses = all.filter((r) => r.type === 'expense');
  const spendingPoints = await getSpendingSeries([vehicleId], ['fuel', 'service', 'expense'], cutoff);

  const costRows = (rows: typeof all) =>
    rows.filter((r) => r.totalCost != null).map((r) => ({ datetime: r.datetime, value: r.totalCost as number }));

  return [
    {
      key: 'price',
      cap: 'Fuel price',
      title: 'Fuel Price',
      group: 'fuel',
      kind: 'line',
      color: '--orange',
      decimals: 3,
      prefix: '$',
      suffix: `/${vu}`,
      headline: 'latest',
      readingLabel: 'Readings',
      points: series(
        fuels.map((f) =>
          pt(f.datetime, f.pricePerUnit == null ? null : s.volumeUnit === 'Gallons' ? f.pricePerUnit * 3.78541 : f.pricePerUnit)
        )
      )
    },
    {
      key: 'efficiency',
      cap: 'Efficiency',
      title: 'Efficiency',
      group: 'fuel',
      kind: 'line',
      color: '--mint',
      decimals: 1,
      prefix: '',
      suffix: effUnit,
      headline: 'latest',
      readingLabel: 'Readings',
      points: series(fuels.map((f) => pt(f.datetime, eff(f.per100))))
    },
    {
      key: 'fuel-cost',
      cap: 'Fuel costs',
      title: 'Fuel Costs',
      group: 'fuel',
      kind: 'bars',
      color: '--orange',
      decimals: 2,
      prefix: '$',
      suffix: '',
      headline: 'total',
      readingLabel: 'Months',
      points: monthly(costRows(fuels), 'sum')
    },
    {
      key: 'volume',
      cap: 'Volume per fill',
      title: 'Volume per Fill',
      group: 'fuel',
      kind: 'line',
      color: '--blue',
      decimals: 2,
      prefix: '',
      suffix: ` ${vu}`,
      headline: 'latest',
      readingLabel: 'Readings',
      points: series(fuels.map((f) => pt(f.datetime, gal(f.volume))))
    },
    {
      key: 'distance',
      cap: 'Distance between fills',
      title: 'Distance Between Fills',
      group: 'fuel',
      kind: 'line',
      color: '--purple',
      decimals: 0,
      prefix: '',
      suffix: ` ${du}`,
      headline: 'latest',
      readingLabel: 'Readings',
      points: series(fuels.map((f) => pt(f.datetime, mi(f.distSincePrev))))
    },
    {
      key: 'time',
      cap: 'Time between fills',
      title: 'Time Between Fills',
      group: 'fuel',
      kind: 'line',
      color: '--mint',
      decimals: 0,
      prefix: '',
      suffix: ' days',
      headline: 'latest',
      readingLabel: 'Readings',
      points: series(fuels.map((f) => pt(f.datetime, f.daysSincePrev)))
    },
    {
      key: 'avg-cmp',
      cap: 'Average efficiency',
      title: 'Average Efficiency',
      group: 'fuel',
      kind: 'compare',
      color: '--blue',
      decimals: 1,
      prefix: '',
      suffix: effUnit,
      headline: 'latest',
      readingLabel: 'Vehicles',
      points: []
    },
    {
      key: 'fuel-per-100',
      cap: `Fuel cost per 100 ${du}`,
      title: `Fuel Cost per 100 ${du}`,
      group: 'fuel',
      kind: 'line',
      color: '--blue',
      decimals: 2,
      prefix: '$',
      suffix: '',
      headline: 'latest',
      readingLabel: 'Readings',
      points: series(
        fuelSegments(all).map((seg) =>
          pt(seg.endDatetime, seg.dist > 0 ? (seg.cost / (mi(seg.dist) as number)) * 100 : null)
        )
      )
    },
    {
      key: 'fill-count',
      cap: 'Fill-ups per month',
      title: 'Fill-Ups per Month',
      group: 'fuel',
      kind: 'bars',
      color: '--orange',
      decimals: 0,
      prefix: '',
      suffix: '',
      headline: 'total',
      readingLabel: 'Months',
      points: monthly(fuels.map((f) => ({ datetime: f.datetime, value: 1 })), 'count')
    },
    {
      key: 'service-cost',
      cap: 'Service costs',
      title: 'Service Costs',
      group: 'se',
      kind: 'bars',
      color: '--blue',
      decimals: 2,
      prefix: '$',
      suffix: '',
      headline: 'total',
      readingLabel: 'Months',
      points: monthly(costRows(services), 'sum')
    },
    {
      key: 'expense-cost',
      cap: 'Expense costs',
      title: 'Expense Costs',
      group: 'se',
      kind: 'bars',
      color: '--mint',
      decimals: 2,
      prefix: '$',
      suffix: '',
      headline: 'total',
      readingLabel: 'Months',
      points: monthly(costRows(expenses), 'sum')
    },
    {
      key: 'odometer',
      cap: 'Odometer',
      title: 'Odometer',
      group: 'overall',
      kind: 'line',
      color: '--purple',
      decimals: 0,
      prefix: '',
      suffix: ` ${du}`,
      headline: 'latest',
      readingLabel: 'Readings',
      points: series(all.filter((r) => r.odometer != null).map((r) => pt(r.datetime, mi(r.odometer))))
    },
    {
      key: 'spending',
      cap: 'Spending',
      title: 'Spending',
      group: 'overall',
      kind: 'bars',
      color: '--mint',
      decimals: 2,
      prefix: '$',
      suffix: '',
      headline: 'total',
      readingLabel: 'Months',
      points: spendingPoints
    }
  ];
}

/**
 * Spending series: records with a cost, bucketed by calendar month
 * over the full span. Shared by the Reporting grid (single vehicle,
 * all types) and the Spending report view, whose All Vehicles and
 * type toggles recompute it for other scopes.
 */
export async function getSpendingSeries(
  vehicleIds: number[],
  types: string[],
  cutoff?: string | null
): Promise<ChartPoint[]> {
  const versions = await vehicleVersions(vehicleIds);
  const key = [
    vehicleIds.join(','),
    vehicleIds.map((id) => versions.get(id) ?? 'x').join(','),
    types.join(','),
    cutoff ?? ''
  ].join('|');
  const hit = spendingCache.get(key);
  if (hit) return hit.map((p) => ({ ...p }));
  const built = await buildSpendingSeries(vehicleIds, types, cutoff);
  cachePut(spendingCache, key, built, 32);
  return built;
}

async function buildSpendingSeries(
  vehicleIds: number[],
  types: string[],
  cutoff?: string | null
): Promise<ChartPoint[]> {
  const rows: { datetime: string; value: number }[] = [];
  for (const vid of vehicleIds) {
    const recs = await getVehicleRecords(vid, cutoff);
    for (const r of recs) {
      if (r.totalCost == null || !types.includes(r.type)) continue;
      rows.push({ datetime: r.datetime, value: r.totalCost });
    }
  }
  return monthly(rows, 'sum');
}

/**
 * Average efficiency per vehicle, distance weighted over valid
 * full-tank segments, in the viewers display units. Vehicles with
 * no valid segment are left out. The Reporting comparison draws one
 * bar per vehicle from this.
 */
export async function getVehicleAverages(
  vehicles: { id: number; name: string }[],
  s: DisplaySettings,
  cutoff?: string | null
): Promise<{ id: number; name: string; v: number }[]> {
  const out: { id: number; name: string; v: number }[] = [];
  for (const veh of vehicles) {
    const all = await getVehicleRecords(veh.id, cutoff);
    const segs = fuelSegments(all);
    const vol = segs.reduce((a, x) => a + x.vol, 0);
    const dist = segs.reduce((a, x) => a + x.dist, 0);
    if (dist <= 0 || vol <= 0) continue;
    const l100 = (vol / dist) * 100;
    out.push({
      id: veh.id,
      name: veh.name,
      v: s.efficiencyUnit === 'MPG (US)' ? 235.214583 / l100 : l100
    });
  }
  return out;
}
