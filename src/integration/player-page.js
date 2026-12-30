import './video-sv.js';
import 'media-chrome/media-controller.js';
import 'media-chrome/media-play-button.js';
import 'media-chrome/media-seek-backward-button.js';
import 'media-chrome/media-seek-forward-button.js';
import 'media-chrome/media-loading-indicator.js';
import 'media-chrome/media-control-bar.js';
import 'media-chrome/media-time-range.js';
import 'media-chrome/media-time-display.js';
import 'media-chrome/media-mute-button.js';
import 'media-chrome/media-volume-range.js';
import 'media-chrome/media-playback-rate-button.js';
import 'media-chrome/media-captions-button.js';
import 'media-chrome/media-fullscreen-button.js';
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { library, nativePlatform } from '../services/native-storage.js';
import { exerciseDuration } from '../models/exercise.js';
import { loadCatalog } from './catalog.js';
import { resolveSelection, resolvePlayback, returnToList } from './selection.js';
import { icon, mountIcons, artwork } from './icons.js';
import { categoryName, illustration } from './categories.js';

const $ = id => document.getElementById(id);
const video = $('exercise-video');
const player = $('player');
const params = new URLSearchParams(location.search);
let selected = null;
let initialized = false;
let busy = false;
let status = 'not-downloaded';
let hasPlayback = false;
let trackElement = null;
let localOnly = params.get('source') === 'download';

mountIcons();
const listLink = document.querySelector('[data-view="exercises"]');
if (!localOnly) listLink.href = returnToList(params);
document.querySelectorAll('.bottom-nav a').forEach(link => {
  const active = link.dataset.view === (localOnly ? 'downloads' : 'exercises');
  if (active) link.setAttribute('aria-current', 'page');
  else link.removeAttribute('aria-current');
  link.addEventListener('click', event => {
    if (busy) {
      event.preventDefault();
      message('Vänta tills filhanteringen är klar.');
    } else video.pause();
  });
});

function message(text) { $('player-status').textContent = text; }
function updateButtons() {
  $('back-button').disabled = busy;
  $('retry-video').disabled = busy;
  $('download-button').disabled = !selected || !nativePlatform || !initialized || busy || status === 'ready';
  $('download-label').textContent = busy ? 'Vänta…' : status === 'ready' ? 'Nedladdad' : 'Ladda ned';
  $('download-button').dataset.saved = String(status === 'ready');
  $('download-button').querySelector('[data-icon]').replaceChildren(icon(status === 'ready' ? 'check' : 'download'));
  $('remove-button').hidden = !selected || status === 'not-downloaded';
  $('remove-button').disabled = busy;
  document.querySelectorAll('.bottom-nav a').forEach(link => {
    if (busy) {
      link.setAttribute('aria-disabled', 'true');
      link.setAttribute('tabindex', '-1');
    } else {
      link.removeAttribute('aria-disabled');
      link.removeAttribute('tabindex');
    }
  });
  $('download-hint').textContent = !selected ? '' : !nativePlatform ? 'Du kan ladda ned pass i mobilappen.'
    : status === 'ready' ? 'Filmen finns även under Nedladdat.'
    : 'Spara filmen för att använda den utan internet.';
}
function clearPlayer() {
  hasPlayback = false;
  player.hidden = true;
  video.pause();
  video.removeAttribute('src');
  video.querySelectorAll('track').forEach(track => track.remove());
  trackElement = null;
  video.load();
  $('video-placeholder').hidden = false;
  $('video-placeholder').textContent = 'Filmen visas här.';
  $('captions-button').hidden = true;
  $('subtitle-status').textContent = '';
  $('source-status').textContent = '';
}
function showVideo(source, label) {
  clearPlayer();
  $('retry-video').hidden = true;
  if (source.subtitleUrl) {
    trackElement = document.createElement('track');
    trackElement.kind = 'captions';
    trackElement.srclang = 'sv';
    trackElement.label = 'Svenska';
    trackElement.src = source.subtitleUrl;
    const currentTrack = trackElement;
    currentTrack.addEventListener('load', () => {
      if (trackElement !== currentTrack) return;
      const empty = currentTrack.track.cues?.length === 0;
      $('captions-button').hidden = empty;
      $('subtitle-status').textContent = empty ? 'Filen saknar läsbara undertexter.' : '';
    });
    currentTrack.addEventListener('error', () => {
      if (trackElement !== currentTrack) return;
      $('captions-button').hidden = true;
      $('subtitle-status').textContent = 'Undertexten kunde inte öppnas. Filmen går att spela utan text.';
    });
    video.append(trackElement);
    // Läs in WebVTT, men låt Media Chrome sköta visning och CC-knappen.
    trackElement.track.mode = 'hidden';
  } else if (selected.subtitle_url && !source.offline) {
    $('subtitle-status').textContent = 'Undertexten kunde inte hämtas. Filmen går att spela utan text.';
  }
  hasPlayback = true;
  video.src = source.videoUrl;
  player.hidden = false;
  $('video-placeholder').hidden = true;
  video.load();
  $('source-status').replaceChildren(icon(source.offline ? 'check' : 'wifi'), document.createTextNode(label));
}
async function openSelected() {
  const source = await resolvePlayback(library, selected, localOnly);
  showVideo(source, source.offline ? 'Sparad på telefonen' : 'Spelas via internet');
  message('');
}
async function perform(job) {
  if (busy) return;
  busy = true;
  updateButtons();
  try { await job(); }
  catch (error) { message(`Kunde inte slutföra: ${error.message || String(error)}`); console.error(error); }
  finally {
    busy = false;
    $('download-progress').hidden = true;
    if (selected && initialized) {
      try { status = await library.getStatus(selected); }
      catch (error) { initialized = false; message(`Kunde inte kontrollera lokala filer: ${error.message}`); }
    }
    updateButtons();
  }
}
function goBack() {
  if (document.fullscreenElement === player) {
    document.exitFullscreen();
    return;
  }
  if (busy) { message('Vänta tills nedladdningen är klar.'); return; }
  clearPlayer();
  location.href = returnToList(params);
}
$('back-button').addEventListener('click', goBack);
$('retry-video').addEventListener('click', () => {
  if (!busy) location.reload();
});
$('download-button').addEventListener('click', () => perform(async () => {
  clearPlayer();
  message('Laddar ned… Behåll appen öppen.');
  const progress = $('download-progress');
  progress.hidden = false;
  progress.removeAttribute('value');
  await library.downloadExercise(selected, event => {
    if (event.phase === 'video' && event.total) progress.value = Math.min(100, event.received / event.total * 100);
    if (event.phase === 'subtitles') { progress.removeAttribute('value'); message('Hämtar undertext…'); }
  });
  status = await library.getStatus(selected);
  if (status !== 'ready') throw new Error('Den sparade övningen kunde inte verifieras.');
  const source = await resolvePlayback(library, selected, true);
  showVideo(source, 'Sparad på telefonen');
  message('Klart. Filmen kan spelas utan internet.');
}));
$('remove-button').addEventListener('click', () => {
  if (busy || !window.confirm('Ta bort den sparade filmen och eventuell undertext?')) return;
  perform(async () => {
    clearPlayer();
    await library.removeExercise(selected);
    status = 'not-downloaded';
    message('Filmen är borttagen från telefonen.');
  });
});
player.addEventListener('contextmenu', event => event.preventDefault());
video.textTracks.addEventListener('change', () => {
  player.toggleAttribute('data-text', trackElement?.track.mode === 'showing');
});
video.addEventListener('loadedmetadata', () => {
  if (hasPlayback && selected?.media_provider === 'supabase' && Number.isFinite(video.duration) && video.duration > 0) {
    selected.film_seconds = Math.max(1, Math.round(video.duration));
    $('exercise-duration').textContent = exerciseDuration(selected);
  }
});
video.addEventListener('error', () => {
  if (hasPlayback && !localOnly) $('retry-video').hidden = false;
  if (hasPlayback) message(`Filmen kunde inte spelas (fel ${video.error?.code ?? 'okänt'}). Kontrollera anslutningen och öppna övningen igen. För en skadad lokal kopia: ta bort filmen och ladda ned igen.`);
});
document.addEventListener('visibilitychange', () => { if (document.hidden) video.pause(); });
window.addEventListener('pagehide', () => video.pause());
window.addEventListener('beforeunload', event => { if (busy) { event.preventDefault(); event.returnValue = ''; } });
if (nativePlatform) {
  await App.addListener('appStateChange', ({ isActive }) => { if (!isActive) video.pause(); });
  if (Capacitor.getPlatform() === 'android') await App.addListener('backButton', goBack);
}
try {
  await library.init();
  initialized = true;
  // Nedladdningsvyn behöver inte en nätkatalog för att öppna sin sparade metadata.
  const downloads = await library.listDownloads();
  const catalog = localOnly ? [] : await loadCatalog();
  ({ exercise: selected, localOnly } = resolveSelection(params, catalog, downloads));
  const isTest = selected.id === 'b2-flower';
  $('exercise-title').textContent = isTest ? 'Testfilm' : selected.title_sv;
  document.title = `I CAN Yoga – ${$('exercise-title').textContent}`;
  const category = isTest ? 'Test' : categoryName(selected);
  $('exercise-category').textContent = category;
  $('player-art').replaceChildren(artwork(illustration(category)));
  $('exercise-duration').textContent = exerciseDuration(selected);
  $('exercise-description').textContent = isTest
    ? 'Ladda ned filmen. Stäng sedan av internet och spela den igen.'
    : selected.description_sv || '';
  status = await library.getStatus(selected);
  await openSelected();
} catch (error) {
  if (!localOnly) $('retry-video').hidden = false;
  message(error.message || 'Övningen kunde inte öppnas.');
  if (!hasPlayback) $('video-placeholder').textContent = 'Filmen kunde inte öppnas.';
  if (!selected) $('exercise-title').textContent = 'Övningen kunde inte öppnas';
}
updateButtons();
