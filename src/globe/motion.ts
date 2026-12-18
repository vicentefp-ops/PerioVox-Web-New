import type { Region } from './countries';
import { rows } from './land';

const radians = Math.PI / 180;
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => value * value * (3 - 2 * value);

function vector(longitude: number, latitude: number) {
  const longitudeRadians = longitude * radians;
  const latitudeRadians = latitude * radians;
  return [
    Math.sin(longitudeRadians) * Math.cos(latitudeRadians),
    Math.sin(latitudeRadians),
    Math.cos(longitudeRadians) * Math.cos(latitudeRadians),
  ];
}

export function initialiseGlobe(section: HTMLElement, regions: Region[]) {
  const stage = section.querySelector<HTMLElement>('.atlas-stage');
  const canvas = section.querySelector('canvas');
  const context = canvas?.getContext('2d');
  if (!stage || !canvas || !context || !('IntersectionObserver' in window)) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const resolution = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 840 * resolution;
  canvas.height = 840 * resolution;
  context.scale(resolution, resolution);

  const controls = Array.from(section.querySelectorAll<HTMLButtonElement>('[data-region]'));
  const panels = Array.from(section.querySelectorAll<HTMLElement>('[data-panel]'));
  const land = rows.flatMap((row, index) => {
    const latitude = 90 - index * 1.5;
    const samples = Math.round(240 * Math.cos(latitude * radians));
    return [...row].map(character => vector((character.charCodeAt(0) - 64) / samples * 360 - 180, latitude));
  });
  const markers = regions.flatMap((region, index) => region.countries.map(([, longitude, latitude]) => ({
    position: vector(longitude, latitude),
    region: index,
  })));
  const mesh = Array.from({ length: 18 }, (_, index) => Array.from({ length: 121 }, (_, point) => (
    index < 12 ? vector(index * 30, point * 1.5 - 90) : vector(point * 3 - 180, 30 * index - 435)
  )));
  const lastRegion = regions.length - 1;
  let selected = -1;

  function select(index: number) {
    if (selected === index) return;
    selected = index;
    controls.forEach((button, current) => button.setAttribute('aria-pressed', String(current === index)));
    panels.forEach((panel, current) => { panel.hidden = current !== index; });
  }

  function circle(x: number, y: number, radius: number) {
    context!.moveTo(x + radius, y);
    context!.arc(x, y, radius, 0, Math.PI * 2);
  }

  function disk(x: number, y: number, radius: number, colour: string | CanvasGradient) {
    context!.beginPath();
    circle(x, y, radius);
    context!.fillStyle = colour;
    context!.fill();
  }

  // The projection, camera path and entry motion follow the Novik Nexus globe.
  function paint(value: number, entry = 1) {
    const index = Math.min(Math.floor(value), lastRegion - 1);
    const phase = value - index;
    const [longitude, latitude] = regions[index].view.map((start, axis) => {
      const end = regions[index + 1].view[axis];
      const previous = regions[Math.max(0, index - 1)].view[axis];
      const next = regions[Math.min(lastRegion, index + 2)].view[axis];
      const initialVelocity = (end - previous) * 0.42;
      const finalVelocity = (next - start) * 0.42;
      return start + (end - start) * ease(phase) + phase * (1 - phase) * (initialVelocity * (1 - phase) - finalVelocity * phase);
    });
    const angle = (longitude - (1 - entry) * 48) * radians;
    const tilt = (latitude + (1 - entry) * 20) * radians;
    const sinAngle = Math.sin(angle);
    const cosAngle = Math.cos(angle);
    const sinTilt = Math.sin(tilt);
    const cosTilt = Math.cos(tilt);
    const radius = 357 + 10 * Math.sin(phase * Math.PI) ** 2 + 45 * (1 - entry) + 24 * ease(clamp(1 - Math.abs(value - 1)));
    const project = ([x, y, z]: number[]) => {
      const depth = x * sinAngle + z * cosAngle;
      return [
        420 + radius * (x * cosAngle - z * sinAngle),
        420 - radius * (y * cosTilt - depth * sinTilt),
        y * sinTilt + depth * cosTilt,
      ];
    };

    context!.clearRect(0, 0, 840, 840);
    const halo = context!.createRadialGradient(420, 420, radius * 0.98, 420, 420, radius * 1.13);
    halo.addColorStop(0, '#75d5ff47');
    halo.addColorStop(1, '#008fe500');
    disk(420, 420, radius * 1.13, halo);
    const sea = context!.createRadialGradient(290, 232, 0, 394, 397, radius * 1.09);
    sea.addColorStop(0, '#087dbb');
    sea.addColorStop(0.64, '#07588d');
    sea.addColorStop(0.93, '#032845');
    sea.addColorStop(1, '#266791');
    disk(420, 420, radius, sea);

    context!.lineWidth = 1;
    context!.beginPath();
    circle(420, 420, radius);
    context!.strokeStyle = '#b2ecffa6';
    context!.stroke();
    context!.beginPath();
    circle(420, 420, radius + 20);
    context!.strokeStyle = '#75d5ff49';
    context!.stroke();
    context!.beginPath();
    for (let tick = 0; tick < 120; tick++) {
      const heading = tick * Math.PI / 60 + angle * 0.18;
      const innerRadius = radius + 20;
      const outerRadius = innerRadius + (tick % 5 === 0 ? 8 : 3);
      context!.moveTo(420 + innerRadius * Math.sin(heading), 420 + innerRadius * Math.cos(heading));
      context!.lineTo(420 + outerRadius * Math.sin(heading), 420 + outerRadius * Math.cos(heading));
    }
    context!.stroke();
    context!.beginPath();
    for (const line of mesh) {
      let connected = false;
      for (const point of line) {
        const [x, y, depth] = project(point);
        if (depth < 0) { connected = false; continue; }
        if (connected) context!.lineTo(x, y);
        else context!.moveTo(x, y);
        connected = true;
      }
    }
    context!.strokeStyle = '#d6f3ff26';
    context!.stroke();
    context!.beginPath();
    for (const point of land) {
      const [x, y, depth] = project(point);
      if (depth > 0.01) circle(x, y, 0.6 + depth * 2.15);
    }
    const landColour = context!.createLinearGradient(180, 120, 680, 720);
    landColour.addColorStop(0, '#d4f5ff');
    landColour.addColorStop(1, '#64b9eb');
    context!.fillStyle = landColour;
    context!.fill();

    for (const marker of markers) {
      const [x, y, depth] = project(marker.position);
      if (depth <= 0.025) continue;
      const strength = ease(clamp(1 - Math.abs(value - marker.region)));
      context!.globalAlpha = clamp(depth * 7) * (0.48 + strength * 0.52);
      const size = (3 + strength * 3.1) * (0.68 + 0.32 * depth);
      if (strength > 0) {
        const glow = context!.createRadialGradient(x, y, 0, x, y, size * 4.6);
        glow.addColorStop(0, '#b0f2ff');
        glow.addColorStop(0.32, '#008fe5c9');
        glow.addColorStop(1, '#008fe500');
        disk(x, y, size * 4.6, glow);
        context!.beginPath();
        circle(x, y, size * (1.85 + 1.3 * (1 - strength)));
        context!.strokeStyle = '#e5faffc7';
        context!.stroke();
      }
      disk(x, y, size + 1.6, '#0076c4');
      disk(x, y, size, '#f2fcff');
    }
    context!.globalAlpha = 1;
    select(Math.round(value));
  }

  let frame = 0;
  let visible = false;
  let disposed = false;
  let position = -1;
  let previousEntry = -1;
  let previousTime = 0;
  let offset = 0;
  let distance = 1;

  function schedule() {
    if (!frame && visible && !document.hidden && !disposed) frame = requestAnimationFrame(update);
  }

  function update(now: number) {
    frame = 0;
    if (!visible || disposed || document.hidden) return;
    const start = section.getBoundingClientRect().top - offset;
    const target = lastRegion * clamp(-start / distance);
    const entry = ease(clamp(1 - start / Math.max(1, innerHeight * 0.83)));
    const delta = Math.min(40, Math.max(1, now - previousTime));
    previousTime = now;
    const follow = (from: number, to: number, limit: number) => {
      if (from < 0 || reduced.matches || Math.abs(to - from) < 0.002) return to;
      const step = (to - from) * (1 - Math.exp(-delta / 95));
      return from + Math.max(-limit * delta, Math.min(limit * delta, step));
    };
    const next = follow(position, target, 0.0055);
    const arriving = follow(previousEntry, entry, 0.004);
    if (reduced.matches) {
      if (Math.round(target) !== selected || position < 0) paint(Math.round(target));
    } else if (next !== position || previousEntry !== arriving) paint(next, arriving);
    previousEntry = arriving;
    position = next;
    if (position !== target || previousEntry !== entry) schedule();
  }

  function layout() {
    if (disposed) return;
    const bar = parseFloat(getComputedStyle(section).getPropertyValue('--bar'));
    offset = Math.min(bar, innerHeight - stage!.offsetHeight);
    stage!.style.top = `${offset}px`;
    distance = Math.max(1, section.offsetHeight - stage!.offsetHeight);
    schedule();
  }

  function chooseRegion(event: Event) {
    const index = Number((event.currentTarget as HTMLButtonElement).dataset.region);
    const start = section.getBoundingClientRect().top - offset;
    window.scrollTo({ top: window.scrollY + start + distance * index / lastRegion, behavior: reduced.matches ? 'instant' : 'smooth' });
  }

  function motionPreferenceChanged() { position = -1; layout(); }
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) { previousTime = performance.now(); schedule(); }
    else { position = previousEntry = -1; }
  }, { rootMargin: '140px' });
  const resize = new ResizeObserver(layout);

  section.classList.add('interactive', 'scrub');
  select(0);
  layout();
  controls.forEach(button => button.addEventListener('click', chooseRegion));
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', layout, { passive: true });
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', motionPreferenceChanged);
  document.fonts.ready.then(layout);
  resize.observe(stage);
  intersection.observe(section);

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    intersection.disconnect();
    resize.disconnect();
    controls.forEach(button => button.removeEventListener('click', chooseRegion));
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', layout);
    document.removeEventListener('visibilitychange', schedule);
    reduced.removeEventListener('change', motionPreferenceChanged);
    panels.forEach(panel => { panel.hidden = false; });
    section.classList.remove('interactive', 'scrub');
    stage.style.removeProperty('top');
  };
}
