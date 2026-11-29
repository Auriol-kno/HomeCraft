const polar = (r: number, turns: number) => {
  const a = turns * 2 * Math.PI - Math.PI / 2;
  return [160 + r * Math.cos(a), 160 + r * Math.sin(a)];
};
const line = (turn: number, from: number, to: number, cls: string) => {
  const [[x1, y1], [x2, y2]] = [polar(from, turn), polar(to, turn)];
  return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
};
const ticks = Array.from({ length: 120 }, (_, i) => line(i / 120, 139, 141 + (3 + 14 * Math.pow(Math.cos(i * Math.PI / 40), 6)) * (i % 2 ? .65 : 1), i % 5 === 0 ? 'dial-tick major' : 'dial-tick')).join('');
export const dialMarkup = () => `<svg viewBox="0 0 320 320" aria-hidden="true" focusable="false">
 <circle class="dial-surface" cx="160" cy="160" r="131"/>
 <circle class="dial-outer" cx="160" cy="160" r="133"/>
 ${ticks}
 <circle class="dial-track" cx="160" cy="160" r="121"/>
 <circle class="dial-inner" cx="160" cy="160" r="111"/>
 <circle class="dial-detail" cx="160" cy="160" r="105"/>
 <circle class="dial-arc" cx="160" cy="160" r="121" pathLength="100" transform="rotate(-90 160 160)" stroke-dasharray="0 100"/>
 <g class="dial-segments"></g><circle class="dial-point" r="4" visibility="hidden"/>
</svg>`;

export function paintDial(root: HTMLElement, fraction: number, boundaries: number[] = []) {
  const progress = Math.min(1, Math.max(0, fraction));
  root.querySelector('.dial-arc')?.setAttribute('stroke-dasharray', `${progress * 100} 100`);
  const point = root.querySelector('.dial-point');
  const [x, y] = polar(121, progress);
  point?.setAttribute('visibility', progress > 0 ? 'visible' : 'hidden');
  point?.setAttribute('cx', String(x));
  point?.setAttribute('cy', String(y));
  const signature = boundaries.join(',');
  if (root.dataset.segments !== signature) {
    const segments = root.querySelector('.dial-segments');
    if (segments) segments.innerHTML = boundaries.map(v => line(v, 115, 127, 'dial-divider')).join('');
    root.dataset.segments = signature;
  }
}
