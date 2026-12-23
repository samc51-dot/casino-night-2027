'use strict';

const $ = id => document.getElementById(id);
const { rooms, details, plan, initialView } = tourManifest;
const roomById = new Map(rooms.map((room, index) => [room.id, { ...room, index }]));
const scene = $('scene');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const cache = new Map();
const pointers = new Map();
let current = roomById.get('entry');
let photo;
let request = 0;
let camera = { ...initialView };
let panel = '';
let panelOpener;
let detailId;
let fit = 'contain';
let guide = 'off';
let timer;
let gesture;
let transitions = new WeakMap();

const path = file => './assets/' + file;

function preload(file) {
  if (!cache.has(file)) {
    const promise = new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = async () => {
        if (image.decode) await image.decode().catch(() => {});
        resolve(image);
      };
      image.onerror = () => reject(new Error('Unable to load ' + file));
      image.src = path(file);
    });
    cache.set(file, promise);
    promise.catch(() => cache.delete(file));
  }
  return cache.get(file);
}

function button(label, fn, active = false) {
  const control = document.createElement('button');
  control.type = 'button';
  control.textContent = label;
  control.onclick = fn;
  if (active) control.setAttribute('aria-current', 'true');
  return control;
}

function paragraph(text, className = '') {
  const item = document.createElement('p');
  item.textContent = text;
  item.className = className;
  return item;
}

function imageGeometry() {
  const [width, height] = tourManifest.assets[current.file];
  const scale = Math[fit === 'cover' ? 'max' : 'min'](scene.clientWidth / width, scene.clientHeight / height);
  return [width * scale, height * scale];
}

function draw() {
  if (!photo) return;
  const [width, height] = imageGeometry();
  const maxX = Math.max(0, (width * camera.zoom - scene.clientWidth) / 2);
  const maxY = Math.max(0, (height * camera.zoom - scene.clientHeight) / 2);
  camera.x = Math.max(-maxX, Math.min(maxX, camera.x));
  camera.y = Math.max(-maxY, Math.min(maxY, camera.y));
  const centerX = scene.clientWidth / 2 + camera.x;
  const centerY = scene.clientHeight / 2 + camera.y;
  Object.assign(photo.style, {
    width: width + 'px', height: height + 'px',
    left: centerX - width / 2 + 'px', top: centerY - height / 2 + 'px',
    transform: 'scale(' + camera.zoom + ')'
  });
  for (const marker of $('hotspots').children) {
    const x = centerX + (Number(marker.dataset.x) / 100 - .5) * width * camera.zoom;
    const y = centerY + (Number(marker.dataset.y) / 100 - .5) * height * camera.zoom;
    marker.style.left = x + 'px';
    marker.style.top = y + 'px';
    marker.hidden = x < 22 || y < 22 || x > scene.clientWidth - 22 || y > scene.clientHeight - 22;
  }
  $('in').disabled = camera.zoom >= 3;
  $('out').disabled = camera.zoom <= 1;
}

function zoom(factor) {
  camera.zoom = Math.max(1, Math.min(3, camera.zoom * factor));
  draw();
}

function renderSpots() {
  const spots = $('hotspots');
  spots.replaceChildren();
  function add(symbol, label, x, y, action, inspect) {
    const marker = button(symbol, action);
    marker.className = inspect ? 'spot inspect' : 'spot travel';
    marker.title = label;
    marker.setAttribute('aria-label', label);
    Object.assign(marker.dataset, { x, y });
    spots.append(marker);
  }
  current.links.forEach(([id, x, y]) => add('', 'Visit ' + roomById.get(id).name, x, y, () => visit(id), false));
  current.details.forEach(([id, x, y]) => add('+', 'Inspect ' + details[id][0], x, y, event => {
    if (guide === 'playing') setGuide('paused');
    detailId = id;
    showPanel('detail', event.currentTarget);
  }, true));
}

async function visit(id) {
  const target = roomById.get(id);
  if (!target) return;
  clearTimeout(timer);
  const token = ++request;
  const status = $('loading');
  status.textContent = 'Loading ' + target.name + '…';
  status.hidden = false;
  try {
    const next = await preload(target.file);
    if (token !== request) return;
    const previous = photo;
    current = target;
    photo = next;
    clearTimeout(transitions.get(photo));
    photo.className = 'layer';
    photo.alt = target.name + ' decoration concept';
    photo.draggable = false;
    $('layers').append(photo);
    $('location').textContent = target.name;
    $('description').textContent = target.description;
    $('count').textContent = (target.index + 1) + ' / ' + rooms.length;
    $('previous').disabled = target.index === 0;
    $('next').disabled = target.index === rooms.length - 1;
    camera = { ...initialView };
    renderSpots();
    draw();
    photo.getBoundingClientRect();
    photo.classList.add('visible');
    if (previous && previous !== photo) {
      previous.classList.remove('visible');
      transitions.set(previous, setTimeout(() => previous.remove(), motion.matches ? 0 : 340));
    }
    status.hidden = true;
    if (panel === 'rooms' || panel === 'floor') renderPanel();
    for (const [neighbor] of target.links) preload(roomById.get(neighbor).file).catch(() => {});
    scheduleGuide();
  } catch {
    if (token !== request) return;
    status.textContent = 'Image unavailable. ';
    status.append(button('Retry', () => visit(id)));
    if (guide === 'playing') setGuide('paused');
  }
}

function adjacent(offset) {
  const next = rooms[current.index + offset];
  if (next) visit(next.id);
}

function scheduleGuide() {
  clearTimeout(timer);
  if (guide === 'playing') timer = setTimeout(guideNext, 8000);
}

function guideNext() {
  if (current.index === rooms.length - 1) setGuide('off');
  else adjacent(1);
}

function setGuide(state) {
  guide = state;
  $('guide-controls').hidden = state === 'off';
  $('guide').setAttribute('aria-pressed', String(state !== 'off'));
  $('pause').textContent = state === 'paused' ? 'Resume' : 'Pause';
  scheduleGuide();
}

function showPanel(name, opener) {
  const previous = panel;
  if (opener && !$('panel').contains(opener)) panelOpener = opener;
  panel = previous === name && name !== 'detail' ? '' : name;
  renderPanel();
  if (panel) $('close').focus();
  else if (panelOpener?.isConnected) panelOpener.focus();
  else scene.focus();
}

function closePanel() {
  if (panel) showPanel(panel === 'detail' ? '' : panel);
}

function renderPanel() {
  $('panel').hidden = !panel;
  document.querySelectorAll('[data-panel]').forEach(control => control.setAttribute('aria-expanded', String(control.dataset.panel === panel)));
  if (!panel) return;
  const body = $('panel-body');
  const active = document.activeElement;
  const focusedRoom = body.contains(active) ? active.dataset.room : null;
  body.replaceChildren();
  $('panel-title').textContent = { rooms: 'Rooms', floor: 'Original floor plan', help: 'Help & settings', detail: details[detailId]?.[0] }[panel];
  if (panel === 'rooms' || panel === 'floor') {
    const list = document.createElement('div');
    list.className = 'room-list';
    if (panel === 'floor') {
      const group = document.createElement('div');
      group.className = 'plan';
      const map = new Image(plan.width, plan.height);
      map.alt = 'Original South Hills prom floor plan showing entrance, registration, ballroom, buffet and adjacent rooms';
      map.src = path(plan.file);
      map.onerror = () => group.replaceWith(paragraph('Floor plan image unavailable. Choose a room from the list.', 'note'));
      group.append(map);
      for (const [index, room] of rooms.entries()) {
        const marker = button(String(index + 1), () => visit(room.id), room.id === current.id);
        marker.className = 'pin';
        marker.dataset.room = 'pin-' + room.id;
        marker.setAttribute('aria-label', room.name);
        marker.title = room.name;
        marker.style.left = room.map[0] + '%';
        marker.style.top = room.map[1] + '%';
        group.append(marker);
      }
      body.append(group, paragraph('Highlighted pin marks your selected area. The supplied plan is labeled May 16, 2026 and is used here as the 2027 layout reference.', 'note'));
    }
    for (const [index, room] of rooms.entries()) {
      const control = button((panel === 'floor' ? (index + 1) + ' · ' : '') + room.name, () => visit(room.id), room.id === current.id);
      control.dataset.room = room.id;
      list.append(control);
    }
    body.append(list);
    if (focusedRoom) Array.from(body.querySelectorAll('[data-room]')).find(item => item.dataset.room === focusedRoom)?.focus();
    return;
  }
  if (panel === 'detail') {
    const [, quantity, size, materials, assembly, file] = details[detailId];
    const image = new Image();
    image.className = 'detail-image';
    image.alt = 'Decoration concept for ' + details[detailId][0];
    image.src = path(file);
    image.onerror = () => image.replaceWith(paragraph('Concept image unavailable.', 'note'));
    body.append(image, paragraph(quantity), paragraph(size), paragraph(materials), paragraph(assembly),
      paragraph('Pricing and purchasing links pending supplier verification.', 'note'));
    return;
  }
  body.append(paragraph('These perspective concepts show the proposed decorations. Room architecture and camera positions require venue verification. Full 360° rotation and device orientation require panoramic assets.'));
  body.append(paragraph('Select a room marker to move. Use the zoom buttons, mouse wheel or pinch to zoom. Drag the enlarged image to inspect it. While the viewer has focus, use arrow keys to pan, + and − to zoom, and 0 to reset.'));
  const label = document.createElement('label');
  label.textContent = 'Photo framing ';
  const select = document.createElement('select');
  select.append(new Option('Show entire image', 'contain'), new Option('Fill viewer', 'cover'));
  select.value = fit;
  select.onchange = () => { fit = select.value; camera = { ...initialView }; draw(); };
  label.append(select);
  body.append(label);
  if (current.details.length) {
    const inspections = document.createElement('div');
    inspections.className = 'inspection-list';
    current.details.forEach(([id]) => inspections.append(button(details[id][0], () => {
      detailId = id;
      showPanel('detail');
    })));
    body.append(inspections);
  }
  const official = document.createElement('a');
  official.href = 'https://www.ridgleacountryclub.com/default.aspx?p=dynamicmodule&pageid=407440&ssid=334372&vnf=1';
  official.textContent = 'Ridglea Country Club event spaces';
  body.append(official);
}

function measureGesture() {
  const [first, second] = pointers.values();
  if (!first) return null;
  return second ? {
    x: (first.x + second.x) / 2, y: (first.y + second.y) / 2,
    distance: Math.max(1, Math.hypot(first.x - second.x, first.y - second.y))
  } : { ...first, distance: 0 };
}

scene.onpointerdown = event => {
  if (event.target.closest('button') || pointers.size >= 2) return;
  scene.setPointerCapture(event.pointerId);
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  gesture = measureGesture();
};
scene.onpointermove = event => {
  if (!pointers.has(event.pointerId)) return;
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  const next = measureGesture();
  if (next.distance && gesture.distance) zoom(next.distance / gesture.distance);
  camera.x += next.x - gesture.x;
  camera.y += next.y - gesture.y;
  gesture = next;
  draw();
};
function release(event) {
  pointers.delete(event.pointerId);
  gesture = measureGesture();
}
scene.onpointerup = scene.onpointercancel = scene.onlostpointercapture = release;
scene.addEventListener('wheel', event => {
  event.preventDefault();
  zoom(event.deltaY < 0 ? 1.12 : 1 / 1.12);
}, { passive: false });
scene.addEventListener('keydown', event => {
  const action = {
    ArrowLeft: () => { camera.x += 36; }, ArrowRight: () => { camera.x -= 36; },
    ArrowUp: () => { camera.y += 36; }, ArrowDown: () => { camera.y -= 36; },
    '+': () => zoom(1.2), '=': () => zoom(1.2), '-': () => zoom(1 / 1.2),
    '0': () => { camera = { ...initialView }; }
  }[event.key];
  if (!action || event.target !== scene) return;
  event.preventDefault();
  action();
  draw();
});

document.querySelectorAll('[data-panel]').forEach(control => { control.onclick = () => showPanel(control.dataset.panel, control); });
$('close').onclick = closePanel;
$('previous').onclick = () => adjacent(-1);
$('next').onclick = () => adjacent(1);
$('in').onclick = () => zoom(1.2);
$('out').onclick = () => zoom(1 / 1.2);
$('reset').onclick = () => { camera = { ...initialView }; draw(); };
$('guide').onclick = () => {
  if (guide !== 'off') { setGuide('off'); return; }
  closePanel();
  setGuide('playing');
  visit(rooms[0].id);
};
$('pause').onclick = () => setGuide(guide === 'paused' ? 'playing' : 'paused');
$('skip').onclick = guideNext;
$('exit').onclick = () => setGuide('off');
const experience = $('experience');
async function expand() {
  if (document.fullscreenElement === experience) await document.exitFullscreen();
  else if (experience.classList.contains('expanded')) experience.classList.remove('expanded');
  else {
    try {
      if (experience.requestFullscreen) await experience.requestFullscreen();
      else experience.classList.add('expanded');
    } catch {
      experience.classList.add('expanded');
    }
  }
  fullLabel();
}
function fullLabel() {
  $('full').textContent = document.fullscreenElement === experience || experience.classList.contains('expanded') ? 'Exit expanded view' : 'Expand';
}
$('full').onclick = expand;
document.addEventListener('fullscreenchange', fullLabel);
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (panel) closePanel();
  else if (experience.classList.contains('expanded')) { experience.classList.remove('expanded'); fullLabel(); }
  else if (guide !== 'off') setGuide('off');
});
if (window.ResizeObserver) new ResizeObserver(draw).observe(scene);
else window.addEventListener('resize', draw);
visit(current.id);
