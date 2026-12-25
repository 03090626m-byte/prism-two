/* NOEL NIGHT v1.0 · 星河圣诞夜 6合1 独立扩展终端 | 原创作者：阿玥玥（禁二传二改/拆包商用） */
(function(){
  if(window.__NOEL_V1_LOADED__) return;
  window.__NOEL_V1_LOADED__ = true;

  var CFG = window.NOEL_DATA || window.PRISM_DATA || {};
  var charName = CFG.charName || "他";
  var userName = CFG.userName || "你";
  var dateLabel = CFG.dateLabel || "12.25 飘雪中";

  function esc(s){
    return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }

  var CSS = [
    ":root{--bg:#060b14;--card:rgba(13,21,35,0.9);--card2:rgba(21,32,52,0.92);--border:rgba(253,224,71,0.17);--red:#dc2626;--gold:#f59e0b;--gold2:#fef08a;--pine:#10b981;--text:#f8f5ef;--muted:#98a8bc;--fire-glow:rgba(245,158,11,0.14);}",
    "*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}",
    "html,body{margin:0;padding:0;background:var(--bg);color:var(--text);font-family:-apple-system,BlinkMacSystemFont,'PingFang SC','Helvetica Neue',sans-serif;font-size:13px;line-height:1.5;}",
    ".n-app{max-width:470px;margin:0 auto;min-height:100vh;padding-bottom:26px;position:relative;background:radial-gradient(circle at 50% 0%,var(--fire-glow),transparent 46%),radial-gradient(circle at 86% 65%,rgba(16,185,129,0.1),transparent 46%),var(--bg);transition:background .5s ease;}",
    ".n-snow{position:fixed;inset:0;pointer-events:none;z-index:45;overflow:hidden;}",
    ".n-flk{position:absolute;top:-12px;color:rgba(255,255,255,0.75);user-select:none;animation:nsf linear infinite;}",
    "@keyframes nsf{0%{transform:translateY(-10px) translateX(0);opacity:0;}12%{opacity:.82;}88%{opacity:.68;}100%{transform:translateY(102vh) translateX(20px);opacity:0;}}",
    ".n-lights{display:flex;justify-content:space-around;padding:0 10px 4px;background:rgba(5,9,17,0.9);position:relative;}",
    ".n-lights::before{content:'';position:absolute;top:2px;left:0;right:0;height:1.5px;background:rgba(255,255,255,0.14);}",
    ".n-b{width:6.5px;height:9px;border-radius:50% 50% 60% 60%;margin-top:2px;animation:ntw 1.6s infinite alternate;}",
    ".n-b:nth-child(4n+1){background:#ef4444;box-shadow:0 0 8px #ef4444;}.n-b:nth-child(4n+2){background:#fbbf24;box-shadow:0 0 8px #fbbf24;animation-delay:.4s;}.n-b:nth-child(4n+3){background:#10b981;box-shadow:0 0 8px #10b981;animation-delay:.8s;}.n-b:nth-child(4n+4){background:#fef08a;box-shadow:0 0 8px #fef08a;animation-delay:1.2s;}",
    "@keyframes ntw{0%{opacity:.35;}100%{opacity:1;}}",
    ".n-hdr{display:flex;justify-content:space-between;align-items:center;gap:6px;padding:8px 12px;border-bottom:1px solid var(--border);background:rgba(7,12,22,0.9);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);position:sticky;top:0;z-index:35;}",
    ".n-ht{font-weight:800;font-size:13.5px;color:var(--gold2);letter-spacing:.4px;}",
    ".n-hs{font-size:10px;color:var(--muted);display:block;margin-top:-1px;max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}",
    ".n-hr{display:flex;align-items:center;gap:5px;}",
    ".n-mico{padding:4px 7px;border-radius:99px;border:1px solid var(--border);background:rgba(255,255,255,0.05);color:var(--text);font-size:11px;cursor:pointer;}",
    ".n-mrec{display:inline-flex;align-items:center;gap:4px;padding:4px 8.5px;border-radius:99px;border:1px solid rgba(253,224,71,0.42);background:rgba(185,28,28,0.28);color:#fef08a;font-size:11px;font-weight:700;cursor:pointer;}",
    ".n-rbg{min-width:15px;height:15px;line-height:15px;text-align:center;border-radius:99px;background:#ef4444;color:#fff;font-size:9.5px;padding:0 4px;display:none;}",
    ".n-rbg.show{display:inline-block;}",
    ".n-nav{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;padding:9px 11px 5px;}",
    ".n-nbtn{padding:6.5px 1px;border-radius:10px;border:1px solid var(--border);background:var(--card);color:var(--muted);font-size:10px;font-weight:700;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;transition:all .2s;}",
    ".n-nbtn .ic{font-size:14.5px;}",
    ".n-nbtn.active{background:linear-gradient(155deg,rgba(185,28,28,0.52),rgba(127,29,29,0.62));border-color:rgba(253,224,71,0.68);color:#fff;box-shadow:0 3px 12px rgba(220,38,38,0.3);}",
    ".n-card{margin:6px 11px 10px;padding:12px;border-radius:15px;background:var(--card);border:1px solid var(--border);}",
    ".n-hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:6px;}",
    ".n-t{font-weight:800;font-size:12.6px;color:var(--gold2);}",
    ".n-s{font-size:10.3px;color:var(--muted);}",
    ".n-lbl{font-size:10.5px;color:var(--muted);margin:8px 0 5px;display:block;font-weight:600;}",
    ".n-row{display:flex;gap:6px;flex-wrap:wrap;}",
    ".n-btn{flex:1;padding:7.5px 8px;border-radius:9px;border:1px solid var(--border);background:var(--card2);color:#fff;font-size:11.2px;font-weight:600;cursor:pointer;text-align:center;transition:transform .12s;}",
    ".n-btn:active{transform:scale(.96);}",
    ".n-btn.red{background:linear-gradient(135deg,#dc2626,#991b1b);border-color:rgba(254,202,202,0.45);}",
    ".n-btn.gold{background:rgba(245,158,11,0.24);border-color:rgba(251,191,36,0.58);color:#fef08a;}",
    ".n-btn.pine{background:rgba(16,185,129,0.2);border-color:rgba(52,211,153,0.48);color:#d1fae5;}",
    ".n-irow{display:flex;gap:6px;margin-top:8px;}",
    ".n-inp{flex:1;background:rgba(0,0,0,0.4);border:1px solid var(--border);border-radius:9px;padding:7.5px 10px;color:#fff;font-size:12px;outline:none;}",
    ".n-inp:focus{border-color:var(--gold);}",
    ".n-pill{padding:5px 9px;border-radius:99px;font-size:11px;cursor:pointer;background:var(--card2);border:1px solid var(--border);color:#cbd5e1;transition:all .15s;}",
    ".n-pill.on{background:rgba(245,158,11,0.28);border-color:#fbbf24;color:#fff;font-weight:600;}",
    ".n-pill.spicy{border-color:rgba(248,113,113,0.4);color:#fecaca;}",
    ".n-pill.spicy.on{background:rgba(220,38,38,0.36);border-color:#f87171;color:#fff;}",
    ".n-tstage{position:relative;width:100%;height:370px;border-radius:16px;overflow:hidden;background:radial-gradient(circle at 50% 35%,#11223d 0%,#070e1c 62%,#03060c 100%);border:1.5px solid rgba(253,224,71,0.34);box-shadow:inset 0 0 42px rgba(0,0,0,0.72),0 10px 30px rgba(0,0,0,0.55);touch-action:none;user-select:none;margin-bottom:10px;}",
    ".n-tstage canvas,.n-fwbox canvas{position:absolute;inset:0;width:100%;height:100%;display:block;}",
    ".n-thud{position:absolute;top:9px;left:10px;right:10px;z-index:6;display:flex;justify-content:space-between;align-items:center;pointer-events:none;}",
    ".n-tbadge{font-size:10px;font-weight:700;color:#fef08a;letter-spacing:.6px;background:rgba(6,11,20,0.62);border:1px solid rgba(253,224,71,0.32);padding:3px 8px;border-radius:99px;backdrop-filter:blur(6px);}",
    ".n-twish{position:absolute;bottom:34px;left:50%;transform:translateX(-50%);z-index:6;background:linear-gradient(90deg,rgba(153,27,27,0.88),rgba(180,83,9,0.88));border:1px solid rgba(254,240,138,0.65);color:#fef9c3;padding:4px 12px;border-radius:99px;font-size:11px;font-weight:600;box-shadow:0 4px 16px rgba(0,0,0,0.5);max-width:88%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:none;pointer-events:none;}",
    ".n-twish.show{display:block;}",
    ".n-ttip{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);z-index:6;font-size:10.2px;color:rgba(254,240,138,0.85);background:rgba(0,0,0,0.48);padding:2px 10px;border-radius:99px;white-space:nowrap;pointer-events:none;}",
    ".n-sbox{display:none;margin-top:8px;padding:9px 10px;border-radius:11px;background:linear-gradient(135deg,rgba(185,28,28,0.22),rgba(245,158,11,0.16));border:1px dashed rgba(253,224,71,0.55);color:#fef3c7;font-size:11.4px;line-height:1.55;}",
    ".n-sbox.show{display:block;animation:npop .25s ease;}",
    "@keyframes npop{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:none;}}",
    ".n-fwbox{position:relative;width:100%;height:200px;border-radius:13px;overflow:hidden;background:linear-gradient(180deg,#040916 0%,#0d1c36 72%,#192136 100%);border:1.5px solid rgba(253,224,71,0.28);touch-action:none;user-select:none;}",
    ".n-bag{padding:7px 10px;border-radius:10px;background:rgba(245,158,11,0.1);border:1px dashed rgba(253,224,71,0.35);font-size:11px;color:#fef3c7;margin-bottom:9px;}",
    ".n-stall{padding:10px;border-radius:12px;background:var(--card2);border:1px solid var(--border);margin-bottom:8px;}",
    ".n-stall:last-child{margin-bottom:0;}",
    ".n-stsec{font-size:10.6px;color:#fecaca;background:rgba(220,38,38,0.13);border:1px dashed rgba(248,113,113,0.4);border-radius:7px;padding:5px 8px;margin-bottom:7px;}",
    ".n-strip{padding:11px;border-radius:13px;border:2px solid #fde68a;margin-bottom:10px;position:relative;overflow:hidden;transition:background .35s;background:linear-gradient(180deg,#991b1b,#7f1d1d);}",
    ".n-strip.gold-f{background:linear-gradient(180deg,#1d1711,#0e0c0a);border-color:#fbbf24;}",
    ".n-strip.pine-f{background:linear-gradient(180deg,#065f46,#064e3b);border-color:#a7f3d0;}",
    ".n-strip.cream-f{background:linear-gradient(180deg,#f5efe3,#e8decb);border-color:#d97706;color:#2b1d19;}",
    ".n-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:8;}",
    ".n-flash.pop{animation:nfp .45s ease-out;}",
    "@keyframes nfp{0%{opacity:.95;}100%{opacity:0;}}",
    ".n-sgrid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px;}",
    ".n-scell{background:rgba(10,10,14,0.86);border-radius:8px;padding:9px 7px;min-height:70px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;border:1px dashed rgba(253,224,71,0.34);font-size:11px;color:#fef9c3;cursor:pointer;position:relative;}",
    ".n-strip.cream-f .n-ssign,.n-strip.cream-f .n-smeta{color:#7c2d12!important;}",
    ".n-ggrid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-bottom:9px;}",
    ".n-gcard{padding:9px 5px;border-radius:11px;border:1.5px solid var(--border);background:var(--card2);text-align:center;cursor:pointer;transition:all .18s;}",
    ".n-gcard.sel{border-color:#fde047;background:rgba(153,27,27,0.3);box-shadow:0 0 14px rgba(253,224,71,0.22);}",
    ".n-gcard.opened{opacity:.76;border-style:dashed;}",
    ".n-gcard.shaking{animation:nshk .42s ease-in-out;}",
    "@keyframes nshk{0%,100%{transform:rotate(0);}20%{transform:rotate(-8deg) scale(1.04);}40%{transform:rotate(8deg);}60%{transform:rotate(-6deg);}80%{transform:rotate(5deg);}}",
    ".n-clue{padding:9px 10px;border-radius:10px;background:rgba(245,158,11,0.1);border:1px solid rgba(253,224,71,0.34);color:#fef3c7;font-size:11.4px;line-height:1.55;min-height:52px;margin-bottom:8px;}",
    ".n-fp{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 11px;border-radius:12px;margin-bottom:10px;background:linear-gradient(90deg,rgba(234,88,12,0.28),rgba(153,27,27,0.25));border:1px solid rgba(251,146,60,0.45);}",
    ".n-roast{padding:10px;border-radius:12px;background:rgba(251,146,60,0.09);border:1px solid rgba(251,146,60,0.32);margin-bottom:10px;}",
    ".n-rtrk{height:12px;border-radius:99px;background:linear-gradient(90deg,#e2e8f0 0%,#fde68a 45%,#d97706 72%,#451a03 100%);position:relative;margin:8px 0;overflow:hidden;border:1px solid rgba(255,255,255,0.2);}",
    ".n-rcur{position:absolute;top:0;bottom:0;width:6px;background:#fff;box-shadow:0 0 8px #fff;left:0%;transition:left .08s linear;}",
    ".n-wpot{padding:10px;border-radius:12px;background:linear-gradient(155deg,rgba(153,27,27,0.32),rgba(69,10,10,0.45));border:1px solid rgba(251,146,60,0.38);margin-bottom:9px;}",
    ".n-bbar{height:6px;border-radius:99px;background:rgba(255,255,255,0.12);overflow:hidden;margin-top:7px;}",
    ".n-bfill{height:100%;width:0%;background:linear-gradient(90deg,#f59e0b,#ef4444);transition:width .2s;}",
    ".n-agrid{display:grid;grid-template-columns:1fr 1fr;gap:7px;}",
    ".n-abtn{text-align:left;padding:8.5px;border-radius:10px;border:1px solid var(--border);background:var(--card2);color:#fff;cursor:pointer;}",
    ".n-abtn:active{transform:scale(.97);border-color:var(--gold);}",
    ".n-gacha{border-radius:14px;padding:14px 12px;text-align:center;background:linear-gradient(170deg,#7f1d1d 0%,#450a0a 58%,#1e080c 100%);border:2px solid rgba(253,224,71,0.45);box-shadow:inset 0 0 24px rgba(0,0,0,0.5);}",
    ".n-dome{height:106px;border-radius:56px 56px 14px 14px;margin:0 auto 10px;max-width:235px;background:radial-gradient(circle at 35% 28%,rgba(255,255,255,0.24),rgba(15,23,42,0.55));border:2px solid rgba(255,255,255,0.22);display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:5px;padding:9px;overflow:hidden;}",
    ".n-cap{width:26px;height:26px;border-radius:50%;border:1.5px solid rgba(255,255,255,0.45);box-shadow:inset -4px -4px 7px rgba(0,0,0,0.35);}",
    ".n-gacha.rolling .n-cap{animation:nbcap .34s infinite alternate;}",
    "@keyframes nbcap{0%{transform:translateY(0) rotate(0);}100%{transform:translateY(-20px) rotate(120deg);}}",
    ".n-knob{width:52px;height:52px;border-radius:50%;border:3px solid #fef08a;background:radial-gradient(circle,#fbbf24,#b45309);color:#450a0a;font-weight:900;font-size:11px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,0.5);transition:transform .45s ease;}",
    ".n-knob.spin{transform:rotate(360deg) scale(.92);}",
    ".n-gres{margin-top:10px;padding:10px;border-radius:11px;text-align:left;display:none;background:rgba(8,14,24,0.92);border:1px solid rgba(253,224,71,0.45);}",
    ".n-gres.show{display:block;animation:npop .25s ease;}",
    ".n-mask{display:none;position:fixed;inset:0;background:rgba(0,0,0,0.78);z-index:65;align-items:center;justify-content:center;padding:18px;}",
    ".n-mask.show{display:flex;}",
    ".n-tkt{width:100%;max-width:385px;background:#fffbf2;color:#2b1d19;border-radius:16px;padding:15px;border:2px solid #d97706;box-shadow:0 18px 46px rgba(0,0,0,0.65);}",
    ".n-tpre{white-space:pre-wrap;font-size:12px;line-height:1.65;color:#3b2822;background:#f6ede0;padding:10px 11px;border-radius:10px;margin:10px 0 12px;font-family:inherit;max-height:46vh;overflow-y:auto;}",
    ".n-tcopy{flex:1;padding:9.5px;border-radius:9px;border:none;background:#b91c1c;color:#fff;font-weight:700;font-size:12.2px;cursor:pointer;}",
    ".n-tcls{padding:9.5px 13px;border-radius:9px;border:1px solid #d6c5b3;background:transparent;color:#5c433a;font-weight:600;cursor:pointer;}",
    ".n-toast{position:fixed;top:60px;left:50%;transform:translateX(-50%);z-index:75;background:rgba(153,27,27,0.96);color:#fef08a;padding:6px 13px;border-radius:99px;font-size:11.2px;font-weight:600;border:1px solid rgba(253,224,71,0.45);opacity:0;pointer-events:none;transition:all .24s;white-space:nowrap;max-width:90%;overflow:hidden;text-overflow:ellipsis;}",
    ".n-toast.show{opacity:1;top:68px;}"
  ].join("\n");

  var stEl = document.createElement("style");
  stEl.textContent = CSS;
  document.head.appendChild(stEl);

  var treeSecretTxt = CFG.treeSecret || ("全广场的人都在看树顶的星星，只有我想偷偷把" + userName + "写进明年的每一个冬天。");
  var stockingPeekTxt = CFG.stockingPeek || "摸到一个沉甸甸的小丝绒盒和折叠字条，是熟悉的手写字迹：「不许提前偷看，抓到今晚罚亲三下。」";

  var root = document.getElementById("noel-root") || document.getElementById("prism-root") || document.body;
  root.innerHTML =
    '<div class="n-snow" id="n-snow"></div><div class="n-toast" id="n-toast"></div>' +
    '<div class="n-app">' +
      '<div class="n-lights" id="n-lights"></div>' +
      '<div class="n-hdr">' +
        '<div><span class="n-ht">🎄 NOEL NIGHT · 星河圣诞夜</span><span class="n-hs" id="n-bgmLine">🎵 All I Want For Christmas · ' + esc(dateLabel) + '</span></div>' +
        '<div class="n-hr"><button class="n-mico" id="n-bgmBtn">🎵</button><button class="n-mico" id="n-snowBtn">❄️</button><button class="n-mrec" id="n-openTkt">🧾 回执 <span class="n-rbg" id="n-rbg">0</span></button></div>' +
      '</div>' +
      '<div class="n-nav" id="n-nav">' +
        '<button class="n-nbtn active" data-p="tree"><span class="ic">🎄</span>圣诞树</button>' +
        '<button class="n-nbtn" data-p="market"><span class="ic">🎆</span>烟花街</button>' +
        '<button class="n-nbtn" data-p="photo"><span class="ic">📸</span>四格亭</button>' +
        '<button class="n-nbtn" data-p="gift"><span class="ic">📦</span>摇盲盒</button>' +
        '<button class="n-nbtn" data-p="cabin"><span class="ic">🍷</span>壁炉酒</button>' +
        '<button class="n-nbtn" data-p="gacha"><span class="ic">🎰</span>扭蛋机</button>' +
      '</div>' +

      /* 0. 3D 星河圣诞树 */
      '<div id="np-tree"><div class="n-card">' +
        '<div class="n-hd"><span class="n-t">🎄 极光星尘 · 3D 互动圣诞树</span><span class="n-s">左右滑动 360° 赏树</span></div>' +
        '<div class="n-tstage" id="n-tstage"><canvas id="n-tcv"></canvas>' +
          '<div class="n-thud"><span class="n-tbadge" id="n-ttb">✨ 皇家松绿鎏金</span><span class="n-tbadge" id="n-tob">🎀 已挂饰 0 件</span></div>' +
          '<div class="n-twish" id="n-twish"></div><div class="n-ttip">☝️ 左右滑动旋转 · 点亮星河树顶绽放星尘</div>' +
        '</div>' +
        '<div class="n-row" style="margin-bottom:8px;" id="n-tthemes">' +
          '<button class="n-pill on" data-tt="royal">🌲 松绿鎏金</button><button class="n-pill" data-tt="ruby">🌹 绯红丝绒</button>' +
          '<button class="n-pill" data-tt="aurora">❄️ 冰雪极光</button><button class="n-pill" data-tt="rose">🌸 香槟玫瑰金</button>' +
        '</div>' +
        '<div class="n-row" style="margin-bottom:8px;">' +
          '<button class="n-btn red" id="n-ignite">✨ 牵手倒数 · 点亮星河！</button>' +
          '<button class="n-btn gold" id="n-backsec">👀 绕去背面看' + esc(charName) + '偷挂的</button>' +
        '</div>' +
        '<div class="n-sbox" id="n-sbox"><b>✨ 你把圣诞树转到背面，发现深处藏着一颗被' + esc(charName) + '系得极稳的鎏金玻璃星：</b><br>「' + esc(treeSecretTxt) + '」</div>' +
        '<span class="n-lbl">🎀 亲手往树上挂 3D 发光饰品（会绕树立体旋转）</span><div class="n-row" id="n-orns"></div>' +
        '<div class="n-irow"><input class="n-inp" id="n-twinp" placeholder="写一张树顶星光心愿铭牌挂上去..." /><button class="n-btn pine" id="n-twbtn" style="flex:0 0 74px;">挂上树</button></div>' +
      '</div></div>' +

      /* 1. 烟花 + 6大集市摊位 */
      '<div id="np-market" style="display:none;">' +
        '<div class="n-card"><div class="n-hd"><span class="n-t">🎆 圣诞雪夜空 · 点屏放烟花</span><span class="n-s">已放 <b id="n-fwc">0</b> 发</span></div>' +
          '<div class="n-fwbox" id="n-fwbox"><canvas id="n-fwcv"></canvas><div class="n-ttip">✨ 戳夜空任意位置发射烟花</div></div>' +
          '<div class="n-row" style="margin-top:8px;"><button class="n-btn red" id="n-fwshow">🔔 零点满屏齐放</button><button class="n-btn gold" id="n-fwht">❤️ 爱心烟花</button></div>' +
          '<div class="n-irow"><input class="n-inp" id="n-fwwi" placeholder="趁烟花炸开的一秒，许个圣诞愿望..." /><button class="n-btn pine" id="n-fwwb" style="flex:0 0 66px;">许愿</button></div>' +
        '</div>' +
        '<div class="n-card"><div class="n-hd"><span class="n-t">🎪 漫步圣诞雪夜集市（6大摊位）</span><span class="n-s">买小物 / 抓包' + esc(charName) + '小动作</span></div>' +
          '<div class="n-bag" id="n-bag">🛍️ 双人圣诞提袋：还是空的，快拉' + esc(charName) + '逛逛吧～</div><div id="n-stalls"></div>' +
          '<span class="n-lbl">❄️ 雪夜街头小互动</span><div class="n-row" id="n-streets"></div>' +
        '</div>' +
      '</div>' +

      /* 2. 圣诞四格拍立得 */
      '<div id="np-photo" style="display:none;"><div class="n-card">' +
        '<div class="n-hd"><span class="n-t">📸 拉帘圣诞四格拍立得亭</span><span class="n-s">点已填格子可删掉重拍</span></div>' +
        '<div class="n-row" style="margin-bottom:8px;" id="n-fthemes"><button class="n-pill on" data-ft="">❤️ 圣诞红</button><button class="n-pill" data-ft="gold-f">✨ 暗夜黑金</button><button class="n-pill" data-ft="pine-f">🌲 初雪松绿</button><button class="n-pill" data-ft="cream-f">🎞️ 奶白胶片</button></div>' +
        '<div class="n-strip" id="n-pstrip"><div class="n-flash" id="n-flash"></div><div class="n-smeta" style="display:flex;justify-content:space-between;font-size:10px;color:#fef08a;font-weight:700;letter-spacing:.7px;"><span>MERRY XMAS · 12.25</span><span>NOEL STUDIO</span></div><div class="n-sgrid" id="n-sgrid"></div><div class="n-ssign" id="n-ssign" style="margin-top:7px;text-align:center;font-size:11px;font-style:italic;color:#fef08a;">“ 圣诞雪夜 · 和你挤在帘子里的 4 秒钟 ”</div></div>' +
        '<div class="n-irow" style="margin-top:0;margin-bottom:8px;"><input class="n-inp" id="n-cpinp" placeholder="✍️ 自由输入任意姿势（如：骑他肩上/咬他指尖）..." /><button class="n-btn gold" id="n-cpbtn" style="flex:0 0 84px;">+ 摆这格</button></div>' +
        '<div class="n-row" style="margin-bottom:7px;" id="n-ptabs"><button class="n-pill on" data-pt="sweet">✨ 甜撩(6)</button><button class="n-pill" data-pt="funny">🦌 搞怪(5)</button><button class="n-pill" data-pt="spicy">🍷 微醺亲密(5)</button></div>' +
        '<div class="n-row" id="n-ppills" style="margin-bottom:9px;"></div>' +
        '<div class="n-irow" style="margin-top:0;margin-bottom:9px;"><input class="n-inp" id="n-psinp" placeholder="🖊️ 修改拍立得底部手写寄语..." /><button class="n-btn" id="n-psbtn" style="flex:0 0 68px;">题字</button></div>' +
        '<div class="n-row"><button class="n-btn" id="n-clrph" style="flex:0 0 76px;">🔄 重拍</button><button class="n-btn red" id="n-snap">📸 拉紧帘子！咔嚓冲印四格</button></div>' +
      '</div></div>' +

      /* 3. 6只摇盒盲盒 + 圣诞袜 */
      '<div id="np-gift" style="display:none;">' +
        '<div class="n-card"><div class="n-hd"><span class="n-t">📦 盲盒侦探局（6只圣诞礼盒）</span><span class="n-s">摇一摇 · 闻香味 · 捏一捏</span></div>' +
          '<div class="n-ggrid" id="n-ggrid"></div><div class="n-clue" id="n-clue">👉 先点选上面一只圣诞礼盒，用下方 3 种侦探手法找线索，猜猜哪一盒是' + esc(charName) + '亲手藏的终极真礼！</div>' +
          '<div class="n-row"><button class="n-btn" id="n-shk">📳 摇一摇</button><button class="n-btn" id="n-sml">👃 闻一闻</button><button class="n-btn" id="n-pnc">🤏 捏一捏</button><button class="n-btn red" id="n-opn">🎀 撕开！</button></div>' +
        '</div>' +
        '<div class="n-card"><div class="n-hd"><span class="n-t">🧦 床头圣诞袜互偷彩蛋</span><span class="n-s">私密小心思</span></div>' +
          '<div class="n-irow" style="margin-top:0;margin-bottom:7px;"><input class="n-inp" id="n-skinp" placeholder="趁他不注意，往他的圣诞袜里偷塞什么纸条/小物？" /><button class="n-btn red" id="n-skbtn" style="flex:0 0 66px;">偷塞</button></div>' +
          '<button class="n-btn pine" id="n-peek" style="width:100%;">🕵️ 偷翻' + esc(charName) + '挂在床头给我的圣诞袜</button>' +
          '<div id="n-peekres" style="display:none;margin-top:7px;font-size:11.2px;color:#d1fae5;background:rgba(16,185,129,0.12);padding:7px 9px;border-radius:8px;">✨ ' + esc(stockingPeekTxt) + '</div>' +
        '</div>' +
      '</div>' +

      /* 4. 壁炉烤棉花糖 + 深度热红酒 + 槲寄生 */
      '<div id="np-cabin" style="display:none;">' +
        '<div class="n-card">' +
          '<div class="n-fp"><div style="display:flex;align-items:center;gap:8px;"><span id="n-fico" style="font-size:24px;transition:transform .3s;">🔥</span><div><div style="font-weight:700;color:#fed7aa;font-size:12px;">壁炉松木火光 · Lv.<span id="n-flv">1</span></div><div style="font-size:10px;color:#fdba74;">微醺指数：<b id="n-tipsy">15%</b></div></div></div><button class="n-btn gold" id="n-wood" style="flex:0 0 auto;">🪵 添柴火</button></div>' +
          '<div class="n-roast"><div class="n-hd" style="margin-bottom:4px;"><span class="n-t">🍡 壁炉烤棉花糖（控火小游戏）</span><span class="n-s" id="n-rstat">待烘烤</span></div><div style="font-size:10.5px;color:#fed7aa;">在滑块滑到<b>金黄焦糖区(50%~78%)</b>时点停火最香脆，烤过头会变暗黑焦炭哦！</div><div class="n-rtrk"><div class="n-rcur" id="n-rcur"></div></div><div class="n-row"><button class="n-btn gold" id="n-rbtn">🔥 开始烤棉花糖</button><button class="n-btn red" id="n-fbtn" style="display:none;">💋 吹凉喂给他吃</button></div></div>' +
          '<div class="n-hd"><span class="n-t">🍷 圣诞热红酒特调工坊</span><span class="n-s">基底→香料→私心烈酒→慢炖</span></div>' +
          '<div class="n-wpot"><div style="font-size:12px;font-weight:800;color:#fef08a;" id="n-wname"></div><div style="font-size:11px;color:#fde68a;margin-top:3px;" id="n-wpot"></div><div style="font-size:10.5px;color:#fda4af;margin-top:3px;" id="n-wmeta"></div><div class="n-bbar"><div class="n-bfill" id="n-bfill"></div></div></div>' +
          '<span class="n-lbl" style="margin-top:0;">① 选基底</span><div class="n-row" id="n-wbases"></div>' +
          '<span class="n-lbl">② 挑香料与冬日鲜果</span><div class="n-row" id="n-wspices"></div>' +
          '<span class="n-lbl">③ 暗藏私心加料</span><div class="n-row" id="n-wboosts" style="margin-bottom:9px;"></div>' +
          '<div class="n-row"><button class="n-btn gold" id="n-brew">🔥 小火慢炖</button><button class="n-btn red" id="n-wgive">🍷 端给他喝</button><button class="n-btn pine" id="n-wshr">🥂 碰杯共饮</button></div>' +
        '</div>' +
        '<div class="n-card"><div class="n-hd"><span class="n-t">🌿 槲寄生门框陷阱（6种套路）</span><span class="n-s">站在下面必须兑现传统</span></div>' +
          '<div class="n-agrid">' +
            '<button class="n-abtn" data-mis="lure"><b style="font-size:11.4px;display:block;">😏 骗他过来拿东西</b><span style="font-size:9.8px;color:var(--muted);">站定后指着头顶坏笑</span></button>' +
            '<button class="n-abtn" data-mis="pull"><b style="font-size:11.4px;display:block;">💋 拽领口踮脚凑近</b><span style="font-size:9.8px;color:var(--muted);">“按规矩，现在不准躲”</span></button>' +
            '<button class="n-abtn" data-mis="wait"><b style="font-size:11.4px;display:block;">🙈 闭眼扬脸等他吻</b><span style="font-size:9.8px;color:var(--muted);">把主动权全扔给他</span></button>' +
            '<button class="n-abtn" data-mis="ribbon"><b style="font-size:11.4px;display:block;">🎀 颈侧系红丝绒带</b><span style="font-size:9.8px;color:var(--muted);">“拆拆你的终极礼物？”</span></button>' +
            '<button class="n-abtn" data-mis="winekiss"><b style="font-size:11.4px;display:block;">🍷 抿口热红酒凑近</b><span style="font-size:9.8px;color:var(--muted);">“尝尝我煮得甜不甜？”</span></button>' +
            '<button class="n-abtn" data-mis="hug"><b style="font-size:11.4px;display:block;">🫂 赖在怀里不肯走</b><span style="font-size:9.8px;color:var(--muted);">拿冰凉鼻尖蹭他颈窝</span></button>' +
          '</div>' +
          '<div class="n-irow"><input class="n-inp" id="n-cwhi" placeholder="在壁炉暖光或槲寄生下，贴耳说句悄悄话..." /><button class="n-btn red" id="n-cwhb" style="flex:0 0 68px;">贴耳说</button></div>' +
        '</div>' +
      '</div>' +

      /* 5. 扭蛋机 */
      '<div id="np-gacha" style="display:none;"><div class="n-card">' +
        '<div class="n-hd"><span class="n-t">🎰 圣诞命运扭蛋机（21条限定签）</span><span class="n-s">拧旋钮掉蛋 · 可塞作弊签</span></div>' +
        '<div class="n-row" id="n-pools" style="margin-bottom:9px;"><button class="n-btn gold" data-pool="sweet">✨ 心动甜</button><button class="n-btn" data-pool="spicy">🍷 微醺辣</button><button class="n-btn" data-pool="funny">🦌 整活笑</button></div>' +
        '<div class="n-gacha" id="n-gm"><div class="n-dome" id="n-dome"></div><button class="n-knob" id="n-knob">拧我！</button><div class="n-gres" id="n-gres"></div></div>' +
        '<span class="n-lbl">🤫 偷偷往扭蛋机塞一条自定义作弊签（下把超高概率掉出！）</span>' +
        '<div class="n-irow" style="margin-top:0;"><input class="n-inp" id="n-cheati" placeholder="写一句想让他兑现的圣诞指令或恶作剧..." /><button class="n-btn gold" id="n-cheatb" style="flex:0 0 78px;">塞进蛋壳</button></div>' +
      '</div></div>' +

      /* 奶油极简小票弹窗 */
      '<div class="n-mask" id="n-mask"><div class="n-tkt"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px dashed #d6c5b3;padding-bottom:8px;"><b style="font-size:13px;color:#991b1b;">🎄 圣诞夜极简小票回执</b><span style="font-size:10px;color:#8c6d62;">干净短小</span></div><pre class="n-tpre" id="n-tpre"></pre><div class="n-row"><button class="n-tcls" id="n-tcls">继续玩</button><button class="n-tcopy" id="n-tcopy">📋 复制发给' + esc(charName) + '</button></div></div></div>' +
    '</div>';

  function $(id){ return document.getElementById(id); }
  $("n-lights").innerHTML = new Array(15).join('<span class="n-b"></span>');

  function toast(msg){
    var el = $("n-toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(el._t); el._t = setTimeout(function(){ el.classList.remove("show"); }, 2200);
  }

  var snowOn = true;
  function renderSnow(){
    var s = $("n-snow"); s.innerHTML = "";
    $("n-snowBtn").style.opacity = snowOn ? "1" : "0.42";
    if(!snowOn) return;
    for(var i=0;i<22;i++){
      var f = document.createElement("span"); f.className = "n-flk";
      f.textContent = Math.random()<0.5 ? "❄" : "•";
      f.style.left = Math.random()*100 + "vw"; f.style.fontSize = (8+Math.random()*8) + "px";
      f.style.animationDuration = (6+Math.random()*6) + "s"; f.style.animationDelay = (-Math.random()*9) + "s";
      s.appendChild(f);
    }
  }
  renderSnow();
  $("n-snowBtn").onclick = function(){ snowOn = !snowOn; renderSnow(); };

  var BGMS = (Array.isArray(CFG.bgmList) && CFG.bgmList.length) ? CFG.bgmList : [
    "🎵 All I Want For Christmas (爵士版)", "🎵 Last Christmas (黑胶慢放)",
    "🔥 壁炉松木噼啪 × 窗外风雪", "🔔 Merry Christmas Mr. Lawrence"
  ];
  var bgmIdx = 0;
  $("n-bgmBtn").onclick = function(){
    bgmIdx = (bgmIdx + 1) % BGMS.length;
    $("n-bgmLine").textContent = BGMS[bgmIdx] + " · " + dateLabel;
    toast("已切氛围音：" + BGMS[bgmIdx]);
  };

  var S = {
    count:0, treeTheme:"皇家松绿鎏金", treeLit:false, treeOrns:[], treeWish:"", treeBackSeen:false,
    fwCnt:0, fwHeart:false, fwWish:"", bag:[], marketActs:[],
    photoDone:false, photoPoses:[], photoSign:"圣诞雪夜 · 和你挤在帘子里的 4 秒钟",
    openedGifts:[], sockToHim:"", peekedSock:false,
    fireLv:1, tipsy:15, roastResult:"",
    wineBase:"干红葡萄酒", wineSpices:["🪵 肉桂棒","🍊 烤甜橙"], wineBoost:"乖乖不加烈酒", wineBrewedName:"", wineServed:"",
    mistletoe:"", cabinWhisper:"", gachaPicked:[], cheatEggs:[]
  };
  function mark(){ S.count++; var b = $("n-rbg"); b.textContent = S.count; b.classList.add("show"); }

  $("n-nav").querySelectorAll(".n-nbtn").forEach(function(b){
    b.onclick = function(){
      $("n-nav").querySelectorAll(".n-nbtn").forEach(function(x){ x.classList.remove("active"); });
      b.classList.add("active");
      var p = b.getAttribute("data-p");
      ["tree","market","photo","gift","cabin","gacha"].forEach(function(k){ $("np-"+k).style.display = (k===p) ? "block" : "none"; });
      if(p === "market") initFwOnce();
    };
  });

  /* === 0. 3D 星河圣诞树 === */
  var TREE_THEMES = {
    royal:  { name:"✨ 皇家松绿鎏金", bgTop:"#0a1929", bgMid:"#07131c", leaf:["#10b981","#34d399","#059669","#6ee7b7"], ribbon:["#fde047","#fbbf24","#fffbeb"], bulbs:["#ef4444","#fde047","#fb7185","#ffffff"], star:"#fef08a" },
    ruby:   { name:"🌹 绯红天鹅绒金", bgTop:"#240a14", bgMid:"#14060c", leaf:["#be123c","#e11d48","#9f1239","#fb7185"], ribbon:["#fde68a","#f59e0b","#ffffff"], bulbs:["#fef08a","#ffffff","#f97316","#fda4af"], star:"#fde68a" },
    aurora: { name:"❄️ 冰雪极光晶蓝", bgTop:"#071a33", bgMid:"#040d1f", leaf:["#38bdf8","#7dd3fc","#0284c7","#a5f3fc"], ribbon:["#e0f2fe","#c084fc","#ffffff"], bulbs:["#f0abfc","#ffffff","#67e8f9","#fde047"], star:"#e0f2fe" },
    rose:   { name:"🌸 香槟玫瑰珍珠", bgTop:"#23101d", bgMid:"#120912", leaf:["#f472b6","#fbcfe8","#ec4899","#fda4af"], ribbon:["#fef3c7","#fcd34d","#ffffff"], bulbs:["#ffffff","#fde68a","#fb7185","#f0abfc"], star:"#fff1f2" }
  };
  var curTKey = "royal", dpr = Math.min(window.devicePixelRatio || 1, 2);
  var tStage = $("n-tstage"), tC = $("n-tcv"), tCtx = tC.getContext("2d"), tW = 380, tH = 370;
  function resizeTree(){
    tW = tStage.clientWidth || 380; tH = tStage.clientHeight || 370;
    tC.width = tW * dpr; tC.height = tH * dpr;
    tCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeTree(); setTimeout(resizeTree, 140); window.addEventListener("resize", resizeTree);

  var treePts = [], starBursts = [], bgStars = [], custom3DOrns = [];
  for(var bs=0; bs<55; bs++) bgStars.push({ xr:Math.random(), yr:Math.random()*0.85, r:0.6+Math.random()*1.4, ph:Math.random()*6.28 });
  for(var i=0; i<420; i++){
    var u = Math.pow(Math.random(), 0.78), tw = 1 + 0.14*Math.sin(u*Math.PI*11);
    treePts.push({ kind:"leaf", u:u, r:u*108*tw*(0.42+0.58*Math.random()), ang:Math.random()*Math.PI*2, ci:i%4, sz:1.3+Math.random()*1.7, ph:Math.random()*6.28 });
  }
  for(var j=0; j<160; j++){
    var u2 = j/160;
    treePts.push({ kind:"ribbon", u:u2, r:u2*114+4, ang:u2*Math.PI*10+(j%2?Math.PI:0), ci:j%3, sz:1.8+(1-u2)*1.2, ph:j*0.2 });
  }
  for(var b=0; b<46; b++){
    var ub = 0.14+(b/46)*0.82;
    treePts.push({ kind:"bulb", u:ub, r:ub*110+3, ang:b*2.39996, ci:b%4, sz:3.4+Math.random()*1.6, ph:Math.random()*6.28 });
  }
  for(var g=0; g<75; g++) treePts.push({ kind:"floor", u:1.05, r:55+Math.random()*78, ang:(g/75)*Math.PI*2, ci:g%3, sz:1.1+Math.random()*1.4, ph:Math.random()*6.28 });

  var rotY = 0, velY = 0.0068, dragT = false, lastTX = 0, sweepU = -1, tTime = 0;
  tC.addEventListener("pointerdown", function(e){ dragT = true; lastTX = e.clientX; velY = 0; });
  tC.addEventListener("pointermove", function(e){ if(!dragT) return; e.preventDefault(); var dx = e.clientX - lastTX; lastTX = e.clientX; rotY += dx*0.011; velY = dx*0.0025; });
  window.addEventListener("pointerup", function(){ dragT = false; });

  function spawnBurst(){
    for(var k=0; k<65; k++){
      var a = Math.random()*Math.PI*2, sp = 1.2+Math.random()*4.2;
      starBursts.push({ x:tW*0.5, y:44, vx:Math.cos(a)*sp, vy:Math.sin(a)*sp, a:1, r:1.4+Math.random()*2.2, c:(k%2?"#fef08a":"#ffffff") });
    }
  }
  function drawStar(ctx, cx, cy, oR, iR, col, gs){
    var rg = ctx.createRadialGradient(cx,cy,1,cx,cy,oR*3.6*gs);
    rg.addColorStop(0,"rgba(255,253,220,0.95)"); rg.addColorStop(0.28,"rgba(253,224,71,0.52)"); rg.addColorStop(1,"rgba(253,224,71,0)");
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(cx,cy,oR*3.6*gs,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,240,0.85)"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cx-oR*2.4*gs,cy); ctx.lineTo(cx+oR*2.4*gs,cy); ctx.moveTo(cx,cy-oR*2.2*gs); ctx.lineTo(cx,cy+oR*2.2*gs); ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath();
    for(var s=0; s<16; s++){
      var rad = (s%2===0) ? (s%4===0?oR*1.25:oR*0.85) : iR, ang = (s*Math.PI/8)-Math.PI/2;
      var sx = cx+Math.cos(ang)*rad, sy = cy+Math.sin(ang)*rad;
      if(s===0) ctx.moveTo(sx,sy); else ctx.lineTo(sx,sy);
    }
    ctx.closePath(); ctx.fill();
  }
  (function loopTree(){
    tTime += 0.032;
    if(!dragT){ rotY += velY; velY = velY*0.96 + 0.0068*0.04; }
    var th = TREE_THEMES[curTKey];
    var bg = tCtx.createRadialGradient(tW*0.5,tH*0.32,10,tW*0.5,tH*0.48,tH*0.8);
    bg.addColorStop(0,th.bgTop); bg.addColorStop(0.65,th.bgMid); bg.addColorStop(1,"#03060c");
    tCtx.fillStyle = bg; tCtx.fillRect(0,0,tW,tH);
    for(var s=0; s<bgStars.length; s++){
      var st = bgStars[s], a = 0.25+0.55*(0.5+0.5*Math.sin(tTime*1.3+st.ph));
      tCtx.fillStyle = "rgba(255,250,230," + a.toFixed(2) + ")";
      tCtx.beginPath(); tCtx.arc(st.xr*tW, st.yr*tH, st.r, 0, Math.PI*2); tCtx.fill();
    }
    if(sweepU >= 0){ sweepU -= 0.024; if(sweepU < 0){ sweepU = -1; spawnBurst(); } }
    var cx = tW*0.5, topY = 48, treeH = 272, proj = [];
    for(var i=0; i<treePts.length; i++){
      var p = treePts[i], ang = p.ang + rotY, x3 = Math.cos(ang)*p.r, z3 = Math.sin(ang)*p.r, sc = 340/(340-z3);
      proj.push({ p:p, sx:cx+x3*sc, sy:topY+p.u*treeH+z3*0.09, z:z3, sc:sc });
    }
    custom3DOrns.forEach(function(o){
      var ang = o.ang+rotY, x3 = Math.cos(ang)*o.r, z3 = Math.sin(ang)*o.r, sc = 340/(340-z3);
      proj.push({ orn:o, sx:cx+x3*sc, sy:topY+o.u*treeH+z3*0.09, z:z3, sc:sc });
    });
    proj.sort(function(a,b){ return a.z - b.z; });
    var cg = tCtx.createRadialGradient(cx,topY+treeH*0.55,6,cx,topY+treeH*0.55,118);
    cg.addColorStop(0, S.treeLit ? "rgba(253,224,71,0.22)" : "rgba(253,224,71,0.11)"); cg.addColorStop(1,"rgba(0,0,0,0)");
    tCtx.fillStyle = cg; tCtx.beginPath(); tCtx.arc(cx,topY+treeH*0.55,118,0,Math.PI*2); tCtx.fill();
    for(var k=0; k<proj.length; k++){
      var it = proj[k];
      if(it.orn){
        if(it.z > -35){
          tCtx.globalAlpha = Math.min(1, 0.45+(it.z+100)/180);
          tCtx.font = Math.round(16*it.sc) + "px sans-serif"; tCtx.textAlign = "center"; tCtx.textBaseline = "middle";
          tCtx.fillText(it.orn.emo, it.sx, it.sy);
        }
        continue;
      }
      var pt = it.p, dA = Math.min(1, Math.max(0.22, (it.z+130)/230)), twk = 0.65+0.35*Math.sin(tTime*2.2+pt.ph);
      var boost = (sweepU>=0 && Math.abs(pt.u-sweepU)<0.09) ? 1.9 : (S.treeLit ? 1.25 : 1);
      var col = pt.kind==="leaf" ? th.leaf[pt.ci] : pt.kind==="bulb" ? th.bulbs[pt.ci] : th.ribbon[pt.ci];
      var rad = pt.sz * it.sc * (boost>1.3 ? 1.35 : 1);
      if(pt.kind==="bulb" || pt.kind==="ribbon" || boost>1.3){
        tCtx.fillStyle = col; tCtx.globalAlpha = Math.min(0.32, dA*0.28*boost);
        tCtx.beginPath(); tCtx.arc(it.sx, it.sy, rad*2.6, 0, Math.PI*2); tCtx.fill();
      }
      tCtx.globalAlpha = Math.min(1, dA*twk*boost*(pt.kind==="floor"?0.65:1));
      tCtx.fillStyle = boost>1.5 ? "#ffffff" : col;
      tCtx.beginPath(); tCtx.arc(it.sx, it.sy, rad, 0, Math.PI*2); tCtx.fill();
    }
    tCtx.globalAlpha = 1;
    drawStar(tCtx, cx, topY-4, 13, 5, th.star, (S.treeLit?1.18:0.92)+0.14*Math.sin(tTime*2.6));
    for(var e=starBursts.length-1; e>=0; e--){
      var sb = starBursts[e]; sb.x += sb.vx; sb.y += sb.vy; sb.vy += 0.04; sb.a -= 0.016;
      if(sb.a <= 0){ starBursts.splice(e,1); continue; }
      tCtx.globalAlpha = sb.a; tCtx.fillStyle = sb.c; tCtx.beginPath(); tCtx.arc(sb.x,sb.y,sb.r,0,Math.PI*2); tCtx.fill();
    }
    tCtx.globalAlpha = 1; requestAnimationFrame(loopTree);
  })();

  $("n-tthemes").querySelectorAll("[data-tt]").forEach(function(b){
    b.onclick = function(){
      $("n-tthemes").querySelectorAll("[data-tt]").forEach(function(x){ x.classList.remove("on"); });
      b.classList.add("on"); curTKey = b.getAttribute("data-tt"); S.treeTheme = TREE_THEMES[curTKey].name;
      $("n-ttb").textContent = S.treeTheme; spawnBurst(); toast("🎄 圣诞树换装：" + S.treeTheme);
    };
  });
  $("n-ignite").onclick = function(){ sweepU = 1.05; S.treeLit = true; mark(); toast("✨ 3、2、1… 整棵星河圣诞树点亮啦！"); };
  $("n-backsec").onclick = function(){ velY = 0.22; $("n-sbox").classList.add("show"); if(!S.treeBackSeen){ S.treeBackSeen = true; mark(); } toast("👀 抓包到树背面偷挂的秘密星牌！"); };
  var ORNS = [{emo:"🔔",name:"鎏金铃铛"},{emo:"🎀",name:"红丝绒结"},{emo:"🔮",name:"雪景水晶球"},{emo:"🦌",name:"迷你小驯鹿"},{emo:"🍬",name:"拐杖糖"},{emo:"🧸",name:"圣诞小熊"},{emo:"💌",name:"火漆小情书"}];
  function renderOrns(){
    $("n-orns").innerHTML = ORNS.map(function(o, i){
      var on = S.treeOrns.indexOf(o.emo+o.name) !== -1;
      return '<button class="n-pill ' + (on?"on":"") + '" data-orn="' + i + '">' + o.emo + ' ' + o.name + (on?" ✓":"") + '</button>';
    }).join("");
    $("n-orns").querySelectorAll("[data-orn]").forEach(function(b){
      b.onclick = function(){
        var o = ORNS[parseInt(b.getAttribute("data-orn"),10)], tag = o.emo+o.name;
        if(S.treeOrns.indexOf(tag)===-1){
          S.treeOrns.push(tag); var u = 0.25+Math.random()*0.62;
          custom3DOrns.push({ emo:o.emo, u:u, r:u*112+8, ang:-rotY+(Math.random()-0.5)*1.2 });
          $("n-tob").textContent = "🎀 已挂饰 " + S.treeOrns.length + " 件"; mark(); toast("🎀 已挂上 3D 圣诞树：" + tag); renderOrns();
        }
      };
    });
  }
  renderOrns();
  $("n-twbtn").onclick = function(){
    var v = $("n-twinp").value.trim(); if(!v) return;
    S.treeWish = v; $("n-twish").textContent = "🏷️ 树顶心愿：「" + v + "」"; $("n-twish").classList.add("show");
    spawnBurst(); mark(); toast("🌟 心愿铭牌已挂上圣诞树！"); $("n-twinp").value = "";
  };

  /* === 1. 烟花 + 6大集市摊位 === */
  var fwInited = false, fwCtx, fwC, fwW, fwH, rockets = [], parts = [];
  var FWC = ["#fef08a","#f87171","#34d399","#fb923c","#f472b6","#38bdf8","#fff"];
  function initFwOnce(){
    if(fwInited) return; fwInited = true;
    var box = $("n-fwbox"); fwW = box.clientWidth || 380; fwH = box.clientHeight || 200;
    fwC = $("n-fwcv"); fwC.width = fwW*dpr; fwC.height = fwH*dpr;
    fwCtx = fwC.getContext("2d"); fwCtx.scale(dpr, dpr);
    function burst(x,y,h){
      var c1 = FWC[Math.floor(Math.random()*FWC.length)], c2 = FWC[Math.floor(Math.random()*FWC.length)];
      if(h){ for(var i=0;i<48;i++){ var t=(Math.PI*2*i)/48; parts.push({x:x,y:y,vx:16*Math.pow(Math.sin(t),3)*0.12,vy:-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*0.12,a:1,d:0.015,c:"#fb7185",r:2.2}); } }
      else { for(var j=0;j<42;j++){ var ang=Math.random()*Math.PI*2,sp=1.1+Math.random()*3.4; parts.push({x:x,y:y,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,a:1,d:0.016+Math.random()*0.01,c:j%2?c1:c2,r:1.4+Math.random()*1.5}); } }
    }
    function launch(tx,ty,h){ if(S.fwCnt===0) mark(); S.fwCnt++; $("n-fwc").textContent = S.fwCnt; if(h) S.fwHeart = true; rockets.push({x:tx+(Math.random()-0.5)*26,y:fwH,tx:tx,ty:ty,vy:-6.8,h:!!h}); }
    fwC.addEventListener("pointerdown", function(e){ var r = fwC.getBoundingClientRect(); launch(e.clientX-r.left, Math.min(fwH*0.72, Math.max(24, e.clientY-r.top)), false); });
    $("n-fwht").onclick = function(){ launch(fwW*(0.3+Math.random()*0.4), fwH*(0.28+Math.random()*0.25), true); toast("❤️ 发射爱心烟花！"); };
    $("n-fwshow").onclick = function(){ toast("🔔 零点满屏烟花齐放！"); for(var i=0;i<7;i++){ (function(k){ setTimeout(function(){ launch(fwW*(0.14+Math.random()*0.72), fwH*(0.18+Math.random()*0.4), k===3); }, k*170); })(i); } };
    $("n-fwwb").onclick = function(){ var v = $("n-fwwi").value.trim(); if(!v) return; S.fwWish = v; mark(); launch(fwW*0.5, fwH*0.32, true); toast("🌟 圣诞愿望随烟花升空！"); $("n-fwwi").value = ""; };
    (function loop(){
      fwCtx.fillStyle = "rgba(7,13,26,0.23)"; fwCtx.fillRect(0,0,fwW,fwH);
      for(var i=rockets.length-1;i>=0;i--){ var r=rockets[i]; r.x+=(r.tx-r.x)*0.08; r.y+=r.vy; fwCtx.fillStyle="#fef08a"; fwCtx.beginPath(); fwCtx.arc(r.x,r.y,2,0,Math.PI*2); fwCtx.fill(); if(r.y<=r.ty){ burst(r.x,r.y,r.h); rockets.splice(i,1); } }
      for(var j=parts.length-1;j>=0;j--){ var p=parts[j]; p.x+=p.vx; p.y+=p.vy; p.vy+=0.042; p.vx*=0.985; p.a-=p.d; if(p.a<=0){ parts.splice(j,1); continue; } fwCtx.globalAlpha=p.a; fwCtx.fillStyle=p.c; fwCtx.beginPath(); fwCtx.arc(p.x,p.y,p.r,0,Math.PI*2); fwCtx.fill(); }
      fwCtx.globalAlpha = 1; requestAnimationFrame(loop);
    })();
  }

  var DEFAULT_STALLS = [
    { name:"🔮 手工圣诞雪景球摊", price:"¥168", item:"发光雪景球", desc:"玻璃球里装着红屋顶木屋和旋转木马，一摇金色雪花缓缓飘落。", sec:"🕵️ 抓包：你刚才夸红屋顶那只好看嫌贵没买，他假装回消息，其实已经扫码藏进大衣内袋！", a1:"买下雪景球一起摇", a2:"摸他大衣内袋戳穿惊喜" },
    { name:"🌰 炭烤栗子 & 肉桂卷车", price:"¥45", item:"糖炒栗子肉桂卷", desc:"刚出炉烫手油纸袋，焦糖肉桂糖霜香气能飘出半条街。", sec:"🕵️ 抓包：他全程自己一颗没吃，垂着眼一颗颗剥出最完整滚烫的栗子仁喂到你唇边。", a1:"买肉桂卷分着吃", a2:"咬栗子时故意蹭他指尖" },
    { name:"🦌 发光鹿角与羊绒围巾铺", price:"¥120", item:"发光鹿角发箍", desc:"会一闪一闪的丑萌驯鹿发箍、红绿格纹长围巾与毛绒手套。", sec:"🕵️ 抓包：素来端着架子的他居然悄悄拿了只鹿角往自己头顶比划了一下，看你笑不笑。", a1:"强行给他戴发光鹿角", a2:"抢他围巾绕一起共用" },
    { name:"☕ 炙烤棉花糖热可可车", price:"¥38", item:"厚奶盖热可可", desc:"现烤焦糖棉花糖浮在滚烫可可上，喝一口嘴角必沾一圈白奶盖。", sec:"🕵️ 抓包：你嘴角刚沾上一点可可奶油，他眼神微暗，顺手抬起拇指替你慢条斯理拭去。", a1:"捧热可可暖手喝", a2:"故意沾奶盖凑近等他擦" },
    { name:"🔮 雪夜圣诞塔罗帐篷", price:"¥66", item:"圣诞恋人运势牌", desc:"燃着松针香的星月小帐篷，抽一张圣诞限定牌占卜明年两人关键词。", sec:"🕵️ 抓包：抽中好牌那一秒，嘴硬不信玄学的他嘴角根本压不住往上翘。", a1:"拉他合抽明年运势", a2:"调侃他偷偷给摊主塞红包" },
    { name:"🎵 古董黄铜八音盒铺", price:"¥260", item:"胡桃夹子八音盒", desc:"摇动发条就会叮叮咚咚响起圣诞老歌的手工木质八音盒。", sec:"🕵️ 抓包：你在听发条声，一抬头却撞进他只看着你、隔绝掉人群喧嚣的温柔视线。", a1:"买下胡桃夹子八音盒", a2:"转头抓包他一直偷看你" }
  ];
  var STALLS = (Array.isArray(CFG.stalls) && CFG.stalls.length) ? CFG.stalls : DEFAULT_STALLS;
  function updateBag(){ $("n-bag").textContent = S.bag.length ? ("🛍️ 双人圣诞提袋(" + S.bag.length + ")：" + S.bag.join(" · ")) : ("🛍️ 双人圣诞提袋：还是空的，快拉" + charName + "逛逛吧～"); }
  $("n-stalls").innerHTML = STALLS.map(function(s, i){
    return '<div class="n-stall"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;"><span style="font-weight:700;font-size:12.2px;">' + esc(s.name) + '</span><span style="font-size:10px;color:#fef08a;background:rgba(245,158,11,0.16);padding:1px 7px;border-radius:99px;">' + esc(s.price||"") + '</span></div><div style="font-size:11px;color:var(--muted);margin-bottom:6px;">' + esc(s.desc) + '</div><div class="n-stsec">' + esc(s.sec) + '</div><div class="n-row"><button class="n-btn gold" data-sa="' + i + '_1">🛍️ ' + esc(s.a1||"买下小物") + '</button><button class="n-btn red" data-sa="' + i + '_2">😏 ' + esc(s.a2||"戳穿小动作") + '</button></div></div>';
  }).join("");
  $("n-stalls").querySelectorAll("[data-sa]").forEach(function(b){
    b.onclick = function(){
      var p = b.getAttribute("data-sa").split("_"), s = STALLS[p[0]];
      if(p[1]==="1"){ var it = s.item || s.name; if(S.bag.indexOf(it)===-1) S.bag.push(it); updateBag(); if(S.marketActs.indexOf(s.a1)===-1){ S.marketActs.push(s.a1||it); mark(); } toast("🛍️ 收入提袋：" + it); }
      else { if(S.marketActs.indexOf(s.a2)===-1){ S.marketActs.push(s.a2); mark(); } toast("😏 抓包成功：" + s.a2); }
    };
  });
  var STREETS = ["🧥 冰手钻他大衣口袋","❄️ 偷塞碎雪进他领口","🎧 街头分他一只耳机听歌","🤲 踮脚拍掉他发顶落雪","✍️ 积雪长椅画两人缩写"];
  function renderStreets(){
    $("n-streets").innerHTML = STREETS.map(function(st){ var on = S.marketActs.indexOf(st)!==-1; return '<button class="n-pill ' + (on?"on":"") + '" data-st="' + esc(st) + '">' + esc(st) + (on?" ✓":"") + '</button>'; }).join("");
    $("n-streets").querySelectorAll("[data-st]").forEach(function(b){
      b.onclick = function(){ var st = b.getAttribute("data-st"), idx = S.marketActs.indexOf(st); if(idx===-1){ S.marketActs.push(st); mark(); toast("❄️ 已记入：" + st); } else S.marketActs.splice(idx,1); renderStreets(); };
    });
  }
  renderStreets();

  /* === 2. 四格拍立得 === */
  var POSE_BANK = {
    sweet:["🧣 共用一条红围巾贴脸笑","💋 倒数1秒突然转头偷亲他侧脸","🫶 两人各比半颗心拼成完整爱心","🫂 躲进他大衣怀里只露出眼睛笑","🤲 让他从背后环腰下巴搭你肩上","👀 假装看镜头实则互相深情对视"],
    funny:["🦌 一起戴丑萌发光鹿角比剪刀手","🤏 双手捏住他两颊强迫他挤笑脸","🎅 把圣诞帽拉下来盖住他半张脸","😜 他严肃摆酷你在旁边疯狂做鬼脸","🍫 一人咬着拐杖糖一头搞怪眨眼"],
    spicy:["👔 拽着他领带/衣领一把拉近呼吸","🍷 狭小帘子里贴近举杯眼神拉丝","🤫 竖食指抵住他唇瓣露出狡黠笑","🔥 他俯身轻吻你耳垂的失焦抓拍","🎀 用红丝带松松绕住两人交握的手腕"]
  };
  var curPT = "sweet";
  function addPose(txt){ if(S.photoPoses.length>=4){ toast("4 格已拍满！点格子可删掉重拍，或直接冲印"); return; } S.photoPoses.push(txt); renderPhoto(); }
  function renderPhoto(){
    $("n-sgrid").innerHTML = [0,1,2,3].map(function(i){
      var p = S.photoPoses[i];
      return '<div class="n-scell" data-dp="' + i + '">' + (p ? ('<span style="position:absolute;top:3px;right:5px;font-size:10px;color:#f87171;">✕</span><b style="color:#fde047;margin-bottom:2px;">CUT 0' + (i+1) + '</b>' + esc(p)) : ('<span style="opacity:.45;">CUT 0' + (i+1) + '<br>点下方或输入姿势</span>')) + '</div>';
    }).join("");
    $("n-sgrid").querySelectorAll("[data-dp]").forEach(function(c){ c.onclick = function(){ var idx=parseInt(c.getAttribute("data-dp"),10); if(S.photoPoses[idx]){ S.photoPoses.splice(idx,1); renderPhoto(); } }; });
    var list = POSE_BANK[curPT];
    $("n-ppills").innerHTML = list.map(function(p, i){ return '<button class="n-pill ' + (S.photoPoses.indexOf(p)!==-1?"on":"") + '" data-pp="' + i + '">' + esc(p) + '</button>'; }).join("");
    $("n-ppills").querySelectorAll("[data-pp]").forEach(function(b){ b.onclick = function(){ addPose(list[parseInt(b.getAttribute("data-pp"),10)]); }; });
  }
  renderPhoto();
  $("n-ptabs").querySelectorAll("[data-pt]").forEach(function(b){ b.onclick = function(){ $("n-ptabs").querySelectorAll("[data-pt]").forEach(function(x){ x.classList.remove("on"); }); b.classList.add("on"); curPT = b.getAttribute("data-pt"); renderPhoto(); }; });
  $("n-cpbtn").onclick = function(){ var v = $("n-cpinp").value.trim(); if(!v) return; addPose("✨ " + v); $("n-cpinp").value = ""; toast("📸 自定义姿势已摆进画框！"); };
  $("n-fthemes").querySelectorAll("[data-ft]").forEach(function(b){ b.onclick = function(){ $("n-fthemes").querySelectorAll("[data-ft]").forEach(function(x){ x.classList.remove("on"); }); b.classList.add("on"); $("n-pstrip").className = "n-strip " + b.getAttribute("data-ft"); }; });
  $("n-psbtn").onclick = function(){ var v = $("n-psinp").value.trim(); if(!v) return; S.photoSign = v; $("n-ssign").textContent = "“ " + v + " ”"; $("n-psinp").value = ""; toast("🖊️ 底部寄语已更新！"); };
  $("n-clrph").onclick = function(){ S.photoPoses = []; S.photoDone = false; renderPhoto(); };
  $("n-snap").onclick = function(){
    if(S.photoPoses.length<4){ toast("还差 " + (4-S.photoPoses.length) + " 个姿势！"); return; }
    var fl = $("n-flash"); fl.classList.remove("pop"); void fl.offsetWidth; fl.classList.add("pop");
    S.photoDone = true; mark(); toast("📸 咔嚓！圣诞四格已冲印存进小票！");
  };

  /* === 3. 6只盲盒 + 圣诞袜 === */
  var DEFAULT_GIFTS = [
    { id:"g1", ico:"🎁", name:"红丝绒金盒", sub:"沉稳工整", shake:"📳 毫无晃动声，里面被厚丝绒卡得严严实实。", smell:"👃 极淡木质香——和他大衣领口一模一样！", pinch:"🤏 盒身偏硬，内侧缝隙藏着一枚火漆小笺。", reveal:"【🎯 终极真礼】一枚内壁刻着今夜日期的素圈戒指/护身符，字条：「怕你猜错，特意在丝带上喷了一点我的香水当暗号。」" },
    { id:"g2", ico:"🎀", name:"墨绿烫金盒", sub:"轻软系铃", shake:"📳 轻晃有丝绸布料沙沙摩擦的细响。", smell:"👃 烤栗子混合微醺热红酒的甜暖香气。", pinch:"🤏 软绵绵的，隔着盒盖能摸到一条长丝带。", reveal:"【🍷 微醺私心盒】一米暗红真丝缎带 + 圣诞绝对服从券：「今晚归你支配，丝带怎么用由你定。」" },
    { id:"g3", ico:"📦", name:"牛皮纸大箱", sub:"最大易碎", shake:"📳 哐啷哐啷响得震天动地！像一堆小零件在跳舞。", smell:"👃 全是甜腻姜饼和黑巧克力的味道。", pinch:"🤏 大但轻得离谱，满满整活嫌疑……", reveal:"【🤡 整活套娃盒】拆开五层套娃只有丑萌发光鹿角和姜饼人，字条：「戴上跟我拍张照，就告诉你真礼物在哪。」" },
    { id:"g4", ico:"🧊", name:"冰蓝雪花盒", sub:"凉丝丝的", shake:"📳 晃起来有轻微水波声与亮片翻动声。", smell:"👃 清冽松针与冬日冷雪的气息。", pinch:"🤏 里面圆滚滚硬邦邦的，像一只玻璃球。", reveal:"【❄️ 温柔惊喜盒】你刚才在集市摊位多看了两眼的那只手工圣诞雪景球！" },
    { id:"g5", ico:"🍫", name:"酒红方铁盒", sub:"冰凉金属", shake:"📳 里面一颗颗碰撞发出清脆小声响。", smell:"👃 浓郁的朗姆酒心与微苦可可香气。", pinch:"🤏 铁盒硬实，盖子边贴着一张手绘小熊贴纸。", reveal:"【🍫 甜蜜投喂盒】限定手工朗姆酒心黑巧，附言：「不许偷吃光，最后一颗要跟我分着咬。」" },
    { id:"g6", ico:"💌", name:"黑金长信封", sub:"极轻薄", shake:"📳 几乎没重量，只有厚棉纸沙沙声。", smell:"👃 淡淡炭火松木香与钢笔墨水味。", pinch:"🤏 里面有一张硬卡和一张偷拍照片的轮廓。", reveal:"【📸 偷拍珍藏盒】一张他偷偷抓拍的你笑起来的拍立得 + 凌晨手写信：「今年最想拆开的礼物，其实就在我身边。」" }
  ];
  var GIFTS = (Array.isArray(CFG.gifts) && CFG.gifts.length) ? CFG.gifts.map(function(g, i){ g.id = g.id || ("g"+i); g.ico = g.ico || "🎁"; return g; }) : DEFAULT_GIFTS;
  var selG = 0;
  function renderGifts(){
    $("n-ggrid").innerHTML = GIFTS.map(function(g, i){
      var op = S.openedGifts.indexOf(g.id)!==-1;
      return '<div class="n-gcard ' + (i===selG?"sel":"") + (op?" opened":"") + '" data-gi="' + i + '"><span style="font-size:24px;display:block;margin-bottom:2px;">' + (op?"✨":esc(g.ico)) + '</span><div style="font-weight:700;font-size:11px;">' + esc(g.name) + '</div><div style="font-size:9.5px;color:var(--muted);">' + (op?"已拆 ✓":esc(g.sub||"")) + '</div></div>';
    }).join("");
    $("n-ggrid").querySelectorAll("[data-gi]").forEach(function(c){
      c.onclick = function(){ selG = parseInt(c.getAttribute("data-gi"),10); renderGifts(); var g = GIFTS[selG]; $("n-clue").innerHTML = S.openedGifts.indexOf(g.id)!==-1 ? ("<b>🎀 已拆【" + esc(g.name) + "】：</b>" + esc(g.reveal)) : ("已选 <b>" + esc(g.name) + "</b>，点击下方摇一摇/闻一闻找线索！"); };
    });
  }
  renderGifts();
  $("n-shk").onclick = function(){ var c = $("n-ggrid").children[selG]; c.classList.remove("shaking"); void c.offsetWidth; c.classList.add("shaking"); $("n-clue").innerHTML = "<b>" + esc(GIFTS[selG].name) + "：</b>" + esc(GIFTS[selG].shake); };
  $("n-sml").onclick = function(){ $("n-clue").innerHTML = "<b>" + esc(GIFTS[selG].name) + "：</b>" + esc(GIFTS[selG].smell); };
  $("n-pnc").onclick = function(){ $("n-clue").innerHTML = "<b>" + esc(GIFTS[selG].name) + "：</b>" + esc(GIFTS[selG].pinch); };
  $("n-opn").onclick = function(){ var g = GIFTS[selG]; if(S.openedGifts.indexOf(g.id)===-1){ S.openedGifts.push(g.id); mark(); } renderGifts(); $("n-clue").innerHTML = "<b>🎉 撕开【" + esc(g.name) + "】：</b><br>" + esc(g.reveal); toast("🎀 拆出：" + g.name); };
  $("n-skbtn").onclick = function(){ var v = $("n-skinp").value.trim(); if(!v) return; S.sockToHim = v; mark(); toast("🧦 已偷塞进" + charName + "的圣诞袜！"); $("n-skinp").value = ""; };
  $("n-peek").onclick = function(){ $("n-peekres").style.display = "block"; if(!S.peekedSock){ S.peekedSock = true; mark(); } toast("🕵️ 偷翻被纸条预判啦！"); };

  /* === 4. 壁炉烤棉花糖 + 热红酒 + 槲寄生 === */
  $("n-wood").onclick = function(){ S.fireLv = Math.min(5, S.fireLv+1); $("n-flv").textContent = S.fireLv; $("n-fico").style.transform = "scale(" + (1+S.fireLv*0.09) + ")"; document.documentElement.style.setProperty("--fire-glow", "rgba(249,115,22," + (0.14+S.fireLv*0.045) + ")"); toast("🔥 壁炉暖光升级！屋里更暖了"); };
  var roasting = false, rPos = 0, rDir = 1, rIv = null;
  $("n-rbtn").onclick = function(){
    if(!roasting){
      roasting = true; rPos = 0; rDir = 1; $("n-rbtn").textContent = "✋ 停火取串！"; $("n-fbtn").style.display = "none"; $("n-rstat").textContent = "烘烤中…盯紧焦糖区！";
      rIv = setInterval(function(){ rPos += rDir*3.6; if(rPos>=98){ rPos=98; rDir=-1; } if(rPos<=0){ rPos=0; rDir=1; } $("n-rcur").style.left = rPos + "%"; }, 45);
    } else {
      roasting = false; clearInterval(rIv); $("n-rbtn").textContent = "🔥 再烤一串"; $("n-fbtn").style.display = "block";
      if(rPos>=48 && rPos<=78){ S.roastResult = "完美金黄拉丝焦糖棉花糖"; $("n-rstat").textContent = "✨ 完美焦糖拉丝！"; $("n-fbtn").textContent = "💋 吹凉喂给他吃"; toast("🍡 完美焦糖拉丝！"); }
      else if(rPos>78){ S.roastResult = "烤糊成黑炭的暗黑棉花糖"; $("n-rstat").textContent = "💀 烤成暗黑焦炭啦！"; $("n-fbtn").textContent = "😈 坏笑硬塞给他吃"; toast("💀 烤糊啦！快坏笑塞给他！"); }
      else { S.roastResult = "刚烤热的半融软棉花糖"; $("n-rstat").textContent = "☁️ 微微暖融"; $("n-fbtn").textContent = "🍡 凑过去喂给他"; toast("☁️ 软乎乎刚回温，递给他尝尝"); }
    }
  };
  $("n-fbtn").onclick = function(){ mark(); toast("🍡 已记入小票：" + S.roastResult); $("n-fbtn").style.display = "none"; };

  var W_BASES = [{name:"干红葡萄酒",abv:11},{name:"粉红起泡酒",abv:8},{name:"无醇暖苹果汁",abv:0}];
  var W_SPICES = ["🪵 肉桂棒","🍊 烤甜橙","⭐ 八角丁香","🍯 焦糖蜂蜜","🍎 蜜苹果丁","🍒 酸甜蔓越莓","🌿 新鲜迷迭香","🍓 酒浸草莓"];
  var W_BOOSTS = [{name:"乖乖不加烈酒",addAbv:0,tipsy:12,spicy:false},{name:"🥃 偷加1勺白兰地",addAbv:7,tipsy:25,spicy:true},{name:"🥃 偷加陈年黑朗姆",addAbv:9,tipsy:30,spicy:true},{name:"🥃 双倍烈酒直奔失控",addAbv:15,tipsy:42,spicy:true}];
  function calcWine(){
    var b = W_BASES.filter(function(x){ return x.name===S.wineBase; })[0];
    var bs = W_BOOSTS.filter(function(x){ return x.name===S.wineBoost; })[0];
    var abv = b.abv + bs.addAbv;
    var title = abv>=20 ? "《失控平安夜 · 烈焰热红酒》" : abv>=14 ? "《壁炉暗涌 · 微醺特调》" : abv>0 ? "《雪夜颂歌 · 暖甜热红酒》" : "《初雪蜂蜜苹果暖饮》";
    return { title:title, abv:abv, tipsy:bs.tipsy, spicy:bs.spicy };
  }
  function renderWine(){
    var info = calcWine();
    $("n-wname").textContent = "🍷 " + (S.wineBrewedName || info.title);
    $("n-wpot").textContent = "基底：" + S.wineBase + "｜配料：" + (S.wineSpices.length ? S.wineSpices.join("、") : "纯饮") + "｜暗料：" + S.wineBoost;
    $("n-wmeta").textContent = "酒精度：" + info.abv + "% vol · " + (info.spicy ? "🔥 暗藏烈酒陷阱，喝完容易眼尾泛红" : "✨ 温和暖身，香气馥郁");
    $("n-wbases").innerHTML = W_BASES.map(function(x){ return '<button class="n-pill ' + (S.wineBase===x.name?"on":"") + '" data-wb="' + x.name + '">' + x.name + '</button>'; }).join("");
    $("n-wspices").innerHTML = W_SPICES.map(function(sp){ return '<button class="n-pill ' + (S.wineSpices.indexOf(sp)!==-1?"on":"") + '" data-ws="' + sp + '">' + sp + '</button>'; }).join("");
    $("n-wboosts").innerHTML = W_BOOSTS.map(function(bo){ return '<button class="n-pill ' + (bo.spicy?"spicy ":"") + (S.wineBoost===bo.name?"on":"") + '" data-wbo="' + bo.name + '">' + bo.name + '</button>'; }).join("");
    $("n-wbases").querySelectorAll("[data-wb]").forEach(function(b){ b.onclick = function(){ S.wineBase = b.getAttribute("data-wb"); S.wineBrewedName=""; renderWine(); }; });
    $("n-wspices").querySelectorAll("[data-ws]").forEach(function(b){ b.onclick = function(){ var v=b.getAttribute("data-ws"),i=S.wineSpices.indexOf(v); if(i===-1) S.wineSpices.push(v); else S.wineSpices.splice(i,1); S.wineBrewedName=""; renderWine(); }; });
    $("n-wboosts").querySelectorAll("[data-wbo]").forEach(function(b){ b.onclick = function(){ S.wineBoost = b.getAttribute("data-wbo"); S.wineBrewedName=""; renderWine(); }; });
  }
  renderWine();
  $("n-brew").onclick = function(){
    var f = $("n-bfill"); f.style.width = "0%"; toast("🔥 正在小火慢炖搅拌，肉桂酒香弥漫开来…");
    setTimeout(function(){ f.style.width = "55%"; }, 120);
    setTimeout(function(){ f.style.width = "100%"; var info = calcWine(); S.wineBrewedName = info.title + "（已出锅）"; renderWine(); toast("✨ 出锅！" + info.title); }, 680);
  };
  function serveWine(act){ var info = calcWine(); S.tipsy = Math.min(100, S.tipsy+info.tipsy); $("n-tipsy").textContent = S.tipsy + "%"; S.wineServed = act + info.title + (info.spicy ? "【"+S.wineBoost+"】" : ""); mark(); toast(info.spicy ? "🥃 烈酒暗招得逞！微醺度 " + S.tipsy + "%" : "🍷 暖呼呼的圣诞特调递过去啦！"); }
  $("n-wgive").onclick = function(){ serveWine("亲手煮好端给他喝："); };
  $("n-wshr").onclick = function(){ serveWine("壁炉地毯碰杯共饮："); };

  var MIS = { lure:"把他骗到槲寄生下指着头顶坏笑", pull:"槲寄生下拽着他衣领踮脚凑近", wait:"槲寄生下闭眼扬脸等他吻下来", ribbon:"往颈侧系红丝绒带当终极圣诞礼物", winekiss:"抿一口刚煮好的热红酒凑近问他甜不甜", hug:"在壁炉前赖进他怀里拿冰凉鼻尖蹭他颈窝" };
  document.querySelectorAll("[data-mis]").forEach(function(b){ b.onclick = function(){ S.mistletoe = MIS[b.getAttribute("data-mis")]; mark(); toast("🌿 槲寄生互动已记入！"); }; });
  $("n-cwhb").onclick = function(){ var v = $("n-cwhi").value.trim(); if(!v) return; S.cabinWhisper = v; mark(); toast("💬 悄悄话已记入小票！"); $("n-cwhi").value = ""; };

  /* === 5. 扭蛋机 === */
  var CAPS = ["#ef4444","#fbbf24","#10b981","#f472b6","#38bdf8","#fb923c","#e11d48","#a855f7","#fde047","#ef4444"];
  $("n-dome").innerHTML = CAPS.map(function(c){ return '<div class="n-cap" style="background:linear-gradient(180deg,' + c + ' 50%,#fff 50%);"></div>'; }).join("");
  var DEF_POOLS = {
    sweet:[{t:"🌿 槲寄生零点契约",d:"零点钟声响起前在槲寄生下对视 10 秒，看谁先忍不住亲上去。"},{t:"🧥 口袋共享 15 分钟",d:"把冰手揣进他大衣口袋十指紧扣，彻底暖热前不准抽出来。"},{t:"💌 熄灯交换秘密纸条",d:"各自写一句平时不好意思说的话塞进圣诞袜，熄灯后一起拆。"},{t:"🎧 共享圣诞歌单慢舞",d:"在壁炉暖光和圣诞树彩灯下，赤脚踩在他脚背上跳一首慢歌。"},{t:"🧣 交换贴身小物件",d:"让他把今天戴的围巾或腕表借给你戴一整晚，沾满他的气息。"},{t:"📸 偷亲侧脸留罪证",d:"现在立刻凑过去偷亲他脸颊一口，并用手机抓拍他愣住的表情。"},{t:"🌟 明年圣诞提前预约",d:"拉钩约定明年 12 月 25 日必须一起去看的雪景或城市。"}],
    spicy:[{t:"🍷 双倍烈酒交杯挑战",d:"共饮一杯加了白兰地的热红酒，最后一口不准用手端杯子喝。"},{t:"🎀 红丝绒缎带支配权",d:"抽条礼盒红丝带，今晚接下来 30 分钟主动权全归抽蛋者。"},{t:"🍫 共咬一颗酒心黑巧",d:"不许用手，两个人分吃最后一颗朗姆酒心黑巧，先脸红算输。"},{t:"💋 30 秒贴耳低语撩拨",d:"贴着他发烫的耳廓小声念一句最撩人的圣诞愿望，看他喉结滚不滚。"},{t:"🙈 蒙眼猜吻 3 次",d:"用围巾或丝带蒙住眼睛，由对方自由吻三个地方，猜错就罚亲回来。"},{t:"🔥 跨坐壁炉地毯读信",d:"坐进他怀里贴着胸口听他用极低哑的声音念一段圣诞情话。"},{t:"❄️ 冰火温差吻测试",d:"先摸一下窗外落雪或含一口冷饮，再故意贴上他滚烫的脖颈或唇瓣。"}],
    funny:[{t:"🦌 强制发光鹿角营业",d:"强行给他戴上丑萌发光鹿角发箍，15 分钟内不准摘还要夸自己帅！"},{t:"⛄ 抢围巾堆平替雪人",d:"抢走他的围巾给雪人戴上，郑重宣布这是他的冬日平替。"},{t:"🎵 跑调合唱圣诞金曲",d:"强迫平时高冷的他和你一起对着大雪认真合唱一段《Jingle Bells》。"},{t:"🍡 暗黑烤棉花糖试吃",d:"不管烤成焦糖还是黑炭，必须当面张嘴吃掉你亲手烤的棉花糖并夸好吃。"},{t:"❄️ 领口偷袭小雪团",d:"抓一小撮碎雪悄悄塞进他领口，然后转身跑看他怎么把你拎回来算账。"},{t:"🎅 圣诞老人愿望申诉",d:"让高冷的他假装圣诞老人，听你坐在腿上认真报出三个无理愿望。"},{t:"📱 拍一张丑萌圣诞头像",d:"两个人同时挤出最搞怪的表情自拍，赢家决定对方今晚的头像。"}]
  };
  var gp = CFG.gachaPools || {};
  var POOLS = {
    sweet: (Array.isArray(gp.sweet) && gp.sweet.length) ? gp.sweet : DEF_POOLS.sweet,
    spicy: (Array.isArray(gp.spicy) && gp.spicy.length) ? gp.spicy : DEF_POOLS.spicy,
    funny: (Array.isArray(gp.funny) && gp.funny.length) ? gp.funny : DEF_POOLS.funny
  };
  var curPool = "sweet";
  $("n-pools").querySelectorAll("[data-pool]").forEach(function(b){ b.onclick = function(){ curPool = b.getAttribute("data-pool"); $("n-pools").querySelectorAll("[data-pool]").forEach(function(x){ x.classList.remove("gold"); }); b.classList.add("gold"); }; });
  $("n-cheatb").onclick = function(){ var v = $("n-cheati").value.trim(); if(!v) return; S.cheatEggs.push({t:"🤫 你的作弊彩蛋",d:v,isCheat:true}); $("n-cheati").value = ""; toast("🤫 已偷偷塞进扭蛋机！下把收网！"); };
  $("n-knob").onclick = function(){
    var m = $("n-gm"), k = $("n-knob"), res = $("n-gres");
    m.classList.add("rolling"); k.classList.add("spin"); res.classList.remove("show");
    setTimeout(function(){
      m.classList.remove("rolling"); k.classList.remove("spin");
      var pick = (S.cheatEggs.length && Math.random()<0.85) ? S.cheatEggs.shift() : POOLS[curPool][Math.floor(Math.random()*POOLS[curPool].length)];
      res.innerHTML = '<div style="font-size:12px;font-weight:800;color:#fef08a;margin-bottom:3px;">🔮 掉出彩蛋：【' + esc(pick.t) + '】</div><div style="font-size:11.2px;color:#f1f5f9;margin-bottom:8px;">' + esc(pick.d) + '</div><div class="n-row"><button class="n-btn red" id="n-accegg">✅ 接招</button><button class="n-btn gold" id="n-revegg">😈 耍赖反罚他做</button><button class="n-btn" id="n-reegg" style="flex:0 0 64px;">🔄 重扭</button></div>';
      res.classList.add("show");
      var tag = pick.isCheat ? ("作弊签「"+pick.d+"」") : pick.t;
      $("n-accegg").onclick = function(){ if(S.gachaPicked.indexOf("接招:"+tag)===-1){ S.gachaPicked.push("接招:"+tag); mark(); } toast("✅ 已接招写入小票！"); };
      $("n-revegg").onclick = function(){ if(S.gachaPicked.indexOf("耍赖反罚"+charName+"做:"+tag)===-1){ S.gachaPicked.push("耍赖反罚"+charName+"做:"+tag); mark(); } toast("😈 耍赖成功！反罚他做！"); };
      $("n-reegg").onclick = function(){ $("n-knob").click(); };
    }, 560);
  };

  /* === 极简奶油小票 === */
  function buildTicket(){
    var L = ["🎄 圣诞雪夜小票 · " + dateLabel];
    if(S.treeLit || S.treeOrns.length || S.treeWish || S.treeBackSeen){
      var tp = [];
      if(S.treeLit) tp.push("一起倒数点亮" + S.treeTheme + "圣诞树");
      if(S.treeOrns.length) tp.push("挂上" + S.treeOrns.join("、"));
      if(S.treeWish) tp.push("挂心愿牌「" + S.treeWish + "」");
      if(S.treeBackSeen) tp.push("在树背面发现了" + charName + "偷挂的秘密星牌");
      L.push("• 🎄 星河圣诞树：" + tp.join("；"));
    }
    if(S.fwCnt > 0 || S.fwWish) L.push("• 🎆 放了 " + Math.max(1, S.fwCnt) + " 发烟花" + (S.fwHeart?"(含爱心)":"") + (S.fwWish ? ("，许愿「"+S.fwWish+"」") : ""));
    if(S.bag.length) L.push("• 🛍️ 集市提袋：" + S.bag.join("、"));
    if(S.marketActs.length) L.push("• 🎪 街头互动：" + S.marketActs.join(" / "));
    if(S.photoDone) L.push("• 📸 圣诞四格：" + S.photoPoses.join(" → ") + "（题字：" + S.photoSign + "）");
    if(S.openedGifts.length){
      var gn = GIFTS.filter(function(g){ return S.openedGifts.indexOf(g.id)!==-1; }).map(function(g){ return g.name; });
      L.push("• 📦 摇盒拆开：" + gn.join("、"));
    }
    if(S.sockToHim || S.peekedSock){
      var sk = []; if(S.sockToHim) sk.push("往" + charName + "袜子偷塞「" + S.sockToHim + "」"); if(S.peekedSock) sk.push("偷翻了" + charName + "藏的袜子被纸条抓包");
      L.push("• 🧦 圣诞袜：" + sk.join("；"));
    }
    if(S.roastResult || S.wineServed || S.mistletoe || S.cabinWhisper){
      var cb = [];
      if(S.roastResult) cb.push("烤了" + S.roastResult + "喂给他");
      if(S.wineServed) cb.push(S.wineServed + "(微醺" + S.tipsy + "%)");
      if(S.mistletoe) cb.push("🌿 " + S.mistletoe);
      if(S.cabinWhisper) cb.push("贴耳说「" + S.cabinWhisper + "」");
      L.push("• 🔥 壁炉木屋：" + cb.join("｜"));
    }
    if(S.gachaPicked.length) L.push("• 🎰 扭蛋签：" + S.gachaPicked.join("、"));
    if(L.length === 1) L.push("• 拉着" + charName + "站在星河圣诞树下，准备一起过圣诞夜。");
    return L.join("\n");
  }

  $("n-openTkt").onclick = function(){ $("n-tpre").textContent = buildTicket(); $("n-mask").classList.add("show"); };
  $("n-tcls").onclick = function(){ $("n-mask").classList.remove("show"); };
  $("n-mask").onclick = function(e){ if(e.target === this) this.classList.remove("show"); };
  $("n-tcopy").onclick = function(){
    var txt = $("n-tpre").textContent;
    var ok = function(){ $("n-tcopy").textContent = "✅ 已复制！"; setTimeout(function(){ $("n-tcopy").textContent = "📋 复制发给" + charName; }, 1800); };
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(ok).catch(function(){ var ta=document.createElement("textarea"); ta.value=txt; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta); ok(); });
    } else { var ta=document.createElement("textarea"); ta.value=txt; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta); ok(); }
  };
})();
