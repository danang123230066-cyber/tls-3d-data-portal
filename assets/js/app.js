async function loadCatalog() {
  const path = location.pathname.includes('/pages/') ? '../data/catalog.json' : 'data/catalog.json';
  const list = document.getElementById('catalog-list');
  const downloads = document.getElementById('download-list');
  if (!list && !downloads) return;
  try {
    const response = await fetch(path);
    if (!response.ok) throw new Error('catalog.json tidak ditemukan');
    const catalog = await response.json();
    const render = (items, target, isDownload=false) => {
      if (!target) return;
      target.innerHTML = items.map(d => {
        const available = Boolean(d.downloadUrl);
        return `<article class="dataset-row">
          <div class="file-badge">${escapeHtml(d.format)}</div>
          <div class="dataset-main"><div class="dataset-title">${escapeHtml(d.name)}</div>
          <p>${escapeHtml(d.description)}</p><div class="dataset-meta"><span>ID: ${escapeHtml(d.id)}</span><span>${escapeHtml(d.size)}</span><span>${escapeHtml(d.status)}</span></div></div>
          <div class="dataset-action">${available ? `<a class="btn small primary" href="${safeUrl(d.downloadUrl)}" target="_blank" rel="noopener">Unduh ↗</a>` : '<span class="tag">Belum tersedia</span>'}</div>
        </article>`;
      }).join('') || '<p class="muted">Tidak ada dataset yang cocok.</p>';
    };
    render(catalog.datasets, list);
    render(catalog.datasets, downloads, true);
    const search = document.getElementById('search');
    const filter = document.getElementById('type-filter');
    const update = () => {
      const q = (search?.value || '').toLowerCase();
      const t = filter?.value || '';
      const filtered = catalog.datasets.filter(d => (!t || d.format === t) && (d.name+' '+d.format+' '+d.description).toLowerCase().includes(q));
      render(filtered, list);
    };
    search?.addEventListener('input', update);
    filter?.addEventListener('change', update);
  } catch (err) {
    if (list) list.innerHTML = '<p class="muted">Katalog gagal dimuat. Jalankan melalui web server lokal (misalnya VS Code Live Server), bukan file://.</p>';
    if (downloads) downloads.innerHTML = '<p class="muted">Katalog gagal dimuat. Jalankan melalui web server lokal.</p>';
  }
}
function escapeHtml(value='') { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function safeUrl(value='') {
  try { const u = new URL(value, location.href); return ['https:','http:'].includes(u.protocol) ? u.href : '#'; }
  catch { return '#'; }
}
loadCatalog();
