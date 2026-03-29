// ── 1. ヒーロースライドショー ──────────────
(function() {
  var slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;
  var current = 0;
  setInterval(function() {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 4000);
})();

// ── 2. 閉店カウントダウン ──────────────────
(function() {
  const closing = new Date('2026-06-30T23:59:59');
  const el = document.getElementById('days-remaining');
  if (!el) return;
  const diff = closing - new Date();
  if (diff > 0) {
    el.textContent = Math.floor(diff / 86400000);
  } else {
    const badge = el.closest('.closure-badge');
    if (badge) badge.innerHTML = '<span>閉店しました</span>';
  }
})();

// ── 2. FAQ アコーディオン ──────────────────
document.querySelectorAll('.faq-trigger').forEach(function(btn) {
  btn.addEventListener('click', function() {
    const item   = this.closest('.faq-item');
    const answer = item.querySelector('.faq-answer');
    const isOpen = item.classList.contains('active');

    // 全部閉じる
    document.querySelectorAll('.faq-item').forEach(function(el) {
      el.classList.remove('active');
      el.querySelector('.faq-answer').classList.remove('open');
    });

    // 開いていなければ開く
    if (!isOpen) {
      item.classList.add('active');
      answer.classList.add('open');
    }
  });
});

// ── 3. スクロール reveal ──────────────────
var io = new IntersectionObserver(function(entries) {
  entries.forEach(function(e) {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(function(el) { io.observe(el); });

// ── 4. スクロールでヘッダー影を強化 ──────────
var header = document.getElementById('site-header');
window.addEventListener('scroll', function() {
  header.classList.toggle('shadow-lg', window.scrollY > 8);
}, { passive: true });

// ── 5. アンカーリンクのオフセットスクロール ──
document.querySelectorAll('a[href^="#"]').forEach(function(a) {
  a.addEventListener('click', function(e) {
    var target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    var top = target.getBoundingClientRect().top + window.scrollY - 68;
    window.scrollTo({ top: top, behavior: 'smooth' });
  });
});

// ── 6. 言語切り替え ──────────────────────
function setLang(lang) {
  var html = document.documentElement;
  html.classList.remove('lang-ja', 'lang-en', 'lang-zh');
  html.classList.add('lang-' + lang);
  html.lang = lang === 'zh' ? 'zh-CN' : lang;
  localStorage.setItem('site-lang', lang);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 言語設定を復元
(function() {
  var saved = localStorage.getItem('site-lang');
  if (saved === 'en' || saved === 'zh') {
    var html = document.documentElement;
    html.classList.remove('lang-ja', 'lang-en', 'lang-zh');
    html.classList.add('lang-' + saved);
    html.lang = saved === 'zh' ? 'zh-CN' : saved;
  }
})();
