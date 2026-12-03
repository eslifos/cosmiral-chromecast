import { RepeatMode } from '@jellyfin/sdk/lib/generated-client/models/repeat-mode';

import './components/maincontroller';
import './css/jellyfin.css';

window.mediaElement = document.getElementById('video-player');

window.repeatMode = RepeatMode.RepeatNone;

// The page says it in Spanish; a device in another language reads it in English
const waitingText = document.getElementById('waiting-text');

if (waitingText && !navigator.language.toLowerCase().startsWith('es')) {
    waitingText.textContent = 'Ready to cast';
}
