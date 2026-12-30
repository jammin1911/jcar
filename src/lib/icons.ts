// inline SVG icons as strings, dropped into markup with {@html}

// the set is drawn on a 64 grid with round strokes and ships as two
// literal markups for the themed icons, light in icons and dark in
// iconsDark, the dashboard and browse pages merge them by theme. The
// small chrome icons are drawn on a 24 grid instead
const n = (inner: string, attrs = '', box = '0 0 64 64') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" aria-hidden="true" focusable="false" ${attrs}>${inner}</svg>`;

export const icons = {
  fuel: n(`<path fill="#d77609" fill-opacity=".16" d="M11 55V13q0-6 6-6h17q6 0 6 6v42Z"/><path d="M7 56h37M40 27q7 0 7 7v8a5 5 0 0 0 10 0V22l-9-10"/><path fill="#d77609" stroke="none" d="M49 15v7q0 5 8 5v-5Z"/><rect fill="#fff" x="17" y="14" width="17" height="12" rx="2"/><path fill="#d77609" stroke="none" d="M25 31q-13 17 0 17t0-17"/>`, 'fill="none" stroke="#d77609" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  service: n(`<path fill="#2174db" fill-opacity=".16" d="M29 29A16 16 0 0 1 48 8L37 19l2 7 7 2 10-11a16 16 0 0 1-19 20L20 55a7.8 7.8 0 0 1-11-11Z"/><path d="m16.4 47.8 1.5-1.3M20.5 44.2l8.2-7.3" stroke-width="4"/>`, 'fill="none" stroke="#2174db" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  expense: n(`<path fill="#9C5733" d="M6 29V23Q6 17 13 17H49Q53 17 53 21V32Z"/>
<g transform="rotate(-20 31 20)" stroke="#08794B">
<rect x="13" y="10" width="37" height="23" rx="2" fill="#95E6AD"/>
<circle cx="32" cy="21.5" r="5.8" fill="#08794B" stroke="none"/>
<path d="M41 15h3v3" stroke-width="2.3"/>
</g>
<path fill="#D89459" d="M6 22Q6 26 13 26H51Q56 26 56 31V51Q56 56 50 56H13Q6 56 6 49Z"/>
<path stroke="#F9CE90" stroke-width="2" stroke-dasharray="3 4" d="M13 49H33"/>
<path fill="#F9CE90" d="M58 34H45a7 7 0 0 0 0 14H58Q59 48 59 46V36Q59 34 58 34Z"/>
<circle cx="45.5" cy="41" r="2.5" fill="#824322" stroke="none"/>`, 'fill="none" stroke="#824322" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  purchased: n(`<path fill="#078565" fill-opacity=".16" d="M12 17h45l-6 23H18Z"/><path d="M5 8h6l8 38h31M28 27l5 5 9-10"/><circle fill="#078565" stroke="none" cx="24" cy="54" r="4"/><circle fill="#078565" stroke="none" cx="46" cy="54" r="4"/>`, 'fill="none" stroke="#078565" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  sold: n(`<path fill="#d63549" fill-opacity=".16" d="M7 29V12q0-5 5-5h17l28 28-22 22Z"/><circle fill="#fff" cx="19" cy="19" r="4"/><path d="m27 35 6 6 10-11" stroke-width="4"/>`, 'fill="none" stroke="#d63549" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  browse: n(`<path fill="#2174db" fill-opacity=".16" d="M6 46V16q0-5 5-5h12l6 6h21q5 0 5 6v13M6 46q0 6 6 6h23"/><path d="M6 46 11 28q1-4 6-4h37q5 0 3 6l-2 6"/><circle fill="#fff" cx="41" cy="42" r="11"/><path stroke-width="5" d="m49 50 8 8"/>`, 'fill="none" stroke="#2174db" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  statistics: n(`<rect fill="#7551d4" fill-opacity=".16" x="8" y="34" width="11" height="20" rx="3"/><rect fill="#7551d4" fill-opacity=".16" x="26" y="22" width="11" height="32" rx="3"/><rect fill="#7551d4" stroke="none" x="43" y="8" width="13" height="47" rx="4"/>`, 'fill="none" stroke="#7551d4" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  reporting: n(`<rect fill="#078565" fill-opacity=".16" x="6" y="10" width="52" height="38" rx="6"/><path d="m14 37 11-12 10 7 14-14m-9 0h9v9M32 49v7m-11 0h22"/>`, 'fill="none" stroke="#078565" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  vehicleDetails: n(`<path fill="#2174db" fill-opacity=".16" d="m10 26 6-14q1-3 6-3h20q5 0 6 3l6 14 4 6v14q0 3-4 3H10q-4 0-4-3V32Z"/><path d="M10 26h44M5 22l6 2m42 0 6-2M14 35l7 2m22 0 7-2M26 43h12"/><path fill="#2174db" stroke="none" d="M8 48h12v5q0 4-4 4h-4q-4 0-4-4Zm36 0h12v5q0 4-4 4h-4q-4 0-4-4Z"/>`, 'fill="none" stroke="#2174db" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  predictions: n(`<path fill="#7551d4" fill-opacity=".16" d="M13 51A24 24 0 0 1 38 12M54 29q6 11-3 22" style="fill:none"/><path d="m13 51 38 0M14 36h4m3-13 3 3m8-8v4m0 16 10-11"/><circle fill="#7551d4" stroke="none" cx="32" cy="38" r="5"/><path fill="#7551d4" stroke="none" d="M50 3q1 12 12 13-11 1-12 13-2-12-13-13Q48 15 50 3"/>`, 'fill="none" stroke="#7551d4" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  note: n(`<rect fill="#7551d4" fill-opacity=".16" x="12" y="8" width="37" height="48" rx="6"/><path d="M8 18h8M8 31h8M8 45h8M24 19h15M24 27h9"/><path fill="#fff" d="m29 47 2-8 20-20q5-3 8 5L38 45Z"/><path d="m47 23 7 6"/>`, 'fill="none" stroke="#7551d4" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  settings: n(`<path fill="#486785" fill-opacity=".16" d="M26 6h12l2 7 5 3 7-2 6 10-5 5v6l5 5-6 10-7-2-5 3-2 7H26l-2-7-5-3-7 2-6-10 5-5v-6l-5-5 6-10 7 2 5-3Z"/><circle fill="#fff" cx="32" cy="32" r="10"/>`, 'fill="none" stroke="#486785" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  importExport: n(`<rect fill="#2174db" fill-opacity=".16" x="8" y="8" width="48" height="48" rx="12"/><path d="M17 24h30l-8-8m8 24H17l8 8" stroke-width="4"/>`, 'fill="none" stroke="#2174db" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  sharing: n(`<path d="m23.8 27 15.4-8M23.8 37l15.4 8" stroke-width="4"/><circle fill="#2174db" fill-opacity=".16" cx="14" cy="32" r="9"/><circle fill="#2174db" fill-opacity=".16" cx="49" cy="14" r="9"/><circle fill="#2174db" fill-opacity=".16" cx="49" cy="50" r="9"/>`, 'fill="none" stroke="#2174db" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  car: n(`<path fill="#7551d4" fill-opacity=".16" d="M5 42V32l10-3 10-13h16l11 13 7 2v12H5Z"/><path d="M16 29h35M34 17v12M7 35h5"/><circle fill="#fff" cx="17" cy="43" r="7"/><circle fill="#fff" cx="47" cy="43" r="7"/>`, 'fill="none" stroke="#7551d4" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  plusBadge: n(`<circle cx="12" cy="12" r="11.5" stroke="none" fill="#186ee3"/><path d="M12 6v12M6 12h12"/>`, 'fill="none" stroke="#fff" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round"', '0 0 24 24')
};

export const iconsDark = {
  fuel: n(`<path fill="#ffb447" fill-opacity=".16" d="M11 55V13q0-6 6-6h17q6 0 6 6v42Z"/><path d="M7 56h37M40 27q7 0 7 7v8a5 5 0 0 0 10 0V22l-9-10"/><path fill="#ffb447" stroke="none" d="M49 15v7q0 5 8 5v-5Z"/><rect fill="#17253a" x="17" y="14" width="17" height="12" rx="2"/><path fill="#ffb447" stroke="none" d="M25 31q-13 17 0 17t0-17"/>`, 'fill="none" stroke="#ffb447" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  service: n(`<path fill="#6ab5ff" fill-opacity=".16" d="M29 29A16 16 0 0 1 48 8L37 19l2 7 7 2 10-11a16 16 0 0 1-19 20L20 55a7.8 7.8 0 0 1-11-11Z"/><path d="m16.4 47.8 1.5-1.3M20.5 44.2l8.2-7.3" stroke-width="4"/>`, 'fill="none" stroke="#6ab5ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  expense: n(`<path fill="#462C24" d="M6 29V23Q6 17 13 17H49Q53 17 53 21V32Z"/>
<g transform="rotate(-20 31 20)" stroke="#55DE9A">
<rect x="13" y="10" width="37" height="23" rx="2" fill="#17573F"/>
<circle cx="32" cy="21.5" r="5.8" fill="#55DE9A" stroke="none"/>
<path d="M41 15h3v3" stroke-width="2.3"/>
</g>
<path fill="#8B5031" d="M6 22Q6 26 13 26H51Q56 26 56 31V51Q56 56 50 56H13Q6 56 6 49Z"/>
<path stroke="#54311F" stroke-width="2" stroke-dasharray="3 4" d="M13 49H33"/>
<path fill="#54311F" d="M58 34H45a7 7 0 0 0 0 14H58Q59 48 59 46V36Q59 34 58 34Z"/>
<circle cx="45.5" cy="41" r="2.5" fill="#F1B77C" stroke="none"/>`, 'fill="none" stroke="#F1B77C" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  purchased: n(`<path fill="#48d9b1" fill-opacity=".16" d="M12 17h45l-6 23H18Z"/><path d="M5 8h6l8 38h31M28 27l5 5 9-10"/><circle fill="#48d9b1" stroke="none" cx="24" cy="54" r="4"/><circle fill="#48d9b1" stroke="none" cx="46" cy="54" r="4"/>`, 'fill="none" stroke="#48d9b1" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  sold: n(`<path fill="#ff7683" fill-opacity=".16" d="M7 29V12q0-5 5-5h17l28 28-22 22Z"/><circle fill="#17253a" cx="19" cy="19" r="4"/><path d="m27 35 6 6 10-11" stroke-width="4"/>`, 'fill="none" stroke="#ff7683" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  browse: n(`<path fill="#6ab5ff" fill-opacity=".16" d="M6 46V16q0-5 5-5h12l6 6h21q5 0 5 6v13M6 46q0 6 6 6h23"/><path d="M6 46 11 28q1-4 6-4h37q5 0 3 6l-2 6"/><circle fill="#17253a" cx="41" cy="42" r="11"/><path stroke-width="5" d="m49 50 8 8"/>`, 'fill="none" stroke="#6ab5ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  statistics: n(`<rect fill="#b49aff" fill-opacity=".16" x="8" y="34" width="11" height="20" rx="3"/><rect fill="#b49aff" fill-opacity=".16" x="26" y="22" width="11" height="32" rx="3"/><rect fill="#b49aff" stroke="none" x="43" y="8" width="13" height="47" rx="4"/>`, 'fill="none" stroke="#b49aff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  reporting: n(`<rect fill="#48d9b1" fill-opacity=".16" x="6" y="10" width="52" height="38" rx="6"/><path d="m14 37 11-12 10 7 14-14m-9 0h9v9M32 49v7m-11 0h22"/>`, 'fill="none" stroke="#48d9b1" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  vehicleDetails: n(`<path fill="#6ab5ff" fill-opacity=".16" d="m10 26 6-14q1-3 6-3h20q5 0 6 3l6 14 4 6v14q0 3-4 3H10q-4 0-4-3V32Z"/><path d="M10 26h44M5 22l6 2m42 0 6-2M14 35l7 2m22 0 7-2M26 43h12"/><path fill="#6ab5ff" stroke="none" d="M8 48h12v5q0 4-4 4h-4q-4 0-4-4Zm36 0h12v5q0 4-4 4h-4q-4 0-4-4Z"/>`, 'fill="none" stroke="#6ab5ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  predictions: n(`<path fill="#b49aff" fill-opacity=".16" d="M13 51A24 24 0 0 1 38 12M54 29q6 11-3 22" style="fill:none"/><path d="m13 51 38 0M14 36h4m3-13 3 3m8-8v4m0 16 10-11"/><circle fill="#b49aff" stroke="none" cx="32" cy="38" r="5"/><path fill="#b49aff" stroke="none" d="M50 3q1 12 12 13-11 1-12 13-2-12-13-13Q48 15 50 3"/>`, 'fill="none" stroke="#b49aff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  note: n(`<rect fill="#b49aff" fill-opacity=".16" x="12" y="8" width="37" height="48" rx="6"/><path d="M8 18h8M8 31h8M8 45h8M24 19h15M24 27h9"/><path fill="#17253a" d="m29 47 2-8 20-20q5-3 8 5L38 45Z"/><path d="m47 23 7 6"/>`, 'fill="none" stroke="#b49aff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  settings: n(`<path fill="#a4bedc" fill-opacity=".16" d="M26 6h12l2 7 5 3 7-2 6 10-5 5v6l5 5-6 10-7-2-5 3-2 7H26l-2-7-5-3-7 2-6-10 5-5v-6l-5-5 6-10 7 2 5-3Z"/><circle fill="#17253a" cx="32" cy="32" r="10"/>`, 'fill="none" stroke="#a4bedc" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  importExport: n(`<rect fill="#6ab5ff" fill-opacity=".16" x="8" y="8" width="48" height="48" rx="12"/><path d="M17 24h30l-8-8m8 24H17l8 8" stroke-width="4"/>`, 'fill="none" stroke="#6ab5ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  sharing: n(`<path d="m23.8 27 15.4-8M23.8 37l15.4 8" stroke-width="4"/><circle fill="#6ab5ff" fill-opacity=".16" cx="14" cy="32" r="9"/><circle fill="#6ab5ff" fill-opacity=".16" cx="49" cy="14" r="9"/><circle fill="#6ab5ff" fill-opacity=".16" cx="49" cy="50" r="9"/>`, 'fill="none" stroke="#6ab5ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  car: n(`<path fill="#b49aff" fill-opacity=".16" d="M5 42V32l10-3 10-13h16l11 13 7 2v12H5Z"/><path d="M16 29h35M34 17v12M7 35h5"/><circle fill="#17253a" cx="17" cy="43" r="7"/><circle fill="#17253a" cx="47" cy="43" r="7"/>`, 'fill="none" stroke="#b49aff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'),
  plusBadge: n(`<circle cx="12" cy="12" r="11.5" stroke="none" fill="#65b1ff"/><path d="M12 6v12M6 12h12"/>`, 'fill="none" stroke="#081527" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round"', '0 0 24 24')
};

export const pumpIcon = icons.fuel;

// header and form chrome, one markup each, the monochrome ones paint
// with currentColor so the surrounding CSS picks the theme colour
export const floppyIcon = n(`<path d="M4 2h12l6 6v12q0 2-2 2H4q-2 0-2-2V4q0-2 2-2Z" fill="#d63549" stroke="none"/><path d="M7 2h8v7H7zm-1 11h12v7H6z" fill="#fff" stroke="none"/><path d="M12 4v3m-3 9h6" stroke="#d63549"/>`, 'fill="none" stroke="#155fbe" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', '0 0 24 24');
export const dotsIcon = n(`<g fill="currentColor" stroke="none"><circle cx="4" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="20" cy="12" r="2.2"/></g>`, 'fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', '0 0 24 24');
export const plusCircleIcon = n(`<circle cx="12" cy="12" r="9"/><path d="M8 12h8m-4-4v8"/>`, 'fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', '0 0 24 24');
export const filterIcon = n(`<path d="M3 4h18l-7 8v7l-4 2v-9Z"/>`, 'fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', '0 0 24 24');
export const backfillIcon = n(`<path d="M3 6v5h5M3 11a9 9 0 1 1 2 7m7-11v6l3 2"/>`, 'fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', '0 0 24 24');
export const pinIcon = n(`<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>`, 'fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', '0 0 24 24');

// the reminders alarm, literal artwork per theme, the ringing class
// runs the shake a few times and then it sits still, reduced motion
// turns it off in the icon style block
export function remindersIcon(ringing: boolean, dark = false): string {
  const cls = ringing ? 'jc-alarm ringing' : 'jc-alarm';
  return dark
    ? n(`<style>@keyframes jc-ring{0%,20%,100%{transform:rotate(0)}4%,12%{transform:rotate(9deg)}8%,16%{transform:rotate(-9deg)}}.jc-alarm{transform-origin:center}@media(prefers-reduced-motion:no-preference){.jc-alarm.ringing{animation:jc-ring 2.8s ease-in-out 3}}</style><circle fill="#ff7683" fill-opacity=".16" cx="32" cy="35" r="21"/><path d="M32 23v13l8 5M18 51l-4 6m32-6 4 6"/><path fill="#ff7683" stroke="none" d="M7 25Q-2 16 10 8q8-6 14 1ZM57 25q9-9-3-17-8-6-14 1Z"/>`, 'fill="none" stroke="#ff7683" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" class="' + cls + '"')
    : n(`<style>@keyframes jc-ring{0%,20%,100%{transform:rotate(0)}4%,12%{transform:rotate(9deg)}8%,16%{transform:rotate(-9deg)}}.jc-alarm{transform-origin:center}@media(prefers-reduced-motion:no-preference){.jc-alarm.ringing{animation:jc-ring 2.8s ease-in-out 3}}</style><circle fill="#d63549" fill-opacity=".16" cx="32" cy="35" r="21"/><path d="M32 23v13l8 5M18 51l-4 6m32-6 4 6"/><path fill="#d63549" stroke="none" d="M7 25Q-2 16 10 8q8-6 14 1ZM57 25q9-9-3-17-8-6-14 1Z"/>`, 'fill="none" stroke="#d63549" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" class="' + cls + '"');
}
