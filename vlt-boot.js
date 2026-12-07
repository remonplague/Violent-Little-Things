/* Violent Little Things - avvio (violentlittlethings.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   Si carica per primo dal riquadro "in cima": prepara i dati salvati, il tema e l'ingresso riservato:
   chi non ha un account vede solo il Parapetto, lo stretto ponte di pietra sopra la gola. */
(function () {
  /* I dati salvati nel browser prendono il prefisso "vlt:", cosi' non si mescolano con quelli
     di altri forum sulle pagine condivise di msg.forumfree.it */
  try {
    var P = /^(wg|al|olf)[-_]/, S = Storage.prototype;
    ['getItem', 'setItem', 'removeItem'].forEach(function (m) {
      var o = S[m];
      S[m] = function (k) {
        var a = [].slice.call(arguments);
        if (typeof k === 'string' && P.test(k)) a[0] = 'vlt:' + k;
        return o.apply(this, a);
      };
    });
  } catch (e) {}
  var H = document.documentElement;
  /* segnale per la base di emergenza in "Colori e stili": la grafica completa e' arrivata */
  H.classList.add('olf-skin', 'inc-skin', 'vlt-skin');
  /* tema: l'ombra (predefinito) o il fulmine */
  try { if (localStorage.getItem('wg-theme') === 'light') H.classList.add('wg-light'); } catch (e) {}
  /* ingresso riservato: chi non ha un account vede solo il Parapetto */
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add('al-locked');
  var Y = new Date().getFullYear() - 1400;
  var css = document.createElement('style');
  css.textContent =
    '#al-gate{display:none}' +
    'html.al-locked body>*:not(#al-gate){display:none!important}' +
    'html.al-locked body{overflow:hidden!important;padding:0!important;background:#09090b!important}' +
    'html.al-locked body::before,html.al-locked body::after{content:none!important}' +
    'html.al-locked #al-gate{display:block;position:fixed;inset:0;z-index:9;overflow:hidden;background:#09090b;font-family:"Crimson Pro",Georgia,serif;color:#efe9df}' +
    /* la gola: roccia, nebbia, il cielo grigio di pioggia */
    '#al-gate .pg-sky{position:absolute;inset:-4%;background:linear-gradient(180deg,rgba(9,9,11,.35),rgba(9,9,11,.15) 40%,rgba(9,9,11,.92) 100%),url("https://images.unsplash.com/photo-1581287139075-384b428d6481?w=2000&q=60&auto=format&fit=crop") center 40%/cover no-repeat;filter:grayscale(.55) brightness(.55) contrast(1.15) sepia(.15);animation:pg-drift 40s ease-in-out infinite alternate}' +
    '@keyframes pg-drift{from{transform:scale(1.02) translateX(-1%)}to{transform:scale(1.08) translateX(1%)}}' +
    '#al-gate .pg-glow{position:absolute;inset:0;background:radial-gradient(ellipse 60% 40% at 50% 100%,rgba(217,100,58,.22),transparent 70%),radial-gradient(ellipse 90% 70% at 50% 50%,transparent 40%,rgba(5,5,6,.85))}' +
    '#al-gate .pg-rain{position:absolute;inset:-20% -20%;background:repeating-linear-gradient(104deg,transparent 0 22px,rgba(220,225,235,.07) 22px 23px,transparent 23px 47px);animation:pg-rain .6s linear infinite;opacity:.8}' +
    '@keyframes pg-rain{to{transform:translate(-40px,120px)}}' +
    '#al-gate .pg-fog{position:absolute;left:-30%;right:-30%;height:46%;bottom:6%;background:radial-gradient(ellipse 40% 50% at 30% 60%,rgba(200,205,215,.16),transparent 70%),radial-gradient(ellipse 35% 45% at 70% 50%,rgba(200,205,215,.12),transparent 70%);filter:blur(6px);animation:pg-fog 26s ease-in-out infinite alternate}' +
    '@keyframes pg-fog{to{transform:translateX(12%)}}' +
    /* il Parapetto: una lama di pietra sospesa sul vuoto */
    '#al-gate .pg-ledge{position:absolute;left:-2%;right:-2%;top:71%;height:20px;background:linear-gradient(180deg,#5b5852 0,#3a3834 30%,#23221f 70%,#121110 100%);box-shadow:0 1px 0 rgba(255,255,255,.12) inset,0 30px 60px rgba(0,0,0,.8);clip-path:polygon(0 30%,8% 10%,22% 22%,37% 0,52% 18%,66% 6%,81% 20%,93% 4%,100% 26%,100% 100%,0 100%)}' +
    '#al-gate .pg-ledge::after{content:"";position:absolute;left:0;right:0;top:100%;height:60px;background:linear-gradient(180deg,rgba(18,17,16,.9),transparent);clip-path:polygon(0 0,100% 0,96% 40%,88% 10%,74% 60%,61% 15%,47% 70%,33% 20%,19% 55%,6% 18%)}' +
    '#al-gate .pg-walker{position:absolute;top:calc(71% - 21px);left:-30px;width:12px;height:24px;animation:pg-walk 46s linear infinite}' +
    '#al-gate .pg-walker svg{width:100%;height:100%;fill:#0b0b0c;animation:pg-sway 3s ease-in-out infinite}' +
    '@keyframes pg-walk{to{transform:translateX(calc(100vw + 60px))}}' +
    '@keyframes pg-sway{0%,100%{transform:rotate(-2deg)}40%{transform:rotate(3deg)}60%{transform:rotate(-4deg)}}' +
    /* il contenuto */
    '#al-gate .pg-box{position:absolute;left:50%;top:40%;z-index:3;width:min(560px,88vw);transform:translate(-50%,-50%);text-align:center;opacity:0;animation:pg-in 1.4s cubic-bezier(.2,.8,.2,1) .3s forwards}' +
    '@keyframes pg-in{from{opacity:0;transform:translate(-50%,-44%)}to{opacity:1;transform:translate(-50%,-50%)}}' +
    '#al-gate .pg-k{margin:0 0 14px;font:500 11px/1.4 "IBM Plex Mono","Courier New",monospace;letter-spacing:.2em;text-transform:uppercase;color:rgba(239,233,223,.72)}' +
    '#al-gate .pg-k b{color:#ff9a5c;font-weight:500}' +
    '#al-gate h1{margin:0;font:700 clamp(46px,8vw,86px)/.92 "Grenze Gotisch",Georgia,serif;color:#f6f1e8;text-shadow:0 4px 40px rgba(0,0,0,.85),0 0 60px rgba(217,100,58,.25)}' +
    '#al-gate .pg-s{margin:14px 0 0;font:600 13px/1 "Barlow Condensed","Arial Narrow",sans-serif;letter-spacing:.42em;text-transform:uppercase;color:#e2873a}' +
    '#al-gate p.pg-t{margin:22px auto 28px;max-width:460px;font:italic 400 19px/1.55 "Crimson Pro",Georgia,serif;color:rgba(239,233,223,.9);text-shadow:0 1px 12px rgba(0,0,0,.8)}' +
    '#al-gate .pg-act{display:flex;gap:12px;justify-content:center}' +
    '#al-gate a.pg-btn{flex:1;max-width:190px;display:inline-block;padding:15px 16px 14px;font:600 13px/1 "Barlow Condensed","Arial Narrow",sans-serif;letter-spacing:.26em;text-transform:uppercase;text-decoration:none;color:#efe9df;background:rgba(9,9,11,.55);border:1px solid rgba(239,233,223,.35);clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);transition:background .25s,color .25s}' +
    '#al-gate a.pg-btn.is-main{background:linear-gradient(180deg,#e8763f,#b6421f);border-color:#e8763f;color:#160b06}' +
    '#al-gate a.pg-btn:hover{background:#efe9df;color:#160b06}' +
    '#al-gate small.pg-f{display:block;margin-top:26px;font:400 10px/1.5 "IBM Plex Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:rgba(239,233,223,.5)}' +
    '@media (prefers-reduced-motion:reduce){#al-gate .pg-sky,#al-gate .pg-rain,#al-gate .pg-fog,#al-gate .pg-walker,#al-gate .pg-walker svg{animation:none}#al-gate .pg-box{animation:none;opacity:1}}';
  document.head.appendChild(css);
  var g = document.createElement('div');
  g.id = 'al-gate';
  g.innerHTML = '<div class="pg-sky"></div><div class="pg-glow"></div><div class="pg-fog"></div><div class="pg-rain"></div>' +
    '<div class="pg-ledge"></div><div class="pg-walker" aria-hidden="true"><svg viewBox="0 0 12 24"><circle cx="6" cy="3" r="2.4"/><path d="M3.6 6.5h4.8l1.2 7.5-1.8.4-.6 9.6H5.4L5 15.6 4 24H2.2l.9-10.1-1.4-.3z"/></svg></div>' +
    '<div class="pg-box"><p class="pg-k">Basgiath &middot; <b>' + Y + ' d.U.</b> &middot; Giorno della Coscrizione</p>' +
    '<h1>Violent Little Things</h1><p class="pg-s">Il Parapetto</p>' +
    '<p class="pg-t">Una lama di pietra larga un passo, la pioggia di traverso, la gola che aspetta sotto. Dall&rsquo;altra parte c&rsquo;&egrave; la Cittadella. Per attraversare basta un account: accedi, oppure registrati.</p>' +
    '<div class="pg-act"><a class="pg-btn is-main" href="/?act=Login">Accedi</a>' +
    '<a class="pg-btn" href="https://accounts.forumfree.it/?act=Reg&amp;cid=1089935">Registrati</a></div>' +
    '<small class="pg-f">gdr play by forum &middot; Fourth Wing &middot; personaggi originali</small></div>';
  b.appendChild(g);
})();
