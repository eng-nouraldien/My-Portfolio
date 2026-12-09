fetch('videos.json').then(r => r.json()).then(list => {
  const grid = document.getElementById('ht-grid');
  list.forEach(v => {
    const card = document.createElement('div');
    card.className = 'project-card ht-card';
    const wrap = document.createElement('div');
    wrap.className = 'ht-embed';
    const f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id);
    f.title = v.title;
    f.loading = 'lazy';
    f.allowFullscreen = true;
    f.allow = 'accelerometer; encrypted-media; picture-in-picture';
    wrap.appendChild(f);
    const h = document.createElement('h3');
    h.dir = 'auto';
    h.textContent = v.title;
    const d = document.createElement('p');
    d.className = 'ht-date';
    d.textContent = v.published;
    card.append(wrap, h, d);
    grid.appendChild(card);
  });
}).catch(() => {
  document.getElementById('ht-grid').textContent = 'Videos could not be loaded. Use the channel link above.';
});
