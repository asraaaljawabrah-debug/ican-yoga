import { addTranslation, setLanguage } from 'media-chrome/dist/utils/i18n.js';

// Registrera svenska innan spelarknapparnas mallar läses in.
const sv = {
  Play: 'Spela', Pause: 'Pausa', Mute: 'Stäng av ljud', Unmute: 'Slå på ljud',
  'Enable captions': 'Visa undertexter', 'Disable captions': 'Dölj undertexter',
  'closed captions': 'Undertexter', Captions: 'Undertexter',
  'Enter fullscreen mode': 'Helskärm', 'Exit fullscreen mode': 'Avsluta helskärm',
  'Seek backward': 'Spola bakåt', 'Seek forward': 'Spola framåt',
  'seek back {seekOffset} seconds': 'Spola bakåt {seekOffset} sekunder',
  'seek forward {seekOffset} seconds': 'Spola framåt {seekOffset} sekunder',
  'Playback rate': 'Hastighet', 'Playback rate {playbackRate}': 'Hastighet {playbackRate}',
  'current playback rate': 'Aktuell hastighet', 'playback time': 'Speltid',
  'video player': 'Videospelare', 'media loading': 'Laddar filmen',
  seek: 'Spola', volume: 'Volym', hour: 'timme', hours: 'timmar',
  minute: 'minut', minutes: 'minuter', second: 'sekund', seconds: 'sekunder',
  '{time} remaining': '{time} kvar', '{currentTime} of {totalTime}': '{currentTime} av {totalTime}',
  'video not loaded, unknown time.': 'Tiden visas när filmen har laddats.'
};
for (const key of ['Play', 'Pause', 'Mute', 'Unmute', 'Enter fullscreen mode', 'Exit fullscreen mode']) {
  sv[key.toLowerCase()] = sv[key];
}
addTranslation('sv', sv);
setLanguage('sv');
