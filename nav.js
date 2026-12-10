/* Verity Architecture — site-wide menu.
   Adds a floating gold "Menu" button (bottom-right) that opens a panel with links to
   the storefront, merch, books, book reviews and promotions. Included on every page
   except the home page, which has its own header menu. */
(function () {
  if (window.__vaNav) return; window.__vaNav = true;

  var LINKS = [
    ['Shop', [
      ['/shop', 'Storefront — All Products', true],
      ['/shop#merch', 'Antique Gold Merch'],
      ['/paycheque-escape-kit', 'Paycheque Escape Kit'],
      ['/cart', 'Cart']
    ]],
    ['Our Books', [
      ['/financially-trapped-hub', 'Financially Trapped'],
      ['/portfolio-architect', 'The Portfolio Architecture'],
      ['/#books', 'All Books']
    ]],
    ['Readers & Authors', [
      ['/book-reviews', 'Book Reviews'],
      ['/book-promotions', 'Book Promotions']
    ]],
    ['More', [
      ['/', 'Home'],
      ['/search', 'Search']
    ]]
  ];

  var css = ''
    + '#vaMenuBtn{position:fixed;right:16px;bottom:18px;z-index:99990;display:inline-flex;align-items:center;gap:9px;'
    + 'padding:12px 18px;border-radius:999px;border:1px solid #C9A84C;background:rgba(18,22,44,.96);color:#C9A84C;'
    + 'font:bold 14px/1 Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;'
    + 'box-shadow:0 6px 22px rgba(0,0,0,.45);-webkit-tap-highlight-color:transparent;}'
    + '#vaMenuBtn .b{display:inline-block;width:18px;height:12px;position:relative}'
    + '#vaMenuBtn .b i{position:absolute;left:0;right:0;height:2px;background:#C9A84C;border-radius:2px;transition:transform .2s,opacity .2s}'
    + '#vaMenuBtn .b i:nth-child(1){top:0}#vaMenuBtn .b i:nth-child(2){top:5px}#vaMenuBtn .b i:nth-child(3){top:10px}'
    + '.va-open #vaMenuBtn .b i:nth-child(1){transform:translateY(5px) rotate(45deg)}'
    + '.va-open #vaMenuBtn .b i:nth-child(2){opacity:0}'
    + '.va-open #vaMenuBtn .b i:nth-child(3){transform:translateY(-5px) rotate(-45deg)}'
    + '#vaMenuShade{position:fixed;inset:0;z-index:99988;background:rgba(5,6,15,.55);opacity:0;pointer-events:none;transition:opacity .2s}'
    + '.va-open #vaMenuShade{opacity:1;pointer-events:auto}'
    + '#vaMenuPanel{position:fixed;right:12px;bottom:76px;z-index:99989;width:320px;max-width:calc(100vw - 24px);'
    + 'max-height:calc(100vh - 100px);overflow-y:auto;background:#16142a;border:1px solid rgba(201,168,76,.45);border-radius:14px;'
    + 'box-shadow:0 18px 40px rgba(0,0,0,.55);padding:6px 0 10px;transform:translateY(12px);opacity:0;pointer-events:none;'
    + 'transition:transform .2s,opacity .2s}'
    + '.va-open #vaMenuPanel{transform:none;opacity:1;pointer-events:auto}'
    + '#vaMenuPanel .h{font:11px Arial,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#C9A84C;padding:14px 20px 6px}'
    + '#vaMenuPanel,#vaMenuPanel *{box-sizing:border-box;text-align:left;text-transform:none;letter-spacing:normal;float:none;margin:0}'
    + '#vaMenuPanel .h{text-transform:uppercase;letter-spacing:.22em}'
    + '#vaMenuPanel a{display:block !important;width:auto;padding:12px 20px;font:15px Arial,sans-serif;font-weight:normal;color:#e6e0d0;text-decoration:none;background:none;'
    + 'border-bottom:1px solid rgba(255,255,255,.05)}'
    + '#vaMenuPanel a:hover,#vaMenuPanel a:active{background:rgba(201,168,76,.12);color:#C9A84C}'
    + '#vaMenuPanel a.g{color:#C9A84C;font-weight:bold}'
    + '#vaMenuPanel a.m{font-size:13px;color:#C9A84C;border:none;padding-top:14px}'
    + '.va-left #vaMenuBtn{right:auto;left:16px}.va-left #vaMenuPanel{right:auto;left:12px}'
    + '@media print{#vaMenuBtn,#vaMenuPanel,#vaMenuShade{display:none}}';

  function build() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var html = '';
    LINKS.forEach(function (g) {
      html += '<div class="h">' + g[0].replace('&', '&amp;') + '</div>';
      g[1].forEach(function (l) { html += '<a href="' + l[0] + '"' + (l[2] ? ' class="g"' : '') + '>' + l[1] + '</a>'; });
    });
    html += '<a class="m" href="mailto:Support@VerityArchitect.com">Support@VerityArchitect.com</a>';

    var shade = document.createElement('div'); shade.id = 'vaMenuShade';
    var panel = document.createElement('div'); panel.setAttribute('role', 'navigation'); panel.id = 'vaMenuPanel'; panel.setAttribute('aria-label', 'Site menu');
    panel.innerHTML = html;
    var btn = document.createElement('button'); btn.id = 'vaMenuBtn'; btn.type = 'button';
    btn.setAttribute('aria-controls', 'vaMenuPanel'); btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span class="b"><i></i><i></i><i></i></span>Menu';
    document.body.appendChild(shade); document.body.appendChild(panel); document.body.appendChild(btn);

    var root = document.documentElement;
    // Pages with their own bottom-right floating box (running totals) get the menu on the left.
    if (document.getElementById('pocFloat') || document.getElementById('totalFloat') || document.querySelector('script[src*="store.js"]')) root.classList.add('va-left');
    function set(o) { root.classList.toggle('va-open', o); btn.setAttribute('aria-expanded', o); }
    btn.addEventListener('click', function () { set(!root.classList.contains('va-open')); });
    shade.addEventListener('click', function () { set(false); });
    panel.addEventListener('click', function (e) { if (e.target.tagName === 'A') set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
