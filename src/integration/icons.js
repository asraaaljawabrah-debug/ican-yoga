const paths = {
  home: '<path d="M3 10.1 10.8 3.6a2 2 0 0 1 2.4 0L21 10v9a2 2 0 0 1-2 2h-4.3v-6a1 1 0 0 0-1-1h-3.4a1 1 0 0 0-1 1v6H5a2 2 0 0 1-2-2Z"/>',
  info: '<circle cx="12" cy="12" r="9.3"/><path d="M12 11.2v5.3"/><circle cx="12" cy="7.7" r=".55" fill="currentColor"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  close: '<path d="M6 6l12 12M6 18 18 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  filter: '<path d="M3 7h3m4 0h11m-18 10h10m4 0h4"/><circle cx="8" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>',
  retry: '<path d="M4 5v5h5m-5 0a8 8 0 1 1 1 7"/>',
  start: '<path d="M6 5a1.4 1.4 0 0 1 2.1-1.2l12 7a1.4 1.4 0 0 1 0 2.4l-12 7A1.4 1.4 0 0 1 6 19Z" fill="currentColor" stroke="none"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="3" cy="6" r="1"/><circle cx="3" cy="12" r="1"/><circle cx="3" cy="18" r="1"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M3 16v2.5A2.5 2.5 0 0 0 5.5 21h13a2.5 2.5 0 0 0 2.5-2.5V16"/>',
  back: '<path d="m15 5-7 7 7 7"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4Z"/>',
  trash: '<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  tag: '<path d="M3 3h8l10 10-8 8L3 11Z"/><circle cx="7.5" cy="7.5" r="1"/>',
  wind: '<path d="M3 8h12a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h5a2 2 0 1 1-2 2"/>',
  body: '<circle cx="12" cy="4" r="2"/><path d="M4 8h16M12 6v8m0 0-5 7m5-7 5 7"/>',
  rest: '<path d="M4 12v9m0-3h17v3M4 15h17v3M13 15v-5h4a4 4 0 0 1 4 4v1"/><circle cx="8" cy="11" r="3"/>',
  cloud: '<path d="M6 18a5 5 0 1 1 1-10 6 6 0 0 1 11 2 4 4 0 1 1 0 8Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  wifi: '<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M8 16a6 6 0 0 1 8 0"/><circle cx="12" cy="20" r=".5"/>'
};

export function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  for (const [key, value] of Object.entries({ viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', 'stroke-width': '1.7', 'stroke-linecap': 'round',
    'stroke-linejoin': 'round', class: 'icon icon-' + name, 'aria-hidden': 'true', focusable: 'false' })) {
    svg.setAttribute(key, value);
  }
  svg.innerHTML = paths[name] || paths.play;
  return svg;
}

export function mountIcons() {
  document.querySelectorAll('[data-icon]').forEach(element => {
    element.replaceChildren(icon(element.dataset.icon));
  });
}

export function artwork(name) {
  const image = document.createElement('img');
  image.src = './art/' + name + '.svg';
  image.alt = '';
  image.className = 'artwork';
  image.draggable = false;
  return image;
}
