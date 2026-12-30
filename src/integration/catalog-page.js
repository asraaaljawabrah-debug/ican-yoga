import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { library, nativePlatform } from '../services/native-storage.js';
import { formatDuration } from '../models/exercise.js';
import { loadCatalog } from './catalog.js';
import { playerHref, listRoute, listHash } from './selection.js';
import { icon, mountIcons, artwork } from './icons.js';
import { categoriesFor, categoryKey, categoryName, durationRange, filterExercises, illustration, isTest } from './categories.js';

const $ = id => document.getElementById(id);
const views = { home: 'Hem', exercises: 'Övningar', downloads: 'Nedladdat' };
let route = listRoute(location.hash);
let catalog = null;
let loading = false;
let downloadsLoaded = false;
let busy = false;

function label(text, className) {
  const item = document.createElement('span');
  if (className) item.className = className;
  item.textContent = text;
  return item;
}

function categoryLink(name, key, art) {
  const link = document.createElement('a');
  link.className = 'category';
  link.href = listHash('exercises', 'all', key);
  link.append(artwork(art), label(name));
  return link;
}

function fillHome() {
  const main = catalog.filter(row => !isTest(row));
  const links = categoriesFor(main).map(({ name, key, art }) => categoryLink(name, key, art));
  links.push(categoryLink('Alla pass', '', 'all'));
  $('home-categories').replaceChildren(...links);
  $('short-time').textContent = durationRange(main, 'short') || 'Kortare stund';
  $('long-time').textContent = durationRange(main, 'long') || 'Mer tid';
}

function renderFilters() {
  const selected = categoriesFor(catalog || []).find(cat => cat.key === categoryKey(route.category));
  $('category-label').textContent = selected?.name || route.category || 'Alla kategorier';
  $('filter-symbol').replaceChildren(selected ? artwork(selected.art) : icon('filter'));
  $('category-toggle').disabled = !catalog?.length;
  document.querySelectorAll('[data-length]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.length === route.length));
  });
}

function setFilters(length, category) {
  const hash = listHash('exercises', length, category);
  history.replaceState(null, '', hash);
  route = listRoute(hash);
  renderExercises();
  window.scrollTo(0, 0);
}

function showCategories() {
  const options = [{ name: 'Alla kategorier', key: '', art: 'all', count: catalog.length }, ...categoriesFor(catalog)];
  $('category-options').replaceChildren(...options.map(({ name, key, art, count }) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-pressed', String(key === categoryKey(route.category)));
    button.append(artwork(art), label(name), label(count, 'option-count'));
    if (key === categoryKey(route.category)) button.append(icon('check'));
    button.addEventListener('click', () => {
      closeSheet();
      // En ny kategori ska alltid leda till minst ett pass.
      const keep = !key || filterExercises(catalog, { length: route.length, category: key }).length;
      setFilters(keep ? route.length : 'all', key);
    });
    return button;
  }));
  openSheet($('category-sheet'));
}

function card(exercise, downloaded = false, status = '') {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'exercise-card';
  const picture = label('', 'exercise-icon');
  const category = categoryName(exercise);
  picture.append(artwork(illustration(category)));
  const info = label('', 'exercise-info');
  const title = exercise.id === 'b2-flower' ? 'Testfilm' : exercise.title_sv;
  info.append(label(title, 'exercise-name'));
  const time = exercise.film_seconds || exercise.duration_seconds;
  const duration = time ? formatDuration(time) : exercise.duration_label;
  const meta = label('', 'exercise-duration');
  if (duration) meta.append(icon('clock'), label(duration), label('·', 'separator'));
  meta.append(label(category));
  info.append(meta);
  if (downloaded) {
    const ready = status === 'ready';
    const state = label(ready ? 'Sparad på telefonen' : 'Ofullständig – ladda ned igen', ready ? 'exercise-state' : 'exercise-state warning');
    if (ready) state.prepend(icon('check'));
    info.append(state);
  }
  const play = label('', 'exercise-arrow');
  play.append(icon('start'));
  button.append(picture, info, play);
  button.addEventListener('click', () => {
    if (busy) return;
    const from = downloaded ? '#downloads' : listHash('exercises', route.length, route.category);
    location.href = playerHref(exercise, downloaded, from);
  });
  return button;
}

function renderExercises() {
  renderFilters();
  if (!catalog) return;
  const filtered = filterExercises(catalog, route);
  const groups = { short: [], long: [], test: [] };
  for (const row of filtered) {
    groups[isTest(row) ? 'test' : row.session_type].push(card(row));
  }
  for (const [type, cards] of Object.entries(groups)) {
    $(type + '-group').hidden = cards.length === 0;
    $((type === 'test' ? 'technical' : type) + '-exercises').replaceChildren(...cards);
  }
  $('catalog-notice').hidden = filtered.length !== 0;
  $('clear-filters').hidden = !catalog.length || filtered.length > 0;
  $('catalog-status').textContent = filtered.length ? '' : catalog.length
    ? 'Inga pass matchar den här längden och kategorin.' : 'Det finns inga publicerade övningar ännu.';
}

function showView(focus = false) {
  route = listRoute(location.hash);
  for (const view of Object.keys(views)) $(view).hidden = route.view !== view;
  document.title = 'I CAN Yoga – ' + views[route.view];
  document.querySelectorAll('.bottom-nav a').forEach(link => {
    if (link.dataset.view === route.view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (focus) {
    window.scrollTo(0, 0);
    $(route.view).querySelector('h1').focus({ preventScroll: true });
  }
  if (route.view === 'downloads') {
    if (downloadsLoaded) renderDownloads().catch(showDownloadError);
    return;
  }
  if (route.view === 'exercises') renderExercises();
  if (!catalog && !loading) ensureCatalog();
}

function notice(text, retry = false) {
  for (const target of ['home', 'catalog']) {
    $(target + '-notice').hidden = !text;
    $(target + '-status').textContent = text;
    $(target + '-notice').querySelector('.notice-actions').hidden = !retry;
  }
  $('clear-filters').hidden = true;
}

async function ensureCatalog() {
  if (catalog || loading || route.view === 'downloads') return;
  if (navigator.onLine === false) {
    notice('Du är offline. Sparade pass finns under Nedladdat.', true);
    return;
  }
  loading = true;
  notice('Hämtar övningar…');
  try {
    catalog = await loadCatalog();
    fillHome();
    notice(catalog.length ? '' : 'Det finns inga publicerade övningar ännu.');
    if (route.view === 'exercises') renderExercises();
  } catch (error) {
    console.error(error);
    notice('Det går inte att hämta övningarna just nu. Försök igen om en stund.', true);
  } finally { loading = false; }
}

let downloadsRender = 0;
async function renderDownloads() {
  const rendering = ++downloadsRender;
  $('downloads-empty').hidden = true;
  if (!nativePlatform) {
    $('download-list').replaceChildren();
    $('downloads-status').textContent = '';
    $('downloads-empty').hidden = false;
    $('empty-hint').textContent = 'Du kan spara pass i I CAN Yoga på iPhone och Android.';
    return;
  }
  const downloads = await library.listDownloads();
  const statuses = await Promise.all(downloads.map(exercise => library.getStatus(exercise)));
  if (rendering !== downloadsRender) return;
  const container = $('download-list');
  container.replaceChildren();
  $('downloads-empty').hidden = downloads.length > 0;
  $('downloads-intro').hidden = !downloads.length;
  if (!downloads.length) {
    $('downloads-status').textContent = '';
    return;
  }
  for (const [index, exercise] of downloads.entries()) {
    const wrapper = document.createElement('div');
    wrapper.className = 'download-item';
    wrapper.append(card(exercise, true, statuses[index]));
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'remove-download';
    remove.append(icon('trash'), document.createTextNode('Ta bort'));
    const title = exercise.id === 'b2-flower' ? 'Testfilm' : exercise.title_sv;
    remove.setAttribute('aria-label', `Ta bort ${title} från telefonen`);
    remove.addEventListener('click', async () => {
      if (busy || !window.confirm(`Ta bort den sparade filmen ”${title}”?`)) return;
      busy = true;
      document.querySelectorAll('#download-list button').forEach(button => { button.disabled = true; });
      try {
        await library.removeExercise(exercise);
        await renderDownloads();
      } catch (error) {
        $('downloads-status').textContent = `Kunde inte ta bort filmen: ${error.message}`;
      } finally {
        busy = false;
        document.querySelectorAll('#download-list button').forEach(button => { button.disabled = false; });
      }
    });
    wrapper.append(remove);
    container.append(wrapper);
  }
  const incomplete = statuses.filter(status => status !== 'ready').length;
  $('downloads-status').textContent = incomplete
    ? `${incomplete} ${incomplete === 1 ? 'film behöver' : 'filmer behöver'} laddas ned igen.` : '';
}

function showDownloadError(error) {
  $('downloads-status').textContent = 'Kunde inte läsa sparade filmer: ' + error.message;
}

async function loadDownloads() {
  try {
    await library.init();
    downloadsLoaded = true;
    await renderDownloads();
  } catch (error) { showDownloadError(error); }
}

let openDialog;
let opener;
function openSheet(dialog) {
  opener = document.activeElement;
  openDialog = dialog;
  document.body.classList.add('sheet-open');
  if (dialog.showModal) dialog.showModal();
  else {
    dialog.setAttribute('open', '');
    document.querySelector('.app-shell').setAttribute('inert', '');
  }
  dialog.querySelector('.close-sheet').focus({ preventScroll: true });
}
function closeSheet() {
  if (!openDialog) return;
  if (openDialog.close) openDialog.close();
  else openDialog.removeAttribute('open');
  openDialog = null;
  document.body.classList.remove('sheet-open');
  document.querySelector('.app-shell').removeAttribute('inert');
  opener?.focus({ preventScroll: true });
}
document.querySelectorAll('.sheet').forEach(sheet => {
  sheet.addEventListener('cancel', event => { event.preventDefault(); closeSheet(); });
  sheet.addEventListener('click', event => {
    if (event.target === sheet || event.target.closest('.close-sheet, a')) closeSheet();
  });
});
$('show-info').addEventListener('click', () => openSheet($('info-sheet')));
$('category-toggle').addEventListener('click', showCategories);
$('clear-filters').addEventListener('click', () => setFilters('all', ''));
document.querySelectorAll('[data-length]').forEach(button => {
  button.addEventListener('click', () => setFilters(button.dataset.length, route.category));
});
document.querySelectorAll('.retry').forEach(button => button.addEventListener('click', ensureCatalog));
window.addEventListener('hashchange', () => { closeSheet(); showView(true); });
window.addEventListener('online', ensureCatalog);
mountIcons();
showView();
loadDownloads();

if (nativePlatform && Capacitor.getPlatform() === 'android') {
  App.addListener('backButton', () => {
    if (busy) return;
    if (openDialog) closeSheet();
    else if (route.view !== 'home') location.hash = '#home';
    else App.minimizeApp();
  });
}
