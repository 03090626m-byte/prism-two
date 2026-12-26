/* LOVE COURT v2.0 · 最高恋爱审判庭（满配扩充版） | 原创作者：阿玥玥（禁二传二改/拆包商用） */
(function(){
  if(window.__LOVE_COURT_V2__) return;
  window.__LOVE_COURT_V2__ = true;

  var CFG = window.LOVE_COURT_DATA || window.PRISM_DATA || {};
  var charName = CFG.charName || "他";
  var userName = CFG.userName || "你";
  var caseTitle = CFG.caseTitle || "主审法官：" + userName + " · 最终解释权归原告所有";
  function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  var CSS = [
    ":root{--bg:#110609;--card:rgba(28,11,16,0.93);--card2:rgba(44,18,25,0.94);--bd:rgba(234,179,8,0.28);--gd:#f59e0b;--gd2:#fef08a;--red:#dc2626;--tx:#fdf6ee;--mu:#b99b9d;}",
    "*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}",
    "html,body{margin:0;padding:0;background:var(--bg);color:var(--tx);font-family:-apple-system,BlinkMacSystemFont,'PingFang SC','Helvetica Neue',sans-serif;font-size:13px;line-height:1.5;}",
    ".c-app{max-width:468px;margin:0 auto;min-height:100vh;padding-bottom:26px;position:relative;background:radial-gradient(circle at 50% 0%,rgba(190,18,60,0.28),transparent 44%),radial-gradient(circle at 15% 45%,rgba(217,119,6,0.12),transparent 40%),radial-gradient(circle at 88% 70%,rgba(153,27,27,0.18),transparent 44%),var(--bg);}",
    ".c-app.bang{animation:cbang .24s ease-out;}",
    "@keyframes cbang{0%{transform:translate(0,0);}20%{transform:translate(-3.5px,3px);}45%{transform:translate(3.5px,-2.5px);}70%{transform:translate(-2px,2px);}100%{transform:translate(0,0);}}",
    ".c-ofl{position:fixed;inset:0;z-index:80;pointer-events:none;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,rgba(220,38,38,0.45),rgba(17,6,9,0.74));opacity:0;transition:opacity .15s;}",
    ".c-ofl.show{opacity:1;}",
    ".c-oban{padding:10px 24px;border:3px solid #fef08a;border-radius:12px;background:linear-gradient(135deg,#dc2626,#7f1d1d);color:#fef08a;font-size:25px;font-weight:900;letter-spacing:3px;font-style:italic;box-shadow:0 0 40px rgba(220,38,38,0.85),0 8px 0 #450a0a;transform:rotate(-7deg) scale(.5);transition:transform .18s cubic-bezier(.2,1.5,.4,1);}",
    ".c-ofl.show .c-oban{transform:rotate(-7deg) scale(1);}",
    ".c-hdr{display:flex;justify-content:space-between;align-items:center;gap:6px;padding:9px 12px;border-bottom:1px solid var(--bd);background:rgba(16,6,9,0.94);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);position:sticky;top:0;z-index:35;}",
    ".c-ht{font-weight:900;font-size:13.5px;letter-spacing:.9px;color:var(--gd2);}",
    ".c-hs{font-size:10px;color:var(--mu);display:block;margin-top:-1px;max-width:215px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}",
    ".c-hr{display:flex;align-items:center;gap:5px;flex:0 0 auto;}",
    ".c-gcnt{font-size:10px;color:#fecaca;background:rgba(220,38,38,0.2);border:1px solid rgba(248,113,113,0.34);padding:3px 7px;border-radius:99px;font-variant-numeric:tabular-nums;}",
    ".c-rec{display:inline-flex;align-items:center;gap:4px;padding:4px 8.5px;border-radius:99px;border:1px solid rgba(253,224,71,0.5);background:linear-gradient(135deg,rgba(180,83,9,0.34),rgba(153,27,27,0.36));color:#fef08a;font-size:11px;font-weight:700;cursor:pointer;}",
    ".c-rbg{min-width:15px;height:15px;line-height:15px;text-align:center;border-radius:99px;background:#dc2626;color:#fff;font-size:9.5px;padding:0 4px;display:none;}",
    ".c-rbg.show{display:inline-block;}",
    ".c-stg{margin:9px 11px 8px;border-radius:17px;padding:12px;position:relative;overflow:hidden;border:1.5px solid rgba(251,191,36,0.42);background:repeating-linear-gradient(90deg,rgba(159,18,57,0.08) 0 18px,rgba(0,0,0,0.12) 18px 36px),radial-gradient(circle at 50% 18%,rgba(180,45,55,0.42),rgba(18,7,10,0.97) 74%);box-shadow:0 14px 36px rgba(0,0,0,0.7),inset 0 1px 0 rgba(254,240,138,0.25);}",
    ".c-crest{display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;}",
    ".c-cbg{font-size:10px;font-weight:700;color:var(--gd2);letter-spacing:.5px;background:rgba(12,4,7,0.68);padding:2.5px 9px;border-radius:99px;border:1px solid rgba(251,191,36,0.35);}",
    ".c-gav{position:relative;height:146px;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;user-select:none;touch-action:manipulation;}",
    ".c-spcv{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;}",
    ".c-gsvg{width:176px;height:122px;overflow:visible;position:relative;z-index:3;filter:drop-shadow(0 8px 14px rgba(0,0,0,0.6));}",
    ".c-garm{transform-origin:132px 94px;transition:transform .13s cubic-bezier(.3,1.55,.5,1);}",
    ".c-gav.hit .c-garm{transform:rotate(-35deg);}",
    ".c-sht{position:absolute;top:10px;right:8px;z-index:5;padding:4px 10px;border-radius:8px;border:2px solid #fde047;background:rgba(153,27,27,0.94);color:#fef08a;font-size:12.5px;font-weight:900;letter-spacing:1px;transform:rotate(8deg) scale(.4);opacity:0;pointer-events:none;transition:all .16s;}",
    ".c-sht.show{transform:rotate(-6deg) scale(1);opacity:1;}",
    ".c-scard{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;background:rgba(10,4,6,0.58);border:1px solid rgba(251,191,36,0.26);}",
    ".c-ssvg{width:58px;height:38px;flex:0 0 auto;}",
    ".c-sbeam{transform-origin:29px 11px;transition:transform .45s cubic-bezier(.2,1.4,.4,1);}",
    ".c-gbar{height:4.5px;border-radius:99px;background:rgba(255,255,255,0.1);overflow:hidden;margin-top:4px;}",
    ".c-gfill{height:100%;width:0%;background:linear-gradient(90deg,#f59e0b,#dc2626);transition:width .35s;}",
    ".c-nav{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;padding:2px 11px 4px;}",
    ".c-nb{padding:7.5px 2px;border-radius:10px;border:1px solid var(--bd);background:var(--card);color:var(--mu);font-size:10.8px;font-weight:800;cursor:pointer;text-align:center;}",
    ".c-nb.on{background:linear-gradient(155deg,rgba(180,83,9,0.56),rgba(136,19,55,0.68));border-color:var(--gd2);color:#fff;box-shadow:0 3px 12px rgba(180,83,9,0.28);}",
    ".c-card{margin:6px 11px 10px;padding:11px 12px;border-radius:15px;background:var(--card);border:1px solid var(--bd);}",
    ".c-hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:6px;}",
    ".c-st{font-weight:800;font-size:12.4px;color:var(--gd2);}",
    ".c-ss{font-size:10px;color:var(--mu);}",
    ".c-lbl{font-size:10.4px;color:var(--mu);margin:8px 0 5px;display:block;font-weight:600;}",
    ".c-row{display:flex;gap:6px;flex-wrap:wrap;}",
    ".c-btn{flex:1;padding:8px 8px;border-radius:9px;border:1px solid rgba(251,191,36,0.26);background:var(--card2);color:#fff;font-size:11.2px;font-weight:700;cursor:pointer;text-align:center;transition:transform .12s;}",
    ".c-btn:active{transform:scale(.96);}",
    ".c-btn.red{background:linear-gradient(135deg,#dc2626,#991b1b);border-color:rgba(254,202,202,0.48);}",
    ".c-btn.gold{background:rgba(245,158,11,0.24);border-color:rgba(251,191,36,0.58);color:#fef08a;}",
    ".c-btn.soft{background:rgba(16,185,129,0.16);border-color:rgba(52,211,153,0.42);color:#d1fae5;}",
    ".c-pill{padding:5px 9px;border-radius:99px;font-size:10.6px;cursor:pointer;background:var(--card2);border:1px solid rgba(255,255,255,0.1);color:#e9d8d9;transition:all .15s;}",
    ".c-pill.on{background:rgba(220,38,38,0.36);border-color:#f87171;color:#fff;font-weight:700;}",
    ".c-pill.gon{background:rgba(245,158,11,0.28);border-color:#fbbf24;color:#fef08a;font-weight:700;}",
    ".c-irow{display:flex;gap:6px;margin-top:8px;}",
    ".c-inp{flex:1;background:rgba(0,0,0,0.44);border:1px solid rgba(251,191,36,0.24);border-radius:9px;padding:7.5px 10px;color:#fff;font-size:12px;outline:none;}",
    ".c-inp:focus{border-color:var(--gd);}",
    ".c-evg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:6px;}",
    ".c-evi{padding:7px 2px;border-radius:10px;border:1px solid rgba(255,255,255,0.09);background:var(--card2);text-align:center;cursor:pointer;font-size:10px;color:#cbd5e1;transition:all .16s;}",
    ".c-evi.on{background:rgba(245,158,11,0.24);border-color:#fbbf24;color:#fef08a;font-weight:700;}",
    ".c-jg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px;}",
    ".c-jr{padding:7.5px 4px;border-radius:10px;border:1px solid rgba(251,191,36,0.22);background:rgba(12,5,8,0.65);text-align:center;transition:all .26s;}",
    ".c-jr.guilty{border-color:#f87171;background:rgba(185,28,28,0.28);transform:scale(1.02);}",
    ".c-jr.mercy{border-color:#34d399;background:rgba(16,185,129,0.2);}",
    ".c-jr.guilty .c-jv{color:#fca5a5;}.c-jr.mercy .c-jv{color:#6ee7b7;}",
    ".c-obtn{width:100%;padding:11px;border-radius:12px;border:2px solid #fef08a;margin-bottom:9px;background:linear-gradient(135deg,#ef4444,#991b1b);color:#fef08a;font-size:14px;font-weight:900;letter-spacing:1.5px;font-style:italic;cursor:pointer;box-shadow:0 5px 18px rgba(220,38,38,0.45);}",
    ".c-obtn:active{transform:scale(.96);}",
    ".c-ag{display:grid;grid-template-columns:1fr 1fr;gap:6px;}",
    ".c-ab{text-align:left;padding:8px 9px;border-radius:10px;border:1px solid rgba(255,255,255,0.08);background:var(--card2);color:#fff;cursor:pointer;}",
    ".c-ab:active{transform:scale(.97);border-color:var(--gd);}",
    ".c-lot{padding:11px;border-radius:12px;text-align:center;margin-bottom:9px;background:linear-gradient(160deg,rgba(153,27,27,0.3),rgba(20,8,12,0.88));border:1.5px dashed rgba(251,191,36,0.48);}",
    ".c-parch{position:relative;padding:14px 13px;border-radius:13px;margin-bottom:10px;overflow:hidden;background:radial-gradient(circle at 50% 20%,#fffbf0,#f2e2c2);color:#2d1a16;border:2px solid #b45309;box-shadow:inset 0 0 28px rgba(180,83,9,0.22),0 8px 24px rgba(0,0,0,0.45);}",
    ".c-parch::before{content:'';position:absolute;inset:4px;border:1px solid rgba(180,83,9,0.42);border-radius:9px;pointer-events:none;}",
    ".c-rstamp{position:absolute;right:14px;bottom:10px;width:86px;height:86px;border-radius:50%;border:3.2px solid rgba(220,38,38,0.88);display:flex;align-items:center;justify-content:center;text-align:center;color:rgba(220,38,38,0.94);font-weight:900;font-size:12px;line-height:1.25;transform:rotate(-16deg) scale(2.5);opacity:0;pointer-events:none;z-index:4;background:rgba(220,38,38,0.06);box-shadow:inset 0 0 0 2px rgba(220,38,38,0.34);}",
    ".c-rstamp.stamped{animation:csti .25s cubic-bezier(.15,1.25,.35,1) forwards;}",
    "@keyframes csti{0%{transform:rotate(-24deg) scale(2.7);opacity:0;}100%{transform:rotate(-14deg) scale(1);opacity:.94;}}",
    ".c-mask{display:none;position:fixed;inset:0;background:rgba(0,0,0,0.82);z-index:65;align-items:center;justify-content:center;padding:18px;}",
    ".c-mask.show{display:flex;}",
    ".c-tkt{width:100%;max-width:385px;background:#fffaf0;color:#2b1814;border-radius:16px;padding:15px;border:2px solid #b45309;box-shadow:0 18px 46px rgba(0,0,0,0.75);}",
    ".c-tpre{white-space:pre-wrap;font-size:12px;line-height:1.66;color:#3b221c;background:#f5e8d0;padding:10px 11px;border-radius:10px;margin:10px 0 12px;font-family:inherit;max-height:48vh;overflow-y:auto;}",
    ".c-tcopy{flex:1;padding:9.5px;border-radius:9px;border:none;background:linear-gradient(135deg,#dc2626,#991b1b);color:#fff;font-weight:700;font-size:12.2px;cursor:pointer;}",
    ".c-tcls{padding:9.5px 13px;border-radius:9px;border:1px solid #d6bfa0;background:transparent;color:#5c3d32;font-weight:600;cursor:pointer;}",
    ".c-toast{position:fixed;top:56px;left:50%;transform:translateX(-50%);z-index:75;background:rgba(153,27,27,0.96);color:#fef08a;padding:6px 13px;border-radius:99px;font-size:11.2px;font-weight:600;border:1px solid rgba(253,224,71,0.48);opacity:0;pointer-events:none;transition:all .24s;white-space:nowrap;max-width:90%;overflow:hidden;text-overflow:ellipsis;}",
    ".c-toast.show{opacity:1;top:64px;}"
  ].join("\n");
  var stEl=document.createElement("style"); stEl.textContent=CSS; document.head.appendChild(stEl);

  var root = document.getElementById("court-root") || document.getElementById("prism-root") || document.body;
  root.innerHTML =
    '<div class="c-toast" id="c-toast"></div><div class="c-ofl" id="c-ofl"><div class="c-oban" id="c-oban">💥 异议！OBJECTION!</div></div>' +
    '<div class="c-app" id="c-app">' +
      '<div class="c-hdr"><div><span class="c-ht">⚖️ SUPREME LOVE COURT</span><span class="c-hs">' + esc(caseTitle) + '</span></div>' +
        '<div class="c-hr"><span class="c-gcnt">🔨 <b id="c-gcnt">0</b></span><button class="c-rec" id="c-orec">🧾 判决书 <span class="c-rbg" id="c-rbg">0</span></button></div></div>' +
      '<div class="c-stg">' +
        '<div class="c-crest"><span class="c-cbg" id="c-mtag">🏛️ 闭门私审 · 案号 LC-520</span><button class="c-pill" id="c-mbtn" style="padding:2px 8px;font-size:10px;">切换模式(5)</button></div>' +
        '<div class="c-gav" id="c-gbox"><canvas class="c-spcv" id="c-spcv"></canvas><div class="c-sht" id="c-sht">💥 肃静！</div>' +
          '<svg class="c-gsvg" viewBox="0 0 180 125"><ellipse cx="64" cy="108" rx="42" ry="10.5" fill="#3a120f" stroke="#fbbf24" stroke-width="2"/><ellipse cx="64" cy="103" rx="34" ry="7" fill="#5e1d16"/>' +
          '<g class="c-garm"><rect x="64" y="42" width="90" height="11" rx="5" fill="#7c2d12" stroke="#fde68a" stroke-width="1.3" transform="rotate(26 120 75)"/><g transform="translate(66,40) rotate(-64)"><rect x="-25" y="-14.5" width="50" height="29" rx="6" fill="#991b1b" stroke="#fef08a" stroke-width="2.1"/><rect x="-15" y="-14.5" width="6.5" height="29" fill="#f59e0b" opacity="0.9"/><rect x="8.5" y="-14.5" width="6.5" height="29" fill="#f59e0b" opacity="0.9"/></g></g></svg>' +
          '<div style="font-size:10.3px;color:#fef08a;margin-top:-6px;position:relative;z-index:4;">👆 狂戳红木法槌敲响开庭 / 震慑被告！</div></div>' +
        '<div class="c-scard"><svg class="c-ssvg" viewBox="0 0 58 38"><line x1="29" y1="5" x2="29" y2="34" stroke="#fbbf24" stroke-width="2.6"/><rect x="18" y="33" width="22" height="3.2" rx="1.5" fill="#d97706"/><circle cx="29" cy="5" r="2.6" fill="#fef08a"/><g class="c-sbeam" id="c-sbeam"><line x1="6" y1="11" x2="52" y2="11" stroke="#fde68a" stroke-width="2.2"/><path d="M6,11 L1,23 L11,23 Z" fill="rgba(220,38,38,0.88)" stroke="#fef08a" stroke-width="1"/><path d="M52,11 L47,23 L57,23 Z" fill="rgba(16,185,129,0.78)" stroke="#fef08a" stroke-width="1"/></g></svg>' +
          '<div style="flex:1;min-width:0;"><div style="display:flex;justify-content:space-between;font-size:11.2px;font-weight:800;color:#fef08a;"><span id="c-glbl">⚖️ 待起诉</span><span id="c-gpct" style="color:#fca5a5;">0%</span></div><div class="c-gbar"><div class="c-gfill" id="c-gfill"></div></div><div style="font-size:9.8px;color:var(--mu);margin-top:3px;" id="c-gsub">每加一条罪状/证物/有罪票，天平重压倾斜</div></div></div>' +
      '</div>' +

      '<div class="c-nav" id="c-nav"><button class="c-nb on" data-p="charge">📜 起诉证物</button><button class="c-nb" data-p="trial">👥 陪审异议</button><button class="c-nb" data-p="bail">🎲 保释抽签</button><button class="c-nb" data-p="verdict">🔴 宣判落印</button></div>' +

      '<div id="cp-charge"><div class="c-card">' +
        '<div class="c-hd"><span class="c-st">📜 勾选起诉罪名（4大类32项 + 自由控诉）</span><span class="c-ss" id="c-chcnt">已选 0 项</span></div>' +
        '<div class="c-row" id="c-chcats" style="margin-bottom:7px;"><button class="c-pill gon" data-cc="cold">❄️ 敷衍高冷(8)</button><button class="c-pill" data-cc="jealous">🍋 吃醋双标(8)</button><button class="c-pill" data-cc="flirt">🔥 犯规撩人(8)</button><button class="c-pill" data-cc="stubborn">😈 嘴硬搞事(8)</button></div>' +
        '<div class="c-row" id="c-chpills" style="margin-bottom:6px;"></div>' +
        '<div class="c-irow"><input class="c-inp" id="c-cchinp" placeholder="✍️ 自由控诉' + esc(charName) + '的新罪名..." /><button class="c-btn red" id="c-cchbtn" style="flex:0 0 72px;">+ 起诉</button></div>' +
        '<span class="c-lbl">🔎 呈堂铁证物柜（12格铁证 + 自由补充）</span>' +
        '<div class="c-evg" id="c-evg"></div>' +
        '<div class="c-irow" style="margin-top:0;"><input class="c-inp" id="c-cevinp" placeholder="📎 补充具体呈堂铁证..." /><button class="c-btn gold" id="c-cevbtn" style="flex:0 0 72px;">递证物</button></div>' +
      '</div></div>' +

      '<div id="cp-trial" style="display:none;"><div class="c-card">' +
        '<button class="c-obtn" id="c-obtn">💥 拍桌大喊：异议！OBJECTION！</button>' +
        '<div class="c-hd"><span class="c-st">👥 9人吃瓜陪审团当庭亮票</span><span class="c-ss" id="c-jtally">尚未亮票</span></div>' +
        '<div class="c-jg" id="c-jg"></div>' +
        '<button class="c-btn gold" id="c-vbtn" style="width:100%;margin-bottom:10px;">🗳️ 全体 9 位陪审员翻牌投票！</button>' +
        '<div class="c-hd" style="margin-bottom:6px;"><span class="c-st">🎤 法庭质询与秩序压迫（10招）</span><span class="c-ss">零预设反应·随人设</span></div>' +
        '<div class="c-ag" id="c-tacts"></div>' +
        '<div class="c-irow"><input class="c-inp" id="c-askinp" placeholder="✍️ 当庭犀利追问一句（不准回避）..." /><button class="c-btn red" id="c-askbtn" style="flex:0 0 74px;">当庭追问</button></div>' +
      '</div></div>' +

      '<div id="cp-bail" style="display:none;"><div class="c-card">' +
        '<div class="c-hd"><span class="c-st">🎲 分类量刑抽签筒（3池共18签）</span><span class="c-ss">抽中直接入判</span></div>' +
        '<div class="c-row" id="c-lpools" style="margin-bottom:7px;"><button class="c-pill gon" data-lp="sweet">✨ 甜宠签(6)</button><button class="c-pill" data-lp="spicy">🌶️ 心跳辣签(6)</button><button class="c-pill" data-lp="funny">🤣 爆笑整活(6)</button></div>' +
        '<div class="c-lot"><div style="font-size:26px;">🎋</div><div style="font-size:12.4px;font-weight:800;color:#fef08a;min-height:22px;margin:6px 0;" id="c-lres">选好签池，摇筒抽一根量刑盲盒签！</div>' +
          '<div class="c-row"><button class="c-btn gold" id="c-dlot">🎲 摇筒抽一签</button><button class="c-btn red" id="c-alot" style="display:none;">✅ 写入判决书</button></div></div>' +
        '<div class="c-hd" style="margin-bottom:6px;"><span class="c-st">💳 认罪保释与和解协议（8项）</span><span class="c-ss">交出保释条件</span></div>' +
        '<div class="c-ag" id="c-bg"></div>' +
        '<div class="c-row" style="margin-top:9px;"><button class="c-btn red" id="c-addg">🔥 态度恶劣 · 罪加一等</button><button class="c-btn soft" id="c-merc">🙏 态度诚恳 · 酌情减刑</button></div>' +
      '</div></div>' +

      '<div id="cp-verdict" style="display:none;"><div class="c-card">' +
        '<div class="c-parch"><div style="text-align:center;font-size:10px;font-weight:800;color:#92400e;letter-spacing:2px;">✦ SUPREME COURT OF ROMANCE ✦</div>' +
          '<div style="text-align:center;font-weight:900;font-size:15px;color:#7f1d1d;letter-spacing:2.5px;border-bottom:1.5px double #b45309;padding-bottom:6px;margin:2px 0 8px;">最高恋爱法庭 · 宣判状</div>' +
          '<div style="font-size:11.6px;line-height:1.68;color:#3b231d;position:relative;z-index:2;" id="c-pbody"></div>' +
          '<div class="c-rstamp" id="c-rstamp">罪名成立<br>立即执行</div></div>' +
        '<span class="c-lbl" style="margin-top:0;">🔴 选择朱红法印（8款）：</span>' +
        '<div class="c-row" id="c-strow" style="margin-bottom:8px;">' +
          '<button class="c-pill on" data-st="罪名成立\\n立即执行">🔴 罪名成立·立即执行</button><button class="c-pill" data-st="当庭收押\\n罚亲十下">💋 当庭收押·罚亲</button>' +
          '<button class="c-pill" data-st="终生监禁\\n绑在身边">🔒 终生监禁·绑身边</button><button class="c-pill" data-st="没收手机\\n连夜查岗">📱 没收手机·查岗</button>' +
          '<button class="c-pill" data-st="交保候审\\n贴身监管">🟡 交保候审·监管</button><button class="c-pill" data-st="死缓改造\\n从重发落">🔥 死缓改造·重判</button>' +
          '<button class="c-pill" data-st="缓刑观察\\n以观后效">⚖️ 缓刑观察</button><button class="c-pill" data-st="无罪释放\\n抱抱和好">💚 无罪·抱抱和好</button>' +
        '</div>' +
        '<span class="c-lbl">⚖️ 勾选判罚条款（3大类24项 + 自定义）：</span>' +
        '<div class="c-row" id="c-pcats" style="margin-bottom:7px;"><button class="c-pill gon" data-pc="sweet">💋 甜蜜罚(8)</button><button class="c-pill" data-pc="spicy">🔥 心跳罚(8)</button><button class="c-pill" data-pc="funny">🤣 整活罚(8)</button></div>' +
        '<div class="c-row" id="c-ppills" style="margin-bottom:6px;"></div>' +
        '<div class="c-irow" style="margin-top:0;margin-bottom:10px;"><input class="c-inp" id="c-cpinp" placeholder="✍️ 自定义独家判罚条款..." /><button class="c-btn gold" id="c-cpbtn" style="flex:0 0 72px;">+ 写入</button></div>' +
        '<button class="c-btn red" id="c-slam" style="width:100%;padding:11px;font-size:13px;letter-spacing:1px;">🔴 砰！砸下朱红法印 · 宣判生效！</button>' +
      '</div></div>' +

      '<div class="c-mask" id="c-mask"><div class="c-tkt"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px dashed #d6bfa0;padding-bottom:8px;"><b style="font-size:13px;color:#991b1b;">⚖️ 最高恋爱法庭 · 极简判决书</b><span style="font-size:10px;color:#8c6d62;">立即传唤' + esc(charName) + '</span></div><pre class="c-tpre" id="c-tpre"></pre><div class="c-row"><button class="c-tcls" id="c-tcls">继续审理</button><button class="c-tcopy" id="c-tcopy">📋 复制传唤发给' + esc(charName) + '</button></div></div></div>' +
    '</div>';

  function $(id){ return document.getElementById(id); }
  function toast(m){ var e=$("c-toast"); e.textContent=m; e.classList.add("show"); clearTimeout(e._t); e._t=setTimeout(function(){ e.classList.remove("show"); },2100); }

  var MODES=["🏛️ 闭门私审 · 案号 LC-520","📺 全网直播审理 · 弹幕围观","🚨 深夜突击抓捕开庭","🛏️ 被窝特别巡回法庭","👑 豪门家法圆桌大审"];
  var SHOUTS=["💥 肃静！","🚫 驳回狡辩！","⚡ 罪加一等！","⚖️ 维持原判！","🔨 传被告听判！","🚨 证据确凿！"];
  var OBJS=["💥 异议！OBJECTION!","🚫 抗议无效！","⚡ 拆穿狡辩！","🔎 证据确凿！","🔨 驳回上诉！","😈 不许狡辩！"];

  var CH_BANK={
    cold:["回消息慢/敷衍已读乱回","嘴硬心软死活不肯低头","故意冷战装高冷耍脾气","不顾身体熬夜/不好好吃饭","擅自先斩后奏不报备","陪伴时间严重不足","答非所问转移话题","微信居然只回一个句号/嗯"],
    jealous:["暗暗吃飞醋却死活装没事","只准州官放火的双标吃醋","偷偷查岗还假装顺路路过","因为别人一句话阴阳怪气","占有欲爆棚却嘴硬不认账","眼神暗戳戳警告所有情敌","偷删/吃醋我夸别的帅哥","酸溜溜冷哼却说自己没生气"],
    flirt:["半夜乱撩人却不负责售后","眼神太勾人涉嫌非法心动","嗓音太低哑意图扰乱心神","故意靠太近引发心率超标","动不动摸头掐腰涉嫌犯规","穿衬衫解开两颗扣子恶意勾引","贴耳说悄悄话扰乱我理智","答应的小惊喜拖延未兑现"],
    stubborn:["偷偷藏心事与小秘密","明明错了还要强词夺理","故意逗我生气看我炸毛","偷拍我丑照还设成私人收藏","不经允许偷偷藏我小物件","嘴上说不要身体却很诚实","输了游戏企图赖账不认罚","明知故犯屡教不改"]
  };
  var EXH=[{ic:"📱",name:"微信截图"},{ic:"💓",name:"心率铁证"},{ic:"📸",name:"抓拍罪证"},{ic:"🎙️",name:"录音原声"},{ic:"🍷",name:"微醺酒证"},{ic:"👀",name:"目击证词"},{ic:"🧾",name:"小票证据"},{ic:"🎀",name:"贴身物证"},{ic:"📹",name:"监控回放"},{ic:"💬",name:"未发草稿"},{ic:"🚗",name:"车内留痕"},{ic:"📓",name:"私密备忘"}];
  var JURORS=[
    {name:"🐱 家里小猫",lines:["没给罐头，判有罪！","判他今晚老实陪睡！","甩尾巴：有罪成立！"]},
    {name:"🍵 吃瓜闺蜜",lines:["绝不姑息！直接重判！","重判+罚亲十下！","别被装无辜骗了！"]},
    {name:"💘 月老本人",lines:["红线绑死了，罚亲嘴！","当庭抱紧处理！","判处锁死不准逃！"]},
    {name:"🧠 你的理智",lines:["理性分析：确实欠管！","罪加一等别心软！","勉强给一票轻判吧…",true]},
    {name:"⚖️ 他的良心",lines:["良心掉线，投有罪！","他确实心虚我作证！","咳，其实他挺冤的",true]},
    {name:"🌬️ 路过空气",lines:["全宇宙一致判有罪！","空气都闻到醋味了！","有罪！快点盖章！"]},
    {name:"🧸 床头玩偶",lines:["我天天目击，有罪！","支持把主动权交原告！","赞成罚他哄睡！"]},
    {name:"📱 他的手机",lines:["备忘录全是罪证！","他偷偷看你主页8次！","实名举报他嘴硬！"]},
    {name:"☕ 熬夜咖啡",lines:["昨晚又熬夜，判重罚！","建议没收工作电脑！","体谅他辛苦给1票情",true]}
  ];
  var TACTS=[
    {t:"🔨 猛敲法槌驳回狡辩",d:"“不准转移话题，正面回答！”"},{t:"💡 强光聚光灯打脸审讯",d:"不许躲避灯光与眼神审视"},
    {t:"🤐 剥夺被告 1 分钟辩护权",d:"乖乖听完指控不准插嘴"},{t:"👀 令被告抬头直视法官",d:"“心虚什么？看着我眼睛说”"},
    {t:"💋 俯身凑近法台耳语施压",d:"用极近距离打乱被告节奏"},{t:"📋 令其当庭宣读认罪书",d:"一字一句不准含糊漏字"},
    {t:"🪑 传唤被告上证人席受审",d:"站到正中央接受全方位质询"},{t:"📱 当庭公开朗读肉麻记录",d:"羞耻处刑，看他耳朵红不红"},
    {t:"👔 暂扣领带/外套作为物证",d:"宣判前没收装备以防逃逸"},{t:"⚖️ 严厉敲桌勒令交出手机",d:"现场核验有没有藏小秘密"}
  ];
  var LOTS={
    sweet:["💋 当庭罚亲满十下，少一下重头再数！","🫂 今晚负责全程抱着哄睡，睡着前不准动","🙇 立刻换上原告指定的最甜称呼认真道歉","🍰 立刻赔罪投喂原告最爱的宵夜或甜品","💐 补送一份走心小惊喜并亲手写道歉卡片","🤝 当庭紧紧抱住原告满 60 秒不准松手"],
    spicy:["🔒 今晚接下来两小时主动权全归原告支配","🎙️ 贴着耳廓录一段极低哑的专属认错语音","💋 只准吻原告手背与锁骨，未准不许越界","🖤 罚戴丝带蒙眼 3 分钟听原告发号施令","🍷 罚喝一杯赔罪酒并用最诚恳的眼神求饶","📱 交出手机由主审法官自由抽查 15 分钟"],
    funny:["🦌 戴上丑萌发光发箍营业拍一张认罪大头照","💆 罚替主审法官捏肩捶腿伺候满半小时","🎵 面对面认真唱一段跑调也必须唱完的认错歌","📝 当场口头复述 5 遍“我错了以后全听你的”","🧎 单膝蹲在原告面前老实汇报今天干了什么","📸 配合原告拍一套最搞怪的认罪四宫格"]
  };
  var BAILS=[
    {t:"💋 亲吻抵债保释",d:"用足够诚意的吻换取当庭释放"},{t:"💳 上交奶茶/宵夜基金",d:"自愿缴纳高额甜蜜保释金"},
    {t:"📱 交手机检查15分钟",d:"以彻底坦白换取从轻发落"},{t:"🙇 当面服软撒娇求饶",d:"放下所有架子认真哄好原告"},
    {t:"✍️ 写保证书亲按手印",d:"立下字据承诺绝不再犯"},{t:"🎒 背原告走一圈抵罪",d:"以体力劳动折抵部分刑期"},
    {t:"🍳 今晚亲自下厨伺候",d:"包办夜宵、端茶倒水与吹头发"},{t:"📣 发一条专属认错动态",d:"公开表态原告永远是对的"}
  ];
  var PEN_BANK={
    sweet:["📝 当场深刻检讨不准敷衍","💋 罚当面亲满十下不准躲","🫂 今晚乖乖抱着哄睡","👑 本周无条件答应3个要求","🙇 换最甜称呼认真求原谅","🍰 赔罪买最爱宵夜/甜品","🤝 当庭抱紧1分钟不松手","💐 补送一份走心小惊喜"],
    spicy:["🔒 今晚主动权全归原告","🎙️ 录专属低哑认错语音","📱 交出手机抽查15分钟","🥂 罚自饮一杯赔罪微醺酒","💋 贴耳连说三遍最想听的话","🖤 接受原告任意一项蒙眼指令","👀 保持对视30秒不准先躲开","🎀 今晚穿戴由原告亲自决定"],
    funny:["🦌 戴丑萌发箍拍认罪照","💆 捏肩捶腿伺候半小时","✍️ 写下永不再犯保证书按手印","🎵 当场清唱一段认错歌","📱 把微信头像换成原告指定图1天","🧹 包揽本周全部跑腿拿外卖","🧎 老实蹲坐面前听完训话","📸 配合拍一张搞笑认罪自拍"]
  };

  var S={count:0,modeIdx:0,gavelCnt:0,guilt:0,chCat:"cold",charges:[],exhibits:[],jurySummary:"",objCnt:0,trialMoves:[],askQ:"",lotPool:"sweet",lastLot:"",bails:[],stampLabel:"罪名成立\n立即执行",penCat:"sweet",penalties:[],stamped:false};
  function mark(){ S.count++; var b=$("c-rbg"); b.textContent=S.count; b.classList.add("show"); }

  var spCv=$("c-spcv"), spCtx=spCv.getContext("2d"), spPts=[];
  function initSp(){ var b=$("c-gbox"); spCv.width=(b.clientWidth||360)*2; spCv.height=146*2; spCtx.setTransform(2,0,0,2,0,0); }
  initSp(); setTimeout(initSp,120);
  function burstSp(){ var cx=(spCv.width/2)*0.42, cy=110; for(var i=0;i<24;i++){ var a=-Math.PI+Math.random()*Math.PI,sp=1.8+Math.random()*4.2; spPts.push({x:cx,y:cy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-0.8,a:1,r:1.5+Math.random()*2.2,c:(i%2?"#fef08a":"#fb7185")}); } }
  (function loopSp(){ spCtx.clearRect(0,0,spCv.width/2,146); for(var i=spPts.length-1;i>=0;i--){ var p=spPts[i]; p.x+=p.vx; p.y+=p.vy; p.vy+=0.12; p.a-=0.03; if(p.a<=0){spPts.splice(i,1);continue;} spCtx.globalAlpha=p.a; spCtx.fillStyle=p.c; spCtx.beginPath(); spCtx.arc(p.x,p.y,p.r,0,6.28); spCtx.fill(); } spCtx.globalAlpha=1; requestAnimationFrame(loopSp); })();

  function updParch(){
    $("c-pbody").innerHTML =
      "<b>审理模式：</b>" + esc(MODES[S.modeIdx]) + "<br>" +
      "<b>控诉罪状：</b>" + esc(S.charges.length?S.charges.join("、"):"暂未勾选罪名") + "<br>" +
      (S.exhibits.length?("<b>呈堂铁证：</b>"+esc(S.exhibits.join("、"))+"<br>"):"") +
      (S.jurySummary?("<b>陪审合议：</b>"+esc(S.jurySummary)+"<br>"):"") +
      (S.bails.length?("<b>保释协议：</b>"+esc(S.bails.join(" / "))+"<br>"):"") +
      "<b>裁定刑罚：</b><span style='color:#991b1b;font-weight:800;'>"+esc(S.penalties.length?S.penalties.join("；"):"请在下方勾选或填写判罚条款")+"</span>";
  }
  function updScale(){
    var pct=Math.min(100,Math.max(0,Math.round(S.guilt*10))), deg=Math.max(-22,Math.min(22,-S.guilt*2.6));
    $("c-sbeam").style.transform="rotate("+deg+"deg)"; $("c-gpct").textContent=pct+"%"; $("c-gfill").style.width=pct+"%";
    $("c-glbl").textContent=pct===0?"⚖️ 待起诉（0 项罪状）":pct<40?"⚖️ 轻罪确立（建议小惩）":pct<75?"🔥 证据确凿（必须重判！）":"🚨 罪大恶极（天平已压穿！）";
    $("c-gsub").textContent="已诉 "+S.charges.length+" 罪 · 铁证 "+S.exhibits.length+" 件"+(S.jurySummary?(" · "+S.jurySummary):"");
    updParch();
  }
  function bang(sh){
    S.gavelCnt++; $("c-gcnt").textContent=S.gavelCnt; if(S.gavelCnt===1) mark();
    var gb=$("c-gbox"), st=$("c-sht"), app=$("c-app");
    gb.classList.add("hit"); app.classList.remove("bang"); void app.offsetWidth; app.classList.add("bang"); burstSp();
    st.textContent=sh||SHOUTS[S.gavelCnt%SHOUTS.length]; st.classList.add("show");
    setTimeout(function(){gb.classList.remove("hit");},140); clearTimeout(st._t); st._t=setTimeout(function(){st.classList.remove("show");},950);
  }
  $("c-gbox").onclick=function(){ bang(); };
  $("c-mbtn").onclick=function(){ S.modeIdx=(S.modeIdx+1)%MODES.length; $("c-mtag").textContent=MODES[S.modeIdx]; updParch(); toast("切换："+MODES[S.modeIdx]); };

  $("c-nav").querySelectorAll(".c-nb").forEach(function(b){ b.onclick=function(){ $("c-nav").querySelectorAll(".c-nb").forEach(function(x){x.classList.remove("on");}); b.classList.add("on"); var p=b.getAttribute("data-p"); ["charge","trial","bail","verdict"].forEach(function(k){$("cp-"+k).style.display=(k===p)?"block":"none";}); }; });

  function renCh(){
    $("c-chcnt").textContent="已选 "+S.charges.length+" 项";
    $("c-chpills").innerHTML=CH_BANK[S.chCat].map(function(c){return '<button class="c-pill '+(S.charges.indexOf(c)!==-1?"on":"")+'" data-ch="'+esc(c)+'">'+esc(c)+'</button>';}).join("");
    $("c-chpills").querySelectorAll("[data-ch]").forEach(function(b){ b.onclick=function(){ var v=b.getAttribute("data-ch"),i=S.charges.indexOf(v); if(i===-1){S.charges.push(v);S.guilt+=1.2;mark();}else{S.charges.splice(i,1);S.guilt=Math.max(0,S.guilt-1.2);} renCh(); updScale(); }; });
  }
  renCh();
  $("c-chcats").querySelectorAll("[data-cc]").forEach(function(b){ b.onclick=function(){ $("c-chcats").querySelectorAll("[data-cc]").forEach(function(x){x.classList.remove("gon");}); b.classList.add("gon"); S.chCat=b.getAttribute("data-cc"); renCh(); }; });
  $("c-cchbtn").onclick=function(){ var v=$("c-cchinp").value.trim(); if(!v)return; S.charges.push(v); S.guilt+=1.5; $("c-cchinp").value=""; mark(); renCh(); updScale(); toast("📜 已起诉："+v); };

  function renEv(){
    $("c-evg").innerHTML=EXH.map(function(e){var tag=e.ic+e.name,on=S.exhibits.indexOf(tag)!==-1; return '<div class="c-evi '+(on?"on":"")+'" data-ev="'+esc(tag)+'"><span style="font-size:15.5px;display:block;margin-bottom:2px;">'+e.ic+'</span>'+e.name+'</div>';}).join("");
    $("c-evg").querySelectorAll("[data-ev]").forEach(function(el){ el.onclick=function(){ var v=el.getAttribute("data-ev"),i=S.exhibits.indexOf(v); if(i===-1){S.exhibits.push(v);S.guilt+=0.8;mark();toast("📎 呈堂："+v);}else{S.exhibits.splice(i,1);S.guilt=Math.max(0,S.guilt-0.8);} renEv(); updScale(); }; });
  }
  renEv();
  $("c-cevbtn").onclick=function(){ var v=$("c-cevinp").value.trim(); if(!v)return; S.exhibits.push("📎 "+v); S.guilt+=1; $("c-cevinp").value=""; mark(); updScale(); toast("📎 证物已呈堂"); };

  $("c-jg").innerHTML=JURORS.map(function(j){return '<div class="c-jr"><div style="font-size:10.3px;font-weight:700;color:#fef3c7;">'+j.name+'</div><div class="c-jv" style="font-size:9.6px;margin-top:3px;font-weight:800;color:var(--mu);">等待亮票…</div></div>';}).join("");
  $("c-obtn").onclick=function(){ S.objCnt++; S.guilt+=1; mark(); bang("💥 异议！"); $("c-oban").textContent=OBJS[(S.objCnt-1)%OBJS.length]; $("c-ofl").classList.add("show"); setTimeout(function(){$("c-ofl").classList.remove("show");},720); updScale(); };
  $("c-vbtn").onclick=function(){
    var cards=$("c-jg").children, gc=0, mc=0; $("c-vbtn").disabled=true; $("c-vbtn").textContent="🗳️ 9位陪审员逐一亮票中…";
    JURORS.forEach(function(j,idx){
      setTimeout(function(){
        var hm=j.lines[j.lines.length-1]===true, pool=hm?j.lines.slice(0,-1):j.lines, pi=Math.floor(Math.random()*pool.length), isM=hm&&pi===pool.length-1;
        if(isM) mc++; else gc++;
        cards[idx].className="c-jr "+(isM?"mercy":"guilty"); cards[idx].querySelector(".c-jv").textContent=(isM?"🙏 ":"🔴 ")+pool[pi];
        if(idx===JURORS.length-1){ $("c-vbtn").disabled=false; $("c-vbtn").textContent="🔄 再次召集陪审团重投"; S.jurySummary="9人陪审团 "+gc+":"+mc+" 裁定有罪"; S.guilt+=gc*0.35; mark(); $("c-jtally").textContent=gc+" 有罪 : "+mc+" 求情"; bang("⚖️ "+gc+":"+mc+" 有罪！"); updScale(); }
      }, idx*190);
    });
  };

  $("c-tacts").innerHTML=TACTS.map(function(a,i){return '<button class="c-ab" data-ta="'+i+'"><b style="font-size:11px;display:block;">'+a.t+'</b><span style="font-size:9.5px;color:var(--mu);">'+a.d+'</span></button>';}).join("");
  $("c-tacts").querySelectorAll("[data-ta]").forEach(function(b){ b.onclick=function(){ var a=TACTS[parseInt(b.getAttribute("data-ta"),10)]; if(S.trialMoves.indexOf(a.t)===-1){S.trialMoves.push(a.t);mark();} S.guilt+=0.8; bang(a.t.slice(0,8)); updScale(); }; });
  $("c-askbtn").onclick=function(){ var v=$("c-askinp").value.trim(); if(!v)return; S.askQ=v; $("c-askinp").value=""; mark(); bang("🎤 当庭质问！"); toast("🎤 追问已入笔录"); };

  $("c-lpools").querySelectorAll("[data-lp]").forEach(function(b){ b.onclick=function(){ $("c-lpools").querySelectorAll("[data-lp]").forEach(function(x){x.classList.remove("gon");}); b.classList.add("gon"); S.lotPool=b.getAttribute("data-lp"); }; });
  $("c-dlot").onclick=function(){ var pool=LOTS[S.lotPool]; S.lastLot=pool[Math.floor(Math.random()*pool.length)]; $("c-lres").textContent="🎋 抽中：【"+S.lastLot+"】"; $("c-alot").style.display="block"; toast("🎲 抽中量刑盲盒签！"); };
  $("c-alot").onclick=function(){ if(S.lastLot&&S.penalties.indexOf(S.lastLot)===-1){S.penalties.push(S.lastLot);mark();renPen();updParch();} toast("✅ 已写入宣判状！"); };

  $("c-bg").innerHTML=BAILS.map(function(b,i){return '<button class="c-ab" data-bl="'+i+'"><b style="font-size:11px;display:block;">'+b.t+'</b><span style="font-size:9.5px;color:var(--mu);">'+b.d+'</span></button>';}).join("");
  $("c-bg").querySelectorAll("[data-bl]").forEach(function(b){ b.onclick=function(){ var x=BAILS[parseInt(b.getAttribute("data-bl"),10)]; if(S.bails.indexOf(x.t)===-1){S.bails.push(x.t);mark();} updParch(); toast("💳 保释协议："+x.t); }; });
  $("c-addg").onclick=function(){ S.guilt+=2; S.trialMoves.push("判定态度恶劣·罪加一等"); mark(); bang("🔥 罪加一等！"); updScale(); };
  $("c-merc").onclick=function(){ S.guilt=Math.max(0,S.guilt-2); S.trialMoves.push("态度诚恳·酌情减轻量刑"); mark(); updScale(); toast("🙏 天平已向轻判回摆"); };

  function renPen(){
    $("c-ppills").innerHTML=PEN_BANK[S.penCat].map(function(p){return '<button class="c-pill '+(S.penalties.indexOf(p)!==-1?"on":"")+'" data-pn="'+esc(p)+'">'+esc(p)+'</button>';}).join("");
    $("c-ppills").querySelectorAll("[data-pn]").forEach(function(b){ b.onclick=function(){ var v=b.getAttribute("data-pn"),i=S.penalties.indexOf(v); if(i===-1){S.penalties.push(v);mark();}else S.penalties.splice(i,1); renPen(); updParch(); }; });
  }
  renPen();
  $("c-pcats").querySelectorAll("[data-pc]").forEach(function(b){ b.onclick=function(){ $("c-pcats").querySelectorAll("[data-pc]").forEach(function(x){x.classList.remove("gon");}); b.classList.add("gon"); S.penCat=b.getAttribute("data-pc"); renPen(); }; });
  $("c-cpbtn").onclick=function(){ var v=$("c-cpinp").value.trim(); if(!v)return; S.penalties.push("⚖️ "+v); $("c-cpinp").value=""; mark(); renPen(); updParch(); toast("⚖️ 已写入宣判状"); };
  $("c-strow").querySelectorAll("[data-st]").forEach(function(b){ b.onclick=function(){ $("c-strow").querySelectorAll("[data-st]").forEach(function(x){x.classList.remove("on");}); b.classList.add("on"); S.stampLabel=b.getAttribute("data-st").replace("\\n","\n"); $("c-rstamp").innerHTML=S.stampLabel.replace("\n","<br>"); }; });
  $("c-slam").onclick=function(){ var st=$("c-rstamp"); st.innerHTML=S.stampLabel.replace("\n","<br>"); st.classList.remove("stamped"); void st.offsetWidth; st.classList.add("stamped"); S.stamped=true; mark(); bang("🔴 宣判生效！"); toast("🔴 朱红法印已落！快点右上角发给"+charName); };
  updScale();

  function buildTkt(){
    var L=["⚖️ 最高恋爱法庭判决书｜"+MODES[S.modeIdx]+"（敲锤×"+S.gavelCnt+"）"];
    if(S.charges.length) L.push("• 📜 起诉罪状："+S.charges.join("、"));
    if(S.exhibits.length) L.push("• 🔎 呈堂铁证："+S.exhibits.join(" / "));
    if(S.jurySummary) L.push("• 👥 陪审合议："+S.jurySummary);
    if(S.objCnt||S.trialMoves.length||S.askQ){ var tm=[]; if(S.objCnt) tm.push("拍桌大喊异议×"+S.objCnt); tm=tm.concat(S.trialMoves.slice(-3)); if(S.askQ) tm.push("当庭质问「"+S.askQ+"」"); L.push("• 🎤 庭审交锋："+tm.join("；")); }
    if(S.bails.length) L.push("• 💳 保释协议："+S.bails.join(" / "));
    if(S.penalties.length) L.push("• ⚖️ 裁定刑罚："+S.penalties.join("；"));
    L.push("• 🔴 终审落印：【"+S.stampLabel.replace("\n","·")+"】"+(S.stamped?"（已盖朱红大印立即生效）":"（待当庭宣判）"));
    return L.join("\n");
  }
  $("c-orec").onclick=function(){ $("c-tpre").textContent=buildTkt(); $("c-mask").classList.add("show"); };
  $("c-tcls").onclick=function(){ $("c-mask").classList.remove("show"); };
  $("c-mask").onclick=function(e){ if(e.target===this) this.classList.remove("show"); };
  $("c-tcopy").onclick=function(){
    var txt=$("c-tpre").textContent, ok=function(){ $("c-tcopy").textContent="✅ 已复制！快扔给"+charName; setTimeout(function(){ $("c-tcopy").textContent="📋 复制传唤发给"+charName; },1800); };
    if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok).catch(function(){var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand("copy");document.body.removeChild(ta);ok();});
    else{var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand("copy");document.body.removeChild(ta);ok();}
  };
})();
