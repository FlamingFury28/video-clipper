const video = document.querySelector('#film');
const chapters = document.querySelectorAll('a[data-start]');
const chapterStarts = new Set(Array.from(chapters, link => link.dataset.start));

function followTimeInUrl() {
  const start = new URL(location.href).searchParams.get('t');
  if (chapterStarts.has(start)) video.currentTime = Number(start);
}

if (video.readyState >= 1) followTimeInUrl();
else video.addEventListener('loadedmetadata', followTimeInUrl, {once: true});

for (const link of chapters) {
  link.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (video.readyState < 1) return;
    event.preventDefault();
    history.pushState(null, '', link.href);
    followTimeInUrl();
    video.scrollIntoView({block: 'nearest'});
    video.focus();
    video.play().catch(() => { /* The native play control remains available. */ });
  });
}
window.addEventListener('popstate', followTimeInUrl);
