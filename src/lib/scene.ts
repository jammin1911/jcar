// dashboard banner artwork, one scene per theme, the sky colours
// ride the CSS variables so the gradient and the drawing agree
export const sceneLight = `<svg class="scene" viewBox="0 0 412 106" aria-hidden="true">

<circle cx="349" cy="32" r="22" fill="var(--sun)"/>
<path d="M173 78 238 43 249 47 285 20 316 43 328 38 350 52 398 19 412 27V81Z" fill="var(--ridge)" opacity=".65"/>
<path d="m188 84 65-28 17 6 36-14 54 8 52-22v49Z" fill="var(--ridge)"/>
<path d="M203 86H412M174 90h69m130 1h26" stroke="var(--road)" stroke-width="2" stroke-linecap="round"/>
<defs>
<linearGradient id="silver" x2=".12" y2="1"><stop stop-color="#c7d1de"/><stop offset=".37" stop-color="#8999ac"/><stop offset=".4" stop-color="#9eabbc"/><stop offset="1" stop-color="#5a687b"/></linearGradient>
<linearGradient id="glass" x2=".65" y2="1"><stop stop-color="#5c7994"/><stop offset="1" stop-color="#14253b"/></linearGradient>
<linearGradient id="graphite" x1=".25" y1="0" x2=".6" y2="1"><stop stop-color="#98a4ad"/><stop offset=".33" stop-color="#697888"/><stop offset=".72" stop-color="#536172"/><stop offset="1" stop-color="#98a8b6"/></linearGradient>
<g id="rim">
<circle r="56" fill="#0a1321"/><circle r="53" fill="#152337"/><circle r="47" fill="#080f19"/>
<circle r="37" fill="#263347" stroke="#111b29" stroke-width="6"/>
<path d="M-36-14A39 39 0 0 1-22-32L-16-22-22-9-23 7-33 9Z" fill="#303741"/>
<path d="M-29-5l4-13" stroke="#464e58" stroke-width="2"/>
<path fill="url(#graphite)" stroke="#a2aeba" stroke-width=".65" fill-rule="evenodd" d="M0-45A45 45 0 1 1 0 45A45 45 0 1 1 0-45ZM-10.00 -40.00 Q0.00 -42.60 10.00 -40.00 L10.00 -21.00 Q10.00 -18.00 7.00 -17.70 Q0.00 -15.00 -7.00 -17.70 Q-10.00 -18.00 -10.00 -21.00 ZM14.78 -38.21 Q25.10 -34.55 31.77 -25.87 L16.07 -19.23 Q12.93 -17.80 13.32 -21.22 ZM34.95 -21.87 Q40.52 -13.16 41.13 -2.85 L23.06 3.02 Q20.21 3.95 19.00 1.19 Q14.27 -4.64 14.67 -12.13 Q14.03 -15.07 16.88 -16.00 ZM40.91 2.25 Q40.61 13.20 34.42 22.22 L23.25 9.34 Q20.92 6.80 24.30 6.11 ZM31.60 26.48 Q25.04 34.46 15.42 38.24 L4.25 22.87 Q2.49 20.44 4.74 18.43 Q8.82 12.14 16.07 10.21 Q18.67 8.68 20.43 11.11 ZM10.50 39.60 Q0.00 42.70 -10.50 39.60 L-1.70 25.00 Q0.00 22.00 1.70 25.00 ZM-15.42 38.24 Q-25.04 34.46 -31.60 26.48 L-20.43 11.11 Q-18.67 8.68 -16.07 10.21 Q-8.82 12.14 -4.74 18.43 Q-2.49 20.44 -4.25 22.87 ZM-34.42 22.22 Q-40.61 13.20 -40.91 2.25 L-24.30 6.11 Q-20.92 6.80 -23.25 9.34 ZM-41.13 -2.85 Q-40.52 -13.16 -34.95 -21.87 L-16.88 -16.00 Q-14.03 -15.07 -14.67 -12.13 Q-14.27 -4.64 -19.00 1.19 Q-20.21 3.95 -23.06 3.02 ZM-31.77 -25.87 Q-25.10 -34.55 -14.78 -38.21 L-13.32 -21.22 Q-12.93 -17.80 -16.07 -19.23 Z"/>
<circle r="15.8" fill="#495867" stroke="#222f3f" stroke-width="1.3"/><g transform="rotate(0)"><path transform="rotate(36)" d="M-3.6-18Q0-17 3.6-18L0-21.8Z" fill="#364453"/><g transform="rotate(-18)"><circle cy="-11" r="3.95" fill="#101a29"/><circle cy="-11.35" r="1.95" fill="#dce8ee"/></g></g><g transform="rotate(72)"><path transform="rotate(36)" d="M-3.6-18Q0-17 3.6-18L0-21.8Z" fill="#364453"/><g transform="rotate(-18)"><circle cy="-11" r="3.95" fill="#101a29"/><circle cy="-11.35" r="1.95" fill="#dce8ee"/></g></g><g transform="rotate(144)"><path transform="rotate(36)" d="M-3.6-18Q0-17 3.6-18L0-21.8Z" fill="#364453"/><g transform="rotate(-18)"><circle cy="-11" r="3.95" fill="#101a29"/><circle cy="-11.35" r="1.95" fill="#dce8ee"/></g></g><g transform="rotate(216)"><path transform="rotate(36)" d="M-3.6-18Q0-17 3.6-18L0-21.8Z" fill="#364453"/><g transform="rotate(-18)"><circle cy="-11" r="3.95" fill="#101a29"/><circle cy="-11.35" r="1.95" fill="#dce8ee"/></g></g><g transform="rotate(288)"><path transform="rotate(36)" d="M-3.6-18Q0-17 3.6-18L0-21.8Z" fill="#364453"/><g transform="rotate(-18)"><circle cy="-11" r="3.95" fill="#101a29"/><circle cy="-11.35" r="1.95" fill="#dce8ee"/></g></g><circle r="6.5" fill="#5d6c78" stroke="#162232" stroke-width=".8"/><rect x="-4.6" y="-3.9" width="9.2" height="7.8" rx="2" stroke="#253140" stroke-width=".9" fill="none"/><path d="M-3-3  -2 3M3-3 2 3M-2 0H2" fill="none" stroke="#162331" stroke-width="1.4"/>
</g></defs>
<ellipse cx="308" cy="85" rx="72" ry="7" transform="rotate(-4 308 85)" fill="#17283c" opacity=".26"/>
<g transform="translate(225 10) scale(.282)" stroke-linejoin="round" stroke-linecap="round">
<path fill="#0b1422" d="M57 222 471 152 469 227 241 289 94 250Z"/>
<g stroke="#162436" stroke-width="6">
<path fill="url(#silver)" d="M46 184 54 141Q74 121 144 109L189 50Q206 33 310 31 411 26 483 41L495 96 505 154 498 185 486 197 428 206 272 235 83 232Z"/>
<path fill="url(#glass)" d="M150 109 193 50 309 45 279 115ZM303 111 322 61Q326 49 349 49L382 48 388 96 381 105ZM397 47 429 48 435 100 410 101 402 92ZM443 46 484 48 492 94 450 98Z"/>
<path fill="#2e3b4d" d="M45 188 52 143 174 151 302 137 309 218 427 197 455 119 500 114 504 157 496 191 487 195Q480 142 457 172L437 206 305 232Q296 175 240 197L208 260 71 230Z"/>
<path fill="#192535" d="M43 185 105 198 167 199 183 214 191 258 91 249 41 232 36 193Z"/>
<path fill="#344358" d="M40 187 97 201 155 202Q174 202 175 225L178 258 107 251 103 222 53 212 53 236 41 230 37 198Z"/>
<path fill="#0a1424" d="M59 148 114 154 108 177 59 170ZM307 99Q345 82 345 106L312 111Z"/>
<path fill="#edfafb" d="M123 158 177 160 170 190 122 189Z"/>
</g>
<path fill="#506075" d="M174 205Q198 148 247 151 288 153 303 199L301 224Q281 158 228 180L190 226ZM440 159Q459 112 494 137L499 168Q481 133 452 162L425 201Z"/>
<path fill="#0b1422" d="M186 260Q181 197 231 182 287 166 303 229ZM433 205Q458 120 490 164L496 188Z"/>
<path fill="#bdc9d7" d="M57 140Q115 107 154 113L277 119 174 147Z"/>
<path fill="#92adc7" d="m168 104 32-50 61-4-38 11ZM315 91l15-32 37-6Z"/>
<path fill="none" stroke="#48576b" stroke-width="3" d="M387 38 400 130 397 199M304 119 313 215M439 38 448 108 430 188"/>
<path fill="#101c2a" d="M385 125Q406 113 413 123V134L387 138ZM129 230a14 12 0 1 0 28 0 14 12 0 1 0-28 0"/>
<path stroke="#dce8f6" stroke-width="4" fill="none" d="M55 141 174 149 299 134M309 117 493 96M197 48 305 42Q328 28 424 36M80 156v12m10-11v12m-9-7h8M58 176l43 6"/>
<path fill="#ffa831" d="M160 162h14l-7 24h-12ZM205 155l17-3-16 16Z"/>
<path fill="#f44946" d="M495 115h6l3 28-8-4Z"/>
<path fill="#d7e1e8" d="M54 211 78 217 77 241 54 235Z"/>
<path fill="#233245" d="M309 96L338 94 345 102 309 105Z"/><path stroke="#e4eef6" stroke-width="3" d="M312 97L338 95M393 128l14-2M314 210l106-18"/><path stroke="#536679" stroke-width="3" d="M58 221l16 4M58 226l16 4"/><path stroke="#ffffff" stroke-width="4" d="M130 164h23l-10 11"/>
<ellipse cx="239" cy="244" rx="46" ry="54" fill="#0b1422"/>
<use href="#rim" transform="translate(253 243) skewY(-9) scale(.765 .96)"/>
<use href="#rim" transform="translate(472 195) skewY(-10) scale(.53 .73)"/>
</g>
</svg>`;
export const sceneDark = `<svg class="scene" viewBox="0 0 412 106" aria-hidden="true">

<circle cx="349" cy="32" r="22" fill="var(--sun)"/><circle cx="341" cy="25" r="20" fill="#16355a"/><path stroke="#cdeaff" d="M260 17h6m-3-3v6m115 0h6m-3-3v6m-65-12h3"/>
<path d="M173 78 238 43 249 47 285 20 316 43 328 38 350 52 398 19 412 27V81Z" fill="var(--ridge)" opacity=".65"/>
<path d="m188 84 65-28 17 6 36-14 54 8 52-22v49Z" fill="var(--ridge)"/>
<path d="M203 86H412M174 90h69m130 1h26" stroke="var(--road)" stroke-width="2" stroke-linecap="round"/>
<defs>
<linearGradient id="azure" x2="0" y2="1"><stop stop-color="#66c3ff"/><stop offset=".39" stop-color="#1984eb"/><stop offset=".44" stop-color="#0859bc"/><stop offset=".9" stop-color="#06337e"/><stop offset="1" stop-color="#1169ca"/></linearGradient>
<linearGradient id="glass" x2=".5" y2="1"><stop stop-color="#5279a7"/><stop offset="1" stop-color="#10213d"/></linearGradient>
<g id="rim">
<circle r="80" fill="#091220"/><circle r="63" fill="#495267" stroke="#eef3fc" stroke-width="5"/><circle r="54" fill="#101e32"/>
<path fill="#ef3943" d="M-51-23Q-63 0-51 23L-35 16V-17Z"/>
<g fill="#e2e7ed"><path transform="rotate(13)" d="M-17-9-10-57H10L17-9Z"/><path transform="rotate(85)" d="M-17-9-10-57H10L17-9Z"/><path transform="rotate(157)" d="M-17-9-10-57H10L17-9Z"/><path transform="rotate(229)" d="M-17-9-10-57H10L17-9Z"/><path transform="rotate(301)" d="M-17-9-10-57H10L17-9Z"/></g>
<circle r="21" fill="#a1aebd"/><circle r="12" fill="#1455a6" stroke="#122643" stroke-width="4"/><circle r="4" fill="#ffce53"/>
</g></defs>
<ellipse cx="306" cy="91" rx="96" ry="4.5" fill="#030b1c" opacity=".65"/>
<g transform="translate(202 24) scale(.209)" stroke-linejoin="round" stroke-linecap="round">
<path fill="#060f22" d="M70 234L886 203 861 295 793 312 458 318 180 322 72 301Z"/>
<g stroke="#071b3a" stroke-width="8">
<path fill="url(#azure)" d="M42 278 34 253 33 216 49 207 54 183Q91 153 324 132L402 87Q452 58 568 55Q675 51 737 86L824 144 884 156Q903 160 905 191L916 207 914 247 905 257 917 281 872 295Q875 190 823 191Q772 190 777 296L476 308Q490 178 403 175Q314 173 323 308L137 312Q66 311 37 300Z"/>
<path fill="#1862b7" d="M796 129 870 126 874 134 821 135Z"/>
<path fill="#368de4" d="M846 149 871 125 890 125 886 154Z"/>
<path fill="url(#glass)" d="M333 132 412 87Q460 64 564 62L501 129ZM539 133 587 74Q602 59 683 74L698 138ZM701 78Q745 88 793 143L715 138Z"/>
<path fill="#2277cc" d="M529 135 559 112Q603 96 601 125L557 142Z"/>
<path fill="#102344" d="M51 207 56 185 225 172 260 177 249 202Z"/>
<path fill="#fff8d8" stroke-width="4" d="M123 204 139 186 224 172 258 177 247 198ZM52 205 57 186 67 187 63 205Z"/>
<path fill="#09182d" d="M88 255 123 255 132 282 99 284ZM146 251 270 247 247 274 163 277Z"/>
</g>
<path fill="#8cdafa" opacity=".7" d="m362 126 63-37 67-18-61 36Zm180-4 52-48 46-6-38 17ZM62 180Q140 151 326 136L213 155Z"/>
<path fill="#158df5" d="M38 218 320 205 310 231 43 244ZM475 281 770 274 774 289 477 301ZM39 296 141 280 317 276 314 291 163 304Z"/>
<path fill="none" stroke="#78cbff" stroke-width="5" d="M65 175Q146 145 326 134L499 131M528 128 588 67Q656 49 738 88L819 145M352 190Q412 143 468 201M49 217 290 206M144 283 277 279M487 284 761 276M521 157 891 165"/>
<path fill="none" stroke="#0a2957" stroke-width="5" d="M526 139Q515 181 521 277L695 272Q734 265 730 150M249 203 334 201M174 183 169 201M215 176 210 200"/>
<path fill="#092044" d="M686 163h29q6 14-16 12t-13-12M51 220h36v43H51Z"/>
<path stroke="#d1ebff" stroke-width="4" d="M58 240h22M76 195h32M338 131l-205 39M183 257l72-3"/>
<path fill="#ff525d" d="M885 175h16l3 19h-17Z"/>
<path fill="#ffbc55" d="M206 179h7l-5 19h-6ZM63 253h18v4H63Z"/><path fill="#84c6ff" d="M561 112h27l-42 16Z"/>
<ellipse cx="393" cy="257" rx="74" ry="81" fill="#091220"/><use href="#rim" transform="translate(407 256) scale(.82 1)"/>
<use href="#rim" transform="translate(823 255) scale(.61 .77)"/>
</g>
</svg>`;
