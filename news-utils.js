/* Fungsi bersama untuk daftar dan halaman berita. Tidak membutuhkan server. */
'use strict';

window.KKN_NEWS = (() => {
  const timeZone = 'Asia/Makassar';

  function today() {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
      timeZone, year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date()).map(part => [part.type, part.value]));
    return parts.year + '-' + parts.month + '-' + parts.day;
  }

  function validDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsed = new Date(value + 'T12:00:00Z');
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
  }

  function published(items, date = today()) {
    return (items || []).filter(item => item.draft !== true && validDate(item.date) && item.date <= date)
      .sort((first, second) => second.date.localeCompare(first.date));
  }

  function path(item) {
    if (typeof item.page === 'string' && /^berita\/[a-z0-9-]+\.html$/.test(item.page)) return item.page;
    return 'berita.html?id=' + encodeURIComponent(item.id);
  }

  function formatDate(date) {
    if (!validDate(date)) return '';
    return new Intl.DateTimeFormat('id-ID', {
      timeZone, day: 'numeric', month: 'long', year: 'numeric'
    }).format(new Date(date + 'T12:00:00+08:00'));
  }

  function webUrl(value) {
    try {
      const url = new URL(value);
      return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
    } catch { return null; }
  }

  function articleText(article, url) {
    return [
      article.title,
      article.summary,
      'Publikasi: Pusat KKN-PM UNM',
      article.authorName ? 'Penulis: ' + article.authorName : '',
      'Terbit: ' + formatDate(article.date),
      validDate(article.eventDate) ? 'Tanggal kegiatan: ' + formatDate(article.eventDate) : '',
      article.location ? 'Lokasi: ' + article.location : '',
      ...(article.paragraphs || []),
      article.image && article.photoSourceName ? 'Foto: ' + article.photoSourceName : '',
      webUrl(article.source) ? 'Rujukan: ' + (article.sourceName || 'Sumber berita') + '\n' + webUrl(article.source) : '',
      article.image && webUrl(article.photoSource) ? 'Rujukan foto: ' + webUrl(article.photoSource) : '',
      webUrl(url) ? 'Tautan berita Pusat KKN-PM UNM: ' + url : ''
    ].filter(Boolean).join('\n\n');
  }

  return { today, validDate, published, path, formatDate, webUrl, articleText };
})();
