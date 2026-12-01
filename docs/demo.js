const film = document.querySelector('#film');
const start = document.querySelector('#start');
const end = document.querySelector('#end');
const preview = document.querySelector('#preview');
const download = document.querySelector('#download');
const duration = document.querySelector('#duration');
const selection = document.querySelector('#selection');
const statusText = document.querySelector('#status');
const italian = document.documentElement.lang === 'it';
const label = (english, it) => italian ? it : english;
const mediaBase = new URL('./media/', import.meta.url);

let footage;
let index;
let clipUrl;
let previewEnd = null;
let frameCallback = null;
let playAttempt = 0;

function stopPreview() {
  previewEnd = null;
  playAttempt += 1;
  if (frameCallback !== null) film.cancelVideoFrameCallback(frameCallback);
  frameCallback = null;
}

function checkPreview() {
  if (previewEnd === null) return;
  if (film.currentTime >= previewEnd) {
    const boundary = previewEnd;
    stopPreview();
    film.pause();
    film.currentTime = boundary;
  }
}

function onFrame() {
  frameCallback = null;
  checkPreview();
  if (previewEnd !== null && !film.paused) frameCallback = film.requestVideoFrameCallback(onFrame);
}

function buildClip(first, last) {
  // The bundled silent sample starts a keyframe and an MP4 fragment at each second.
  const chunks = [footage.subarray(0, index.parts[0][0])];
  for (let second = first; second < last; second++) {
    const [offset, sequenceOffset, timeOffset] = index.parts[second];
    const next = index.parts[second + 1]?.[0] ?? index.end;
    const fragment = footage.slice(offset, next);
    const header = new DataView(fragment.buffer);
    header.setUint32(sequenceOffset, second - first + 1);
    header.setBigUint64(timeOffset, BigInt((second - first) * index.timescale));
    chunks.push(fragment);
  }
  return new Blob(chunks, { type: 'video/mp4' });
}

function updateCut() {
  const first = Number(start.value), last = Number(end.value);
  for (const option of start.options) option.disabled = Number(option.value) >= last;
  for (const option of end.options) option.disabled = Number(option.value) <= first;
  duration.textContent = (last - first) + ' s';
  selection.style.left = (first * 5) + '%';
  selection.style.width = ((last - first) * 5) + '%';
  if (!footage) return;
  if (clipUrl) URL.revokeObjectURL(clipUrl);
  clipUrl = URL.createObjectURL(buildClip(first, last));
  download.download = 'video-clipper-' + first + 's-' + last + 's.mp4';
  download.href = clipUrl;
  download.removeAttribute('aria-disabled');
}

function changeSelection() {
  stopPreview();
  film.pause();
  film.currentTime = Number(start.value);
  updateCut();
}

start.addEventListener('change', changeSelection);
end.addEventListener('change', changeSelection);
download.addEventListener('click', () => {
  if (!clipUrl) return;
  const install = document.createElement('a');
  const url = new URL(document.querySelector('.install').href);
  url.searchParams.set('utm_content', (italian ? 'it' : 'en') + '-after-download');
  install.href = url.href;
  install.textContent = label('Cut your own web videos in Firefox ↗', 'Taglia i tuoi video web in Firefox ↗');
  statusText.replaceChildren(install);
});
film.addEventListener('timeupdate', checkPreview);
film.addEventListener('ended', stopPreview);
film.addEventListener('pause', () => { if (film.paused) stopPreview(); });
film.addEventListener('loadedmetadata', () => { preview.disabled = false; });
if (film.readyState >= 1) preview.disabled = false;
preview.addEventListener('click', async () => {
  stopPreview();
  const attempt = playAttempt;
  film.currentTime = Number(start.value);
  previewEnd = Number(end.value);
  try {
    await film.play();
    if (attempt === playAttempt && 'requestVideoFrameCallback' in film) {
      frameCallback = film.requestVideoFrameCallback(onFrame);
    }
  } catch {
    if (attempt !== playAttempt) return;
    stopPreview();
    statusText.textContent = label('Use the play button on the video to preview.', 'Usa il pulsante di riproduzione sul video per l’anteprima.');
  }
});

async function loadClipData() {
  try {
    const [metadata, media] = await Promise.all(['fragments.json', 'eclipse-fragments.mp4'].map(
      file => fetch(new URL(file, mediaBase))
    ));
    if (!metadata.ok || !media.ok) throw Error('Download unavailable');
    index = await metadata.json();
    const data = new Uint8Array(await media.arrayBuffer());
    if (data.length !== index.end || index.parts.length !== 20) throw Error('Incomplete sample');
    footage = data;
    updateCut();
  } catch {
    statusText.textContent = label('The sample could not be loaded. Reload to try again.', 'Il filmato non è stato caricato. Ricarica la pagina per riprovare.');
  }
}

updateCut();
loadClipData();
