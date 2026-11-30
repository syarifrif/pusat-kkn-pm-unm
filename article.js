/* Berbagi artikel HTML mandiri; isi tulisan tetap dapat dibaca tanpa JavaScript. */
'use strict';

(() => {
  const articleNode = document.querySelector('[data-static-article]');
  if (!articleNode) return;
  const text = selector => document.querySelector(selector)?.textContent.trim() || '';
  const news = window.KKN_NEWS;
  const article = {
    title: text('#news-title'),
    summary: text('#news-summary'),
    date: document.querySelector('#news-byline time').dateTime,
    authorName: text('#news-author'),
    image: document.querySelector('#news-photo')?.getAttribute('src'),
    photoSourceName: text('#news-photo-credit'),
    paragraphs: Array.from(document.querySelectorAll('#news-paragraphs > p, #news-paragraphs > h2'), node => node.textContent.trim())
  };
  const address = new URL(window.location.href);
  address.search = '';
  address.hash = '';
  const url = address.href;
  const plainText = news.articleText(article, url);
  const status = document.querySelector('#share-status');
  document.querySelector('#news-link').value = url;
  document.querySelector('#news-copy-text').value = plainText;
  document.querySelector('#copyright-year').textContent = new Date().getFullYear();

  if (news.webUrl(url)) {
    document.querySelector('#share-whatsapp').href = 'https://wa.me/?text=' + encodeURIComponent(article.title + '\n' + url);
    document.querySelector('link[rel="canonical"]').href = url;
    document.querySelector('meta[property="og:url"]').content = url;
  } else {
    document.querySelector('#copy-news-link').hidden = true;
    document.querySelector('#share-whatsapp').hidden = true;
    status.textContent = 'Tautan dapat dibagikan setelah website diunggah ke hosting.';
  }

  async function copy(value, labelId, fieldId, message) {
    document.querySelector('#manual-copy').hidden = true;
    document.querySelector('#manual-text').hidden = true;
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error('Salin manual');
      await navigator.clipboard.writeText(value);
      status.textContent = message;
    } catch {
      document.querySelector(labelId).hidden = false;
      const field = document.querySelector(fieldId);
      field.focus();
      field.select();
      status.textContent = 'Salin teks yang dipilih menggunakan menu Salin atau Ctrl+C.';
    }
  }

  document.querySelector('#copy-news-link').addEventListener('click', () => {
    copy(url, '#manual-copy', '#news-link', 'Tautan artikel berhasil disalin.');
  });
  document.querySelector('#copy-news-text').addEventListener('click', () => {
    copy(plainText, '#manual-text', '#news-copy-text', 'Isi artikel dan kredit foto berhasil disalin.');
  });
})();
