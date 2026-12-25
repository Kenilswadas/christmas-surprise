// Four matching SVG gift boxes: ivory and burgundy like the opening video, each with its own
// pattern and finishing touch.
const star = (x, y, r, fill = '#d3a548') =>
  `<path transform="translate(${x} ${y}) scale(${r / 10})" fill="${fill}" d="M0-10L2.6-3.2 10-3 4.2 1.6 6.2 8.6 0 4.6-6.2 8.6-4.2 1.6-10-3-2.6-3.2Z"/>`;
const heart = (x, y) =>
  `<path transform="translate(${x} ${y})" fill="#c4596b" d="M0 6C-9 0-7-7-3-7-1-7 0-5 0-4 0-5 1-7 3-7 7-7 9 0 0 6Z"/>`;
const flake = (x, y) =>
  `<path transform="translate(${x} ${y})" stroke="#d3a548" stroke-width="1.6" stroke-linecap="round" d="M0-7V7M-6-3.5L6 3.5M-6 3.5L6-3.5"/>`;
const SPOTS = [[37, 86], [52, 112], [34, 128], [108, 84], [93, 112], [110, 130]];

const STYLES = [
  // 1: golden stars, star charm
  { pattern: SPOTS.map(([x, y]) => star(x, y, 6)).join(''), charm: star(72, 45, 13, '#f2bd45') },
  // 2: gold dots and gold ribbon edges, pearl knot
  {
    pattern:
      SPOTS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#d3a548"/>`).join('') +
      '<path d="M63 74V142M81 74V142" stroke="#e6c374" stroke-width="2"/>',
    charm: '<circle cx="72" cy="45" r="7" fill="#fff3cf" stroke="#d3a548" stroke-width="2"/>',
  },
  // 3: little hearts, heart tag
  {
    pattern: SPOTS.map(([x, y]) => heart(x, y)).join(''),
    charm:
      '<path d="M72 48Q92 58 99 71" fill="none" stroke="#d3a548" stroke-width="1.5"/><g transform="translate(101 80) scale(1.5)">' +
      heart(0, 0) + '</g>',
  },
  // 4: snowflakes, holly
  {
    pattern: SPOTS.map(([x, y]) => flake(x, y)).join(''),
    charm:
      '<path d="M70 46Q52 30 40 42q10 2 8 10 12-4 22-6ZM74 46q18-16 30-4-10 2-8 10-12-4-22-6Z" fill="#2f5141"/>' +
      '<g fill="#c0223c" stroke="#fffaf0"><circle cx="67" cy="46" r="5"/><circle cx="77" cy="46" r="5"/><circle cx="72" cy="39" r="5"/></g>',
  },
];

export function giftSvg(index) {
  const { pattern, charm } = STYLES[index];
  return `<svg class="gift__art" viewBox="0 0 144 150" aria-hidden="true" focusable="false">
    <ellipse cx="72" cy="143" rx="62" ry="6" fill="#5e1224" opacity=".14"/>
    <rect x="22" y="70" width="100" height="72" rx="3" fill="#f8efdc"/>
    <rect x="98" y="70" width="24" height="72" fill="#e8d8b8"/>
    <rect x="62" y="70" width="20" height="72" fill="#7d1a2d"/>
    <rect x="22" y="70" width="100" height="6" fill="#5e1224" opacity=".12"/>
    ${pattern}
    <rect x="14" y="51" width="116" height="23" rx="4" fill="#fffaf0" stroke="#d3a548" stroke-width="1.5"/>
    <rect x="62" y="51" width="20" height="23" fill="#8a1a30"/>
    <g fill="#8a1a30" stroke="#5e1224" stroke-width="1.5" stroke-linejoin="round">
      <path d="M70 48L50 68l10-1 3 9 13-27Z"/><path d="M74 48l20 20-10-1-3 9-13-27Z"/>
      <path d="M72 47C55 8 18 17 30 37c8 14 30 13 42 10Z"/><path d="M72 47c17-39 54-30 42-10-8 14-30 13-42 10Z"/>
      <rect x="63" y="38" width="18" height="16" rx="6"/>
    </g>
    <path d="M38 29q12-8 24 8M106 29q-12-8-24 8" fill="none" stroke="#c4596b" stroke-width="3" stroke-linecap="round"/>
    ${charm}
  </svg>`;
}
