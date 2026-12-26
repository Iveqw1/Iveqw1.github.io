/* 강한의 보안·정책 아카이브 — main.js
   - 라이트/다크 테마 전환 (저장값 없으면 OS 설정을 따름)
   - 아카이브 태그 필터 (data-tags는 "|"로 구분해 "AI 보안"처럼 띄어쓰기 있는 태그도 매칭)
   - 글 상세 목차 접이식 (데스크톱 ≥768px 열림, 모바일 <768px 접힘)
*/
(function () {
  var root = document.documentElement;

  function currentTheme() {
    var t = root.getAttribute('data-theme');
    if (t === 'dark' || t === 'light') return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  var toggles = document.querySelectorAll('[data-theme-toggle]');

  function renderToggles() {
    var dark = currentTheme() === 'dark';
    Array.prototype.forEach.call(toggles, function (btn) {
      btn.setAttribute('aria-label', dark ? '라이트 모드로 전환' : '다크 모드로 전환');
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    });
  }

  Array.prototype.forEach.call(toggles, function (btn) {
    btn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
      renderToggles();
    });
  });

  renderToggles();

  /* 태그 필터 (index.html) */
  var filters = document.querySelectorAll('[data-filter]');
  if (filters.length) {
    var cards = document.querySelectorAll('[data-tags]');
    var empty = document.querySelector('.empty');

    Array.prototype.forEach.call(filters, function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        Array.prototype.forEach.call(filters, function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        var shown = 0;
        Array.prototype.forEach.call(cards, function (card) {
          var tags = (card.getAttribute('data-tags') || '')
            .split('|')
            .map(function (t) { return t.trim(); })
            .filter(Boolean);
          var ok = f === 'all' || tags.indexOf(f) !== -1;
          card.hidden = !ok;
          if (ok) shown++;
        });
        if (empty) empty.hidden = shown !== 0;
      });
    });
  }

  /* 접이식 목차 (details.toc) — 데스크톱에서는 열림, 모바일에서는 접힘 */
  var tocs = document.querySelectorAll('details.toc');
  if (tocs.length) {
    var desktop = window.matchMedia('(min-width: 768px)');
    var syncTocs = function () {
      Array.prototype.forEach.call(tocs, function (d) {
        d.open = desktop.matches;
      });
    };
    syncTocs();
    if (desktop.addEventListener) {
      desktop.addEventListener('change', syncTocs);
    } else if (desktop.addListener) {
      desktop.addListener(syncTocs);
    }
    Array.prototype.forEach.call(tocs, function (d) {
      Array.prototype.forEach.call(d.querySelectorAll('a[href^="#"]'), function (a) {
        a.addEventListener('click', function () {
          if (!desktop.matches) d.open = false;
        });
      });
    });
  }
})();
