'use strict';

(() => {
  const news = window.KKN_NEWS;
  const items = news.published(window.KKN_CONTENT.news);
  const id = new URLSearchParams(window.location.search).get('id');
  const article = items.find(item => item.id === id);
  document.querySelector('#copyright-year').textContent = new Date().getFullYear();

  if (article && news.path(article).startsWith('berita/')) {
    window.location.replace(new URL(news.path(article), window.location.href).href);
    return;
  }

  function node(tag, className, text) {
    const result = document.createElement(tag);
    if (className) result.className = className;
    if (text !== undefined) result.textContent = text;
    return result;
  }

  function reference(url, label) {
    const href = news.webUrl(url);
    if (!href) return null;
    const link = node('a', '', label + ' ↗');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }

  if (!article) {
    document.title = 'Berita belum tersedia | Pusat KKN-PM UNM';
    document.querySelector('#message-title').textContent = 'Berita belum tersedia.';
    document.querySelector('#message-description').textContent = 'Pilih berita dari daftar. Tautan ini mungkin tidak lengkap atau beritanya belum diterbitkan.';
    const robots = node('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.append(robots);
    return;
  }

  document.querySelector('#news-message').hidden = true;
  document.querySelector('#news-article').hidden = false;
  document.title = article.title + ' | Pusat KKN-PM UNM';
  document.querySelector('meta[name="description"]').content = article.summary || article.title;
  document.querySelector('#news-category').textContent = article.category;
  document.querySelector('#news-title').textContent = article.title;
  document.querySelector('#news-summary').textContent = article.summary;

  const byline = document.querySelector('#news-byline');
  const publication = node('p', '', 'Terbit: ');
  const time = node('time', '', news.formatDate(article.date));
  time.dateTime = article.date;
  publication.append(time);
  byline.append(publication);
  if (article.authorName) byline.append(node('p', '', 'Penulis: ' + article.authorName));
  if (news.validDate(article.eventDate)) {
    const event = node('p', '', 'Tanggal kegiatan: ');
    const date = node('time', '', news.formatDate(article.eventDate));
    date.dateTime = article.eventDate;
    event.append(date);
    byline.append(event);
  }
  if (article.location) byline.append(node('p', '', 'Lokasi: ' + article.location));

  if (article.image) {
    const image = document.querySelector('#news-photo');
    image.src = article.image;
    image.alt = article.imageAlt || article.title;
    document.querySelector('#news-caption').textContent = [
      article.imageCaption || article.imageAlt,
      article.photoSourceName ? 'Foto: ' + article.photoSourceName : ''
    ].filter(Boolean).join(' · ');
    document.querySelector('#news-figure').hidden = false;
  }

  document.querySelector('#news-paragraphs').replaceChildren(
    ...(article.paragraphs || []).map(text => node('p', '', text))
  );
  const references = [
    reference(article.source, article.sourceName || 'Rujukan berita'),
    reference(article.photoSource, article.photoSourceName ? 'Foto: ' + article.photoSourceName : 'Rujukan foto')
  ].filter(Boolean);
  if (references.length) {
    document.querySelector('#news-reference-links').append(...references);
    document.querySelector('#news-references').hidden = false;
  }

  // Alamat mengikuti lokasi website, termasuk subfolder GitHub Pages.
  const url = new URL(news.path(article), window.location.href).href;
  document.querySelector('#news-link').value = url;
  const plainText = news.articleText(article, url);
  document.querySelector('#news-copy-text').value = plainText;
  const share = document.querySelector('#share-whatsapp');
  if (['http:', 'https:'].includes(window.location.protocol)) {
    share.href = 'https://wa.me/?text=' + encodeURIComponent(article.title + '\n' + url);
    const canonical = node('link');
    canonical.rel = 'canonical';
    canonical.href = url;
    document.head.append(canonical);
  } else {
    share.hidden = true;
    document.querySelector('#copy-news-link').hidden = true;
    document.querySelector('#share-status').textContent = 'Tautan dapat dibagikan setelah website diunggah ke hosting.';
  }

  async function copyContent(value, manualId, fieldId, message) {
    const status = document.querySelector('#share-status');
    document.querySelector('#manual-copy').hidden = true;
    document.querySelector('#manual-text').hidden = true;
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error('Salin manual');
      await navigator.clipboard.writeText(value);
      status.textContent = message;
    } catch {
      document.querySelector(manualId).hidden = false;
      const input = document.querySelector(fieldId);
      input.focus();
      input.select();
      status.textContent = 'Salin teks yang dipilih menggunakan menu Salin atau Ctrl+C.';
    }
  }

  document.querySelector('#copy-news-link').addEventListener('click', () => {
    copyContent(url, '#manual-copy', '#news-link', 'Tautan berita berhasil disalin.');
  });
  document.querySelector('#copy-news-text').addEventListener('click', () => {
    copyContent(plainText, '#manual-text', '#news-copy-text', 'Isi berita dan kredit sumber berhasil disalin.');
  });

  const others = items.filter(item => item.id !== article.id).slice(0, 3);
  if (others.length) {
    document.querySelector('#related-news').hidden = false;
    document.querySelector('#related-news-list').replaceChildren(...others.map(item => {
      const link = node('a', 'related-news-item');
      link.href = news.path(item);
      link.append(node('span', '', item.category), node('h3', '', item.title), node('span', '', 'Baca berita →'));
      return link;
    }));
  }
})();
