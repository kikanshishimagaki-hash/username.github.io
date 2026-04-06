/* nav_footer.js — 共通ナビ・フッター挿入スクリプト */
(function() {
  const currentPage = location.pathname.split('/').pop() || 'index.html';

  const navHTML = `
<nav class="site-nav">
  <a href="index.html" class="nav-logo">
    <div class="nav-logo-mark">
      <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="7" height="7"/>
        <rect x="11" y="2" width="7" height="7"/>
        <rect x="2" y="11" width="7" height="7"/>
        <rect x="11" y="11" width="7" height="7" opacity="0.4"/>
      </svg>
    </div>
    <div>
      <span class="nav-logo-text">きかんし印刷</span>
      <span class="nav-logo-sub">Kikanshi Print Co., Ltd.</span>
    </div>
  </a>
  <ul class="nav-links">
    <li><a href="gaiyou.html" class="${currentPage==='gaiyou.html'?'active':''}">会社概要</a></li>
    <li><a href="gyoumu.html" class="${currentPage==='gyoumu.html'?'active':''}">事業内容</a></li>
    <li><a href="history.html" class="${currentPage==='history.html'?'active':''}">会社の歩み</a></li>
    <li><a href="saiyou.html" class="${currentPage==='saiyou.html'?'active':''}">採用情報</a></li>
    <li><a href="qanda.html" class="${currentPage==='qanda.html'?'active':''}">よくある質問</a></li>
  </ul>
  <a href="otoiawase.html" class="nav-cta">お問い合わせ</a>
</nav>`;

  const footerHTML = `
<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-top">
      <div class="footer-brand">
        <div class="name">きかんし印刷</div>
        <div class="tagline">
          1949年創業。北海道・手稲から、<br>
          印刷のすべてをワンストップでお届けします。
        </div>
        <div class="footer-address">
          <strong style="color:rgba(255,255,255,0.5)">本社工場</strong><br>
          〒006-0832 札幌市手稲区曙２条３丁目2-34<br>
          TEL：011-686-6141 / FAX：011-676-6684<br><br>
          <strong style="color:rgba(255,255,255,0.5)">米里工場</strong><br>
          〒003-0873 札幌市白石区米里３条２丁目5-3<br>
          TEL：011-879-5535 / FAX：011-871-3356
        </div>
      </div>
      <div class="footer-col">
        <div class="footer-col-title">Company</div>
        <ul>
          <li><a href="gaiyou.html">会社概要</a></li>
          <li><a href="history.html">会社の歩み</a></li>
          <li><a href="saiyou.html">採用情報</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <div class="footer-col-title">Services</div>
        <ul>
          <li><a href="gyoumu.html">印刷事業</a></li>
          <li><a href="gyoumu.html#dtp">DTP・デザイン</a></li>
          <li><a href="gyoumu.html#media">メディア事業</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <div class="footer-col-title">Support</div>
        <ul>
          <li><a href="qanda.html">よくある質問</a></li>
          <li><a href="otoiawase.html">お問い合わせ</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span class="footer-copy">© Kikanshi Print Co., Ltd. All Rights Reserved.</span>
      <span class="footer-badge">Est. 1949 · Sapporo, Hokkaido</span>
    </div>
  </div>
</footer>`;

  // Insert nav
  const navContainer = document.getElementById('nav-placeholder');
  if (navContainer) navContainer.outerHTML = navHTML;

  // Insert footer
  const footerContainer = document.getElementById('footer-placeholder');
  if (footerContainer) footerContainer.outerHTML = footerHTML;
})();
