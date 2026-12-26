/* SUNSET PARK v2.0 · 梦幻星光有声游乐场（5曲4声部配乐·湖面倒影·抓娃扎球·10项目·集章） | 原创作者：阿玥玥（禁二传二改/拆包商用） */
(function(){
  if(window.__SUNSET_PARK_V2__) return;
  window.__SUNSET_PARK_V2__ = true;

  var CFG = window.PARK_DATA || window.PRISM_DATA || {};
  var charName = CFG.charName || "他";
  var parkTitle = CFG.parkTitle || "SUNSET PARK";
  var initTime = (CFG.initTime==="day"||CFG.initTime==="night") ? CFG.initTime : "sunset";
  function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  var CSS = [
    ":root{--bg:#091124;--card:rgba(15,24,46,0.88);--card2:rgba(24,38,68,0.92);--bd:rgba(253,224,71,0.24);--acc:#f59e0b;--acc2:#fef08a;--tx:#f8fafc;--mu:#a2b6d1;}",
    "body.p-day{--bg:#0d3b66;--card:rgba(13,52,92,0.84);--card2:rgba(20,72,122,0.9);--bd:rgba(186,230,253,0.36);--acc:#38bdf8;--acc2:#fef9c3;--mu:#bae6fd;}",
    "body.p-sunset{--bg:#281026;--card:rgba(48,19,40,0.88);--card2:rgba(70,27,54,0.92);--bd:rgba(251,146,60,0.36);--acc:#fb923c;--acc2:#fde68a;--mu:#e9bcc9;}",
    "*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}",
    "html,body{margin:0;padding:0;background:var(--bg);color:var(--tx);font-family:-apple-system,BlinkMacSystemFont,'PingFang SC','Helvetica Neue',sans-serif;font-size:13px;line-height:1.5;transition:background .5s ease;}",
    ".p-app{max-width:468px;margin:0 auto;min-height:100vh;padding-bottom:26px;}",
    ".p-hdr{display:flex;justify-content:space-between;align-items:center;gap:5px;padding:8px 11px;border-bottom:1px solid var(--bd);background:rgba(8,14,28,0.84);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);position:sticky;top:0;z-index:35;}",
    ".p-ht{font-weight:900;font-size:13.2px;letter-spacing:.4px;color:var(--acc2);}",
    ".p-hs{font-size:9.8px;color:var(--mu);display:block;margin-top:-1px;max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}",
    ".p-hr{display:flex;align-items:center;gap:4.5px;flex:0 0 auto;}",
    ".p-bgm{display:inline-flex;align-items:center;gap:3px;padding:4px 8px;border-radius:99px;border:1px solid rgba(186,230,253,0.4);background:rgba(56,189,248,0.18);color:#e0f2fe;font-size:10.4px;font-weight:700;cursor:pointer;}",
    ".p-bgm.on{border-color:#fde047;background:linear-gradient(135deg,rgba(245,158,11,0.4),rgba(236,72,153,0.4));color:#fef08a;box-shadow:0 0 12px rgba(253,224,71,0.38);}",
    ".p-bnxt{padding:4px 7px;border-radius:99px;border:1px solid var(--bd);background:rgba(255,255,255,0.08);color:#fef08a;font-size:10.2px;font-weight:700;cursor:pointer;}",
    ".p-rec{display:inline-flex;align-items:center;gap:4px;padding:4px 8px;border-radius:99px;border:1px solid rgba(253,224,71,0.5);background:linear-gradient(135deg,rgba(244,63,94,0.28),rgba(245,158,11,0.28));color:#fef08a;font-size:10.6px;font-weight:700;cursor:pointer;}",
    ".p-rbg{min-width:15px;height:15px;line-height:15px;text-align:center;border-radius:99px;background:#f43f5e;color:#fff;font-size:9.5px;padding:0 4px;display:none;}",
    ".p-rbg.show{display:inline-block;}",
    ".p-eq{display:inline-flex;align-items:flex-end;gap:1.5px;height:10px;margin-right:2px;}",
    ".p-eq span{width:2px;height:3px;background:#fef08a;border-radius:2px;}",
    ".p-bgm.on .p-eq span{animation:peqb .55s infinite alternate ease-in-out;}",
    ".p-bgm.on .p-eq span:nth-child(2){animation-delay:.18s;}.p-bgm.on .p-eq span:nth-child(3){animation-delay:.35s;}",
    "@keyframes peqb{0%{height:2.5px;}100%{height:10px;}}",
    ".p-sw{padding:9px 11px 6px;}",
    ".p-sbox{position:relative;width:100%;height:234px;border-radius:17px;overflow:hidden;border:1.5px solid var(--bd);box-shadow:0 14px 36px rgba(0,0,0,0.55);touch-action:none;user-select:none;}",
    ".p-sbox canvas{position:absolute;inset:0;width:100%;height:100%;display:block;}",
    ".p-shud{position:absolute;top:8px;left:9px;right:9px;z-index:5;display:flex;justify-content:space-between;pointer-events:none;}",
    ".p-sbg{font-size:10px;font-weight:700;color:#fff;background:rgba(6,10,20,0.48);border:1px solid rgba(255,255,255,0.22);padding:2.5px 9px;border-radius:99px;backdrop-filter:blur(6px);}",
    ".p-stip{position:absolute;bottom:7px;left:50%;transform:translateX(-50%);z-index:5;background:rgba(6,10,20,0.56);color:#fef9c3;padding:2px 10px;border-radius:99px;font-size:10px;white-space:nowrap;pointer-events:none;max-width:94%;overflow:hidden;text-overflow:ellipsis;}",
    ".p-trow{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:2px 11px 7px;}",
    ".p-tbtn{padding:6.5px 4px;border-radius:10px;border:1px solid var(--bd);background:var(--card);color:var(--mu);font-size:11px;font-weight:800;cursor:pointer;text-align:center;transition:all .2s;}",
    ".p-tbtn.on{background:linear-gradient(135deg,#f59e0b,#ec4899);border-color:#fef08a;color:#fff;box-shadow:0 3px 14px rgba(245,158,11,0.38);}",
    ".p-nav{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;padding:0 11px 4px;}",
    ".p-nb{padding:7.5px 2px;border-radius:10px;border:1px solid var(--bd);background:var(--card);color:var(--mu);font-size:10.8px;font-weight:800;cursor:pointer;text-align:center;}",
    ".p-nb.on{background:linear-gradient(155deg,rgba(244,63,94,0.6),rgba(217,119,6,0.6));border-color:#fef08a;color:#fff;}",
    ".p-card{margin:6px 11px 10px;padding:11px 12px;border-radius:15px;background:var(--card);border:1px solid var(--bd);backdrop-filter:blur(10px);}",
    ".p-hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:6px;}",
    ".p-st{font-weight:800;font-size:12.4px;color:var(--acc2);}",
    ".p-ss{font-size:10px;color:var(--mu);}",
    ".p-row{display:flex;gap:6px;flex-wrap:wrap;}",
    ".p-btn{flex:1;padding:8px 8px;border-radius:9px;border:1px solid rgba(255,255,255,0.16);background:var(--card2);color:#fff;font-size:11.2px;font-weight:700;cursor:pointer;text-align:center;transition:transform .12s;}",
    ".p-btn:active{transform:scale(.95);}",
    ".p-btn.pink{background:linear-gradient(135deg,#f43f5e,#e11d48);border-color:rgba(254,205,211,0.5);}",
    ".p-btn.gold{background:rgba(245,158,11,0.26);border-color:rgba(253,224,71,0.58);color:#fef08a;}",
    ".p-btn.sky{background:linear-gradient(135deg,#0284c7,#2563eb);border-color:rgba(186,230,253,0.48);}",
    ".p-pill{padding:5px 9px;border-radius:99px;font-size:10.7px;cursor:pointer;background:var(--card2);border:1px solid rgba(255,255,255,0.12);color:#e2e8f0;transition:all .15s;}",
    ".p-pill.on{background:rgba(244,63,94,0.38);border-color:#fda4af;color:#fff;font-weight:700;}",
    ".p-irow{display:flex;gap:6px;margin-top:7px;}",
    ".p-inp{flex:1;background:rgba(0,0,0,0.38);border:1px solid var(--bd);border-radius:9px;padding:7.5px 10px;color:#fff;font-size:12px;outline:none;}",
    ".p-inp:focus{border-color:#fde047;}",
    ".p-ssw{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:9px;}",
    ".p-ccab{position:relative;width:100%;height:218px;border-radius:14px;overflow:hidden;border:2px solid rgba(251,113,133,0.58);background:linear-gradient(180deg,#1f1038 0%,#2d184b 68%,#411d59 100%);margin-bottom:8px;}",
    ".p-ccab canvas{width:100%;height:100%;display:block;}",
    ".p-cctl{display:grid;grid-template-columns:1fr 1fr 1.5fr;gap:7px;margin-bottom:8px;}",
    ".p-cpad{padding:10px 6px;border-radius:11px;border:1.5px solid rgba(254,240,138,0.48);background:var(--card2);color:#fff;font-size:12.5px;font-weight:900;cursor:pointer;user-select:none;}",
    ".p-cpad:active{transform:scale(.95);}",
    ".p-cdrp{background:linear-gradient(135deg,#f43f5e,#be123c);border-color:#fef08a;}",
    ".p-pstr{padding:7.5px 10px;border-radius:10px;background:rgba(245,158,11,0.12);border:1px dashed rgba(253,224,71,0.44);font-size:11px;color:#fef3c7;}",
    ".p-dwall{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:11px;border-radius:14px;background:radial-gradient(circle at 50% 25%,rgba(244,63,94,0.22),rgba(14,18,36,0.92));border:1.5px solid rgba(253,224,71,0.35);margin-bottom:9px;}",
    ".p-bln{aspect-ratio:1/1.05;border-radius:50% 50% 48% 48%;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:18px;box-shadow:inset -5px -6px 12px rgba(0,0,0,0.28),0 4px 12px rgba(0,0,0,0.35);animation:pbob 2.2s ease-in-out infinite alternate;}",
    ".p-bln:nth-child(even){animation-delay:.7s;}",
    "@keyframes pbob{0%{transform:translateY(0);}100%{transform:translateY(-5px);}}",
    ".p-bln.pop{animation:none;background:rgba(255,255,255,0.06)!important;box-shadow:none;border:1px dashed rgba(255,255,255,0.18);font-size:11.5px;color:#fef08a;font-weight:800;}",
    ".p-ag{display:grid;grid-template-columns:1fr 1fr;gap:6px;}",
    ".p-ab{text-align:left;padding:8px 9px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:var(--card2);color:#fff;cursor:pointer;}",
    ".p-ab:active{transform:scale(.97);border-color:#fde047;}",
    ".p-ab.done{border-color:rgba(253,224,71,0.58);background:rgba(245,158,11,0.16);}",
    ".p-wbar{padding:10px;border-radius:12px;background:rgba(0,0,0,0.28);border:1px solid var(--bd);margin-top:9px;}",
    ".p-wbar input{width:100%;accent-color:#fb923c;margin:5px 0 7px;}",
    ".p-ccrd{padding:10px;border-radius:12px;background:linear-gradient(145deg,#1f1233,#0d1324);border:1.5px dashed rgba(251,113,133,0.52);margin-top:9px;}",
    ".p-stg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:9px;}",
    ".p-ssl{padding:8px 4px;border-radius:11px;border:1.5px dashed rgba(255,255,255,0.16);background:rgba(0,0,0,0.24);text-align:center;font-size:10.3px;color:var(--mu);}",
    ".p-ssl.got{border-style:solid;border-color:#fde047;background:rgba(245,158,11,0.2);color:#fef08a;font-weight:800;transform:rotate(-2deg);}",
    ".p-mask{display:none;position:fixed;inset:0;background:rgba(0,0,0,0.8);z-index:65;align-items:center;justify-content:center;padding:18px;}",
    ".p-mask.show{display:flex;}",
    ".p-tkt{width:100%;max-width:385px;background:#fffbf2;color:#2b1814;border-radius:16px;padding:15px;border:2px solid #f59e0b;box-shadow:0 18px 46px rgba(0,0,0,0.68);}",
    ".p-tpre{white-space:pre-wrap;font-size:12px;line-height:1.66;color:#3b221c;background:#f6ebd6;padding:10px 11px;border-radius:10px;margin:10px 0 12px;font-family:inherit;max-height:48vh;overflow-y:auto;}",
    ".p-tcopy{flex:1;padding:9.5px;border-radius:9px;border:none;background:linear-gradient(135deg,#f43f5e,#e11d48);color:#fff;font-weight:700;font-size:12.2px;cursor:pointer;}",
    ".p-tcls{padding:9.5px 13px;border-radius:9px;border:1px solid #d6bfa0;background:transparent;color:#5c3d32;font-weight:600;cursor:pointer;}",
    ".p-toast{position:fixed;top:56px;left:50%;transform:translateX(-50%);z-index:75;background:rgba(225,29,72,0.96);color:#fef08a;padding:6px 13px;border-radius:99px;font-size:11.2px;font-weight:600;border:1px solid rgba(253,224,71,0.48);opacity:0;pointer-events:none;transition:all .24s;white-space:nowrap;max-width:90%;overflow:hidden;text-overflow:ellipsis;}",
    ".p-toast.show{opacity:1;top:64px;}"
  ].join("\n");
  var stEl=document.createElement("style"); stEl.textContent=CSS; document.head.appendChild(stEl);

  var root = document.getElementById("park-root") || document.getElementById("prism-root") || document.body;
  root.innerHTML =
    '<div class="p-toast" id="p-toast"></div><div class="p-app">' +
      '<div class="p-hdr"><div><span class="p-ht">🎡 ' + esc(parkTitle) + '</span><span class="p-hs" id="p-bsub">🔇 点右侧开启 5 曲环绕配乐</span></div>' +
        '<div class="p-hr"><button class="p-bgm" id="p-btog"><span class="p-eq"><span></span><span></span><span></span></span>开配乐</button><button class="p-bnxt" id="p-bnxt">⏭ 切曲</button><button class="p-rec" id="p-orec">🧾 票根 <span class="p-rbg" id="p-rbg">0</span></button></div></div>' +
      '<div class="p-sw"><div class="p-sbox" id="p-sbox"><canvas id="p-scv"></canvas>' +
        '<div class="p-shud"><span class="p-sbg" id="p-sbg">🌅 橘子海落日 · 17:45</span><span class="p-sbg" id="p-sex">🛂 印章 0/6</span></div>' +
        '<div class="p-stip" id="p-stip">🎵 点「开配乐」与「切曲」试听 5 首大音量多乐器配乐！</div></div></div>' +
      '<div class="p-trow" id="p-trow"><button class="p-tbtn" data-tm="day">☀️ 晴空白云</button><button class="p-tbtn" data-tm="sunset">🌅 橘子海落日</button><button class="p-tbtn" data-tm="night">🎆 城堡烟花夜</button></div>' +
      '<div class="p-nav" id="p-nav"><button class="p-nb on" data-p="arcade">🕹️ 抓娃扎球</button><button class="p-nb" data-p="rides">🎢 10大项目</button><button class="p-nb" data-p="food">🍿 吃喝头箍</button><button class="p-nb" data-p="show">🎆 巡游护照</button></div>' +

      '<div id="pp-arcade"><div class="p-card"><div class="p-ssw" id="p-atabs"><button class="p-btn pink" data-at="claw">🕹️ 巨型抓娃娃机(8只)</button><button class="p-btn" data-at="dart">🎯 飞镖扎气球赢巨熊</button></div>' +
        '<div id="p-aclaw"><div class="p-hd"><span class="p-st">🕹️ 乐园娃娃机（含稀有👑金冠熊！）</span><span class="p-ss" id="p-cmode">你亲自操控</span></div>' +
          '<div class="p-ccab" id="p-cbox"><canvas id="p-ccv"></canvas></div>' +
          '<div class="p-cctl"><button class="p-cpad" id="p-left">◀ 左移</button><button class="p-cpad" id="p-right">右移 ▶</button><button class="p-cpad p-cdrp" id="p-drop">⬇️ 落爪抓取！</button></div>' +
          '<div class="p-row" style="margin-bottom:8px;"><button class="p-btn gold" id="p-ast">👀 嫌爪子松 · 换' + esc(charName) + '接手帮抓！</button><button class="p-btn" id="p-ref" style="flex:0 0 82px;">🔄 补满8只</button></div></div>' +
        '<div id="p-adart" style="display:none;"><div class="p-hd"><span class="p-st">🎯 游园飞镖扎气球（满80分赢巨熊！）</span><span class="p-ss" id="p-dhud">剩余 5 镖 · 0 分</span></div>' +
          '<div class="p-dwall" id="p-dwall"></div>' +
          '<div class="p-row" style="margin-bottom:8px;"><button class="p-btn gold" id="p-dast">🎯 把飞镖塞给' + esc(charName) + '露一手！</button><button class="p-btn" id="p-drst" style="flex:0 0 82px;">🔄 再来一局</button></div></div>' +
        '<div class="p-pstr" id="p-pstr">🎁 游艺战利品袋：还是空的，快去抓娃娃或扎气球！</div></div></div>' +

      '<div id="pp-rides" style="display:none;"><div class="p-card"><div class="p-hd"><span class="p-st">🎢 乐园 10 大王牌项目打卡</span><span class="p-ss">零预设反应·随人设</span></div>' +
        '<div class="p-ag" id="p-rgrid"></div>' +
        '<div class="p-wbar"><div class="p-hd" style="margin-bottom:2px;"><span class="p-st">🎡 摩天轮轿厢升空台</span><span class="p-ss" id="p-altt">高度 20m</span></div>' +
          '<input type="range" id="p-alts" min="0" max="120" value="20" />' +
          '<div class="p-row" id="p-copts" style="margin-bottom:7px;"><button class="p-pill" data-co="选了全透明玻璃底轿厢">🪟 全透明底</button><button class="p-pill" data-co="轿厢连蓝牙放两个人的歌">🎵 连蓝牙放歌</button><button class="p-pill" data-co="在120m最高点停驻对视">✨ 最高点对视</button></div>' +
          '<button class="p-btn pink" id="p-peak" style="width:100%;">✨ 直接升到 120m 云端最高点！</button></div>' +
        '<div class="p-ccrd"><div class="p-hd" style="margin-bottom:4px;"><span class="p-st">📸 过山车俯冲出口抓拍大屏</span><span class="p-ss">选或自写两人抓拍</span></div>' +
          '<div class="p-row" id="p-pcos" style="margin-bottom:6px;"><button class="p-pill on" data-cp="我闭眼尖叫紧抓他衣袖，他淡定伸手护住我帽子">😱 尖叫/护帽</button><button class="p-pill" data-cp="俩人迎风吹成表情包笑到变形">🤣 迎风表情包</button><button class="p-pill" data-cp="高空骤降强行对着镜头比耶糊成残影">✌️ 强行比耶</button><button class="p-pill" data-cp="我偷偷偏头看他，恰好撞上他也在看我">👀 空中偷看</button></div>' +
          '<div class="p-irow" style="margin-top:0;"><input class="p-inp" id="p-ccin" placeholder="✍️ 自由填写抓拍画面里你俩的表情..." /><button class="p-btn pink" id="p-bph" style="flex:0 0 88px;">印出塞兜</button></div></div></div></div>' +

      '<div id="pp-food" style="display:none;"><div class="p-card"><div class="p-hd"><span class="p-st">🎀 头箍与发光泡泡机试戴区（10款）</span><span class="p-ss">先选款再扣头上</span></div>' +
        '<div class="p-row" id="p-hats" style="margin-bottom:8px;"></div>' +
        '<div class="p-row" style="margin-bottom:10px;"><button class="p-btn gold" id="p-hme">✨ 自己戴</button><button class="p-btn pink" id="p-hhim">😈 强行扣' + esc(charName) + '头上</button><button class="p-btn sky" id="p-hpr">💞 买同款一起戴</button></div>' +
        '<div class="p-hd" style="margin-bottom:6px;"><span class="p-st">🍿 园区限定美食餐车（10款）</span><span class="p-ss">边排队边炫</span></div><div class="p-ag" id="p-fgrid"></div></div></div>' +

      '<div id="pp-show" style="display:none;"><div class="p-card"><div class="p-hd"><span class="p-st">🛂 游园纪念集章护照</span><span class="p-ss" id="p-ssub">玩满项目自动盖章</span></div>' +
        '<div class="p-stg" id="p-sgrid"></div>' +
        '<div class="p-hd" style="margin-bottom:6px;"><span class="p-st">🎆 盛大花车巡游 & 闭园城堡烟花秀</span><span class="p-ss">配乐+震撼烟花音效</span></div>' +
        '<div class="p-row" style="margin-bottom:9px;"><button class="p-btn sky" id="p-par">🎺 看花车大巡游</button><button class="p-btn pink" id="p-cfw">🎆 切夜场·放城堡烟花雨！</button></div>' +
        '<div class="p-ag" id="p-sacts"></div>' +
        '<div class="p-irow"><input class="p-inp" id="p-sayin" placeholder="✍️ 在摩天轮顶/落日风里/烟花声中对' + esc(charName) + '说句话..." /><button class="p-btn pink" id="p-saybt" style="flex:0 0 72px;">对TA说</button></div></div></div>' +

      '<div class="p-mask" id="p-mask"><div class="p-tkt"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px dashed #d6bfa0;padding-bottom:8px;"><b style="font-size:13px;color:#be123c;">🎡 ' + esc(parkTitle) + ' · 游园票根</b><span style="font-size:10px;color:#8c6d62;">反应随人设</span></div><pre class="p-tpre" id="p-tpre"></pre><div class="p-row"><button class="p-tcls" id="p-tcls">继续逛园</button><button class="p-tcopy" id="p-tcopy">📋 复制发给' + esc(charName) + '</button></div></div></div>' +
    '</div>';

  function $(id){ return document.getElementById(id); }
  function toast(m){ var e=$("p-toast"); e.textContent=m; e.classList.add("show"); clearTimeout(e._t); e._t=setTimeout(function(){ e.classList.remove("show"); },2100); }

  /* === 4声部动态压缩配乐与音效引擎（5曲） === */
  var AC=null, masterG=null, comp=null, noiseBuf=null, bgmOn=false, bgmIv=null, stepIdx=0;
  var curTrackIdx = initTime==="day" ? 0 : initTime==="night" ? 4 : 2;
  function ensureAudio(){
    var Ctx=window.AudioContext||window.webkitAudioContext; if(!Ctx) return false;
    if(!AC){
      AC=new Ctx(); comp=AC.createDynamicsCompressor();
      comp.threshold.value=-14; comp.knee.value=18; comp.ratio.value=6; comp.attack.value=0.005; comp.release.value=0.16;
      masterG=AC.createGain(); masterG.gain.value=0.88; masterG.connect(comp); comp.connect(AC.destination);
      noiseBuf=AC.createBuffer(1,AC.sampleRate*0.6,AC.sampleRate);
      var d=noiseBuf.getChannelData(0); for(var i=0;i<d.length;i++) d[i]=Math.random()*2-1;
    }
    if(AC.state==="suspended") AC.resume();
    return true;
  }
  function playInst(freq,dur,vol,inst,delay){
    if(!AC||!bgmOn||!freq) return;
    var now=AC.currentTime+(delay||0);
    if(inst==="bell"){
      [1,2].forEach(function(mul,idx){ var o=AC.createOscillator(),g=AC.createGain(); o.type="sine"; o.frequency.setValueAtTime(freq*mul,now); g.gain.setValueAtTime(0.0001,now); g.gain.linearRampToValueAtTime(vol*(idx===0?1:0.28),now+0.012); g.gain.exponentialRampToValueAtTime(0.0001,now+dur*(idx===0?1:0.45)); o.connect(g); g.connect(masterG); o.start(now); o.stop(now+dur+0.05); });
    } else if(inst==="ep"){
      var o1=AC.createOscillator(),o2=AC.createOscillator(),lp=AC.createBiquadFilter(),g=AC.createGain(),g2=AC.createGain();
      o1.type="triangle"; o2.type="sine"; o1.frequency.setValueAtTime(freq,now); o2.frequency.setValueAtTime(freq*2,now);
      lp.type="lowpass"; lp.frequency.setValueAtTime(2400,now); lp.frequency.exponentialRampToValueAtTime(900,now+dur);
      g.gain.setValueAtTime(0.0001,now); g.gain.linearRampToValueAtTime(vol,now+0.02); g.gain.exponentialRampToValueAtTime(0.0001,now+dur);
      g2.gain.value=0.22; o1.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(masterG);
      o1.start(now); o2.start(now); o1.stop(now+dur+0.05); o2.stop(now+dur+0.05);
    } else if(inst==="pad"){
      [-3,3].forEach(function(det){ var o=AC.createOscillator(),lp=AC.createBiquadFilter(),g=AC.createGain(); o.type="sawtooth"; o.frequency.setValueAtTime(freq,now); o.detune.setValueAtTime(det,now); lp.type="lowpass"; lp.frequency.setValueAtTime(880,now); g.gain.setValueAtTime(0.0001,now); g.gain.linearRampToValueAtTime(vol*0.5,now+Math.min(0.28,dur*0.3)); g.gain.exponentialRampToValueAtTime(0.0001,now+dur); o.connect(lp); lp.connect(g); g.connect(masterG); o.start(now); o.stop(now+dur+0.08); });
    } else if(inst==="bass"){
      var ob=AC.createOscillator(),lpb=AC.createBiquadFilter(),gb=AC.createGain(); ob.type="triangle"; ob.frequency.setValueAtTime(freq,now); lpb.type="lowpass"; lpb.frequency.setValueAtTime(420,now); gb.gain.setValueAtTime(0.0001,now); gb.gain.linearRampToValueAtTime(vol,now+0.02); gb.gain.exponentialRampToValueAtTime(0.0001,now+dur); ob.connect(lpb); lpb.connect(gb); gb.connect(masterG); ob.start(now); ob.stop(now+dur+0.05);
    } else if(inst==="marimba"){
      var om=AC.createOscillator(),gm=AC.createGain(); om.type="sine"; om.frequency.setValueAtTime(freq,now); gm.gain.setValueAtTime(0.0001,now); gm.gain.linearRampToValueAtTime(vol,now+0.008); gm.gain.exponentialRampToValueAtTime(0.0001,now+Math.min(0.32,dur)); om.connect(gm); gm.connect(masterG); om.start(now); om.stop(now+0.36);
    }
  }
  function playDrum(kind,vol){
    if(!AC||!bgmOn) return; var now=AC.currentTime;
    if(kind==="kick"){ var o=AC.createOscillator(),g=AC.createGain(); o.frequency.setValueAtTime(125,now); o.frequency.exponentialRampToValueAtTime(42,now+0.14); g.gain.setValueAtTime(vol||0.36,now); g.gain.exponentialRampToValueAtTime(0.001,now+0.18); o.connect(g); g.connect(masterG); o.start(now); o.stop(now+0.2); }
    else if(kind==="hat"){ var s=AC.createBufferSource(); s.buffer=noiseBuf; var hp=AC.createBiquadFilter(); hp.type="highpass"; hp.frequency.value=6500; var g=AC.createGain(); g.gain.setValueAtTime(vol||0.09,now); g.gain.exponentialRampToValueAtTime(0.001,now+0.055); s.connect(hp); hp.connect(g); g.connect(masterG); s.start(now); s.stop(now+0.065); }
    else if(kind==="snare"){ var s2=AC.createBufferSource(); s2.buffer=noiseBuf; var bp=AC.createBiquadFilter(); bp.type="bandpass"; bp.frequency.value=1900; var g2=AC.createGain(); g2.gain.setValueAtTime(vol||0.16,now); g2.gain.exponentialRampToValueAtTime(0.001,now+0.12); s2.connect(bp); bp.connect(g2); g2.connect(masterG); s2.start(now); s2.stop(now+0.14); }
  }
  var N={E2:82.4,F2:87.3,G2:98.0,A2:110.0,Bb2:116.5,B2:123.5,C3:130.8,D3:146.8,E3:164.8,F3:174.6,G3:196.0,A3:220.0,Bb3:233.1,B3:246.9,C4:261.6,D4:293.7,E4:329.6,F4:349.2,G4:392.0,A4:440.0,Bb4:466.2,B4:493.9,C5:523.3,D5:587.3,E5:659.3,F5:698.5,G5:784.0,A5:880.0,B5:987.8,C6:1046.5};
  var PLAYLIST=[
    {name:"🎠 童话花车 · 3/4 华尔兹",ms:295,tick:function(s){var i=s%48,mel=[N.G5,N.E5,N.C5,N.A5,N.G5,N.E5,N.F5,N.D5,N.B4,N.C5,N.E5,N.G5,N.A5,N.C6,N.A5,N.G5,N.E5,N.C5,N.D5,N.F5,N.A5,N.G5,0,N.G5,N.C6,N.B5,N.A5,N.G5,N.E5,N.G5,N.A5,N.G5,N.F5,N.E5,N.C5,N.E5,N.F5,N.A5,N.C6,N.B5,N.G5,N.D5,N.E5,N.G5,N.C6,N.C6,0,0],chs=[[N.C3,N.E4,N.G4],[N.A2,N.C4,N.E4],[N.G2,N.B3,N.D4],[N.C3,N.E4,N.G4],[N.F2,N.A3,N.C4],[N.C3,N.E4,N.G4],[N.D3,N.F3,N.A3],[N.G2,N.B3,N.D4],[N.F2,N.A3,N.C4],[N.C3,N.E4,N.G4],[N.D3,N.F3,N.A3],[N.A2,N.C4,N.E4],[N.F2,N.A3,N.C4],[N.G2,N.B3,N.D4],[N.C3,N.E4,N.G4],[N.C3,N.E4,N.G4]],ch=chs[Math.floor(i/3)];if(i%3===0){playInst(ch[0],0.75,0.34,"bass");playDrum("kick",0.24);}else{playInst(ch[1],0.35,0.14,"ep");playInst(ch[2],0.35,0.14,"ep");playDrum("hat",0.08);}if(mel[i])playInst(mel[i],0.85,0.24,"bell");}},
    {name:"☀️ 晴空汽水 · 夏日流行游行",ms:225,tick:function(s){var i=s%32,mel=[N.E5,N.G5,0,N.A5,N.G5,0,N.E5,N.D5,N.C5,N.E5,0,N.G5,N.A5,N.G5,N.E5,0,N.C6,N.A5,0,N.G5,N.E5,N.G5,N.A5,0,N.G5,N.F5,N.E5,N.D5,N.C5,0,N.G5,0],bass=[N.C3,N.C3,N.G2,N.C3,N.A2,N.A2,N.E3,N.A2,N.F2,N.F2,N.C3,N.F2,N.G2,N.G2,N.D3,N.G2],pads=[[N.C4,N.E4,N.G4],[N.A3,N.C4,N.E4],[N.F3,N.A3,N.C4],[N.G3,N.B3,N.D4]];if(i%2===0)playInst(bass[Math.floor(i/2)%16],0.38,0.3,"bass");if(i%8===0)pads[Math.floor(i/8)%4].forEach(function(f){playInst(f,1.5,0.13,"pad");});if(mel[i]){playInst(mel[i],0.42,0.28,"marimba");if(i>=16)playInst(mel[i],0.5,0.14,"bell");}if(i%4===0)playDrum("kick",0.34);if(i%4===2)playDrum("snare",0.16);if(i%2===1)playDrum("hat",0.08);}},
    {name:"🌅 橘子海落日 · 浪漫爵士电钢",ms:340,tick:function(s){var i=s%32,chs=[[N.F3,N.A3,N.C4,N.E4,N.G4],[N.E3,N.G3,N.B3,N.D4,N.G4],[N.D3,N.F3,N.A3,N.C4,N.E4],[N.C3,N.E3,N.G3,N.B3,N.D4],[N.Bb2,N.D3,N.F3,N.A3,N.D4],[N.A2,N.C3,N.E3,N.G3,N.C4],[N.D3,N.F3,N.A3,N.C4,N.E4],[N.G2,N.B3,N.D4,N.F4,N.A4]],mel=[N.E5,0,N.C5,N.A4,N.B4,0,N.G4,N.D5,N.C5,0,N.A4,N.F4,N.G4,N.E5,N.D5,0,N.A5,0,N.G5,N.F5,N.E5,0,N.C5,N.G5,N.F5,N.E5,N.D5,N.C5,N.D5,0,N.G5,0],ci=Math.floor(i/4);if(i%4===0){playInst(chs[ci][0]/2,1.35,0.34,"bass");chs[ci].forEach(function(f,idx){playInst(f,1.35,0.11,"ep",idx*0.032);});playDrum("kick",0.28);}if(i%4===2)playDrum("snare",0.13);if(i%2===1)playDrum("hat",0.065);if(mel[i])playInst(mel[i],0.95,0.24,"bell");}},
    {name:"🎡 云端摩天轮 · 星空八音盒",ms:320,tick:function(s){var i=s%36,arp=[N.C4,N.G4,N.E5,N.G4,N.C5,N.G4,N.A3,N.E4,N.C5,N.E4,N.A4,N.E4,N.F3,N.C4,N.A4,N.C4,N.F4,N.C4,N.G3,N.D4,N.B4,N.D4,N.G4,N.D4,N.F3,N.C4,N.A4,N.G4,N.C5,N.E5,N.G3,N.D4,N.B4,N.C5,N.G5,N.E5],lead=[N.E5,0,0,N.G5,0,N.E5,N.C5,0,0,N.E5,0,N.C5,N.A4,0,0,N.C5,0,N.A4,N.B4,0,0,N.D5,0,0,N.A5,0,N.G5,N.F5,0,N.E5,N.D5,0,N.G5,N.C6,0,0],pr=[N.C3,N.A2,N.F2,N.G2,N.F2,N.G2];if(i%6===0){playInst(pr[Math.floor(i/6)],1.9,0.3,"bass");playInst(pr[Math.floor(i/6)]*2,1.9,0.14,"pad");}playInst(arp[i],0.9,0.15,"bell");if(lead[i])playInst(lead[i],1.4,0.24,"ep");}},
    {name:"🎆 城堡烟花 · 梦幻交响夜曲",ms:260,tick:function(s){var i=s%48,arp=[N.C4,N.G4,N.B4,N.D5,N.E5,N.G5,N.A3,N.E4,N.G4,N.B4,N.C5,N.E5,N.F3,N.C4,N.E4,N.G4,N.A4,N.C5,N.G3,N.D4,N.G4,N.B4,N.D5,N.G5,N.F3,N.C4,N.A4,N.C5,N.E5,N.A5,N.E3,N.B3,N.G4,N.B4,N.E5,N.G5,N.D3,N.A3,N.F4,N.A4,N.D5,N.F5,N.G3,N.D4,N.B4,N.D5,N.G5,N.C6],top=[N.E5,0,0,N.G5,0,0,N.C5,0,0,N.E5,0,0,N.A5,0,0,N.G5,0,0,N.B5,0,0,N.G5,0,0,N.C6,0,N.B5,N.A5,0,0,N.B5,0,N.A5,N.G5,0,0,N.A5,0,N.G5,N.F5,0,0,N.G5,0,N.B5,N.C6,0,0],rts=[N.C3,N.A2,N.F2,N.G2,N.F2,N.E2,N.D3,N.G2];if(i%6===0){var rt=rts[Math.floor(i/6)];playInst(rt,1.55,0.34,"bass");playInst(rt*2,1.55,0.18,"pad");playInst(rt*3,1.55,0.14,"pad");playDrum("kick",0.28);}if(i%6===3)playDrum("hat",0.08);playInst(arp[i],1.1,0.16,"bell");if(top[i])playInst(top[i],1.5,0.25,"ep");}}
  ];
  function startBgm(){ clearInterval(bgmIv); if(!bgmOn) return; var tk=PLAYLIST[curTrackIdx]; stepIdx=0; $("p-bsub").textContent=tk.name; tk.tick(stepIdx++); bgmIv=setInterval(function(){if(bgmOn)tk.tick(stepIdx++);},tk.ms); }
  function setBgm(on){ if(on&&!ensureAudio()){toast("当前浏览器不支持音频");return;} bgmOn=on; $("p-btog").classList.toggle("on",bgmOn); $("p-btog").innerHTML='<span class="p-eq"><span></span><span></span><span></span></span>'+(bgmOn?"配乐中":"开配乐"); if(bgmOn){startBgm();toast("🔊 播放："+PLAYLIST[curTrackIdx].name);}else{clearInterval(bgmIv);$("p-bsub").textContent="🔇 配乐已静音";} }
  $("p-btog").onclick=function(){ setBgm(!bgmOn); };
  $("p-bnxt").onclick=function(){ curTrackIdx=(curTrackIdx+1)%PLAYLIST.length; if(!bgmOn) setBgm(true); else{startBgm();toast("⏭ 切曲："+PLAYLIST[curTrackIdx].name);} };
  function sfxPop(){ if(!AC||!bgmOn)return; var now=AC.currentTime,o=AC.createOscillator(),g=AC.createGain(); o.frequency.setValueAtTime(580,now); o.frequency.exponentialRampToValueAtTime(90,now+0.09); g.gain.setValueAtTime(0.45,now); g.gain.exponentialRampToValueAtTime(0.001,now+0.1); o.connect(g); g.connect(masterG); o.start(now); o.stop(now+0.11); }
  function sfxFw(){ if(!AC||!bgmOn)return; var now=AC.currentTime,o=AC.createOscillator(),g=AC.createGain(); o.type="sine"; o.frequency.setValueAtTime(125,now); o.frequency.exponentialRampToValueAtTime(34,now+0.35); g.gain.setValueAtTime(0.58,now); g.gain.exponentialRampToValueAtTime(0.001,now+0.38); o.connect(g); g.connect(masterG); o.start(now); o.stop(now+0.4); var ns=AC.createBufferSource(); ns.buffer=noiseBuf; var bp=AC.createBiquadFilter(); bp.type="bandpass"; bp.frequency.value=2400; var ng=AC.createGain(); ng.gain.setValueAtTime(0.42,now); ng.gain.exponentialRampToValueAtTime(0.001,now+0.48); ns.connect(bp); bp.connect(ng); ng.connect(masterG); ns.start(now); ns.stop(now+0.5); [N.C6,N.G5,N.E5].forEach(function(f,i){playInst(f,0.4,0.14,"bell",0.05+i*0.045);}); }
  function sfxWin(){ if(!AC||!bgmOn)return; [N.C5,N.E5,N.G5,N.C6].forEach(function(f,i){playInst(f,0.55,0.28,"bell",i*0.08);}); }
  function sfxChime(){ if(!AC||!bgmOn)return; playInst(N.G5,0.3,0.2,"bell"); playInst(N.C6,0.36,0.18,"bell",0.06); }

  var STAMPS=[{id:"claw",ic:"🕹️",name:"娃娃猎手"},{id:"dart",ic:"🎯",name:"飞镖神枪"},{id:"wheel",ic:"🎡",name:"120m云端"},{id:"ride",ic:"🎢",name:"尖叫认证"},{id:"food",ic:"🍿",name:"甜食雷达"},{id:"fw",ic:"🎆",name:"烟花见证"}];
  var S={count:0,time:initTime,stamps:[],assistMode:false,prizes:[],dartScore:0,rides:[],wheelPeak:false,cabinOpts:[],coasterPhoto:"",selHat:"🐰 垂耳兔兔发光头箍",hats:[],foods:[],showActs:[],fwCnt:0,sayNote:""};
  function mark(){ S.count++; var b=$("p-rbg"); b.textContent=S.count; b.classList.add("show"); }
  function earnStamp(id){ if(S.stamps.indexOf(id)!==-1)return; S.stamps.push(id); $("p-sex").textContent="🛂 印章 "+S.stamps.length+"/6"; $("p-ssub").textContent="已集齐 "+S.stamps.length+" / 6 枚游园印章"; sfxWin(); renStamps(); }
  function renStamps(){ $("p-sgrid").innerHTML=STAMPS.map(function(st){var g=S.stamps.indexOf(st.id)!==-1;return '<div class="p-ssl '+(g?"got":"")+'"><div style="font-size:18px;">'+(g?st.ic:"⭕")+'</div><div>'+st.name+'</div><div style="font-size:9px;opacity:.8;">'+(g?"已盖章 ✓":"待打卡")+'</div></div>';}).join(""); }
  renStamps();

  $("p-nav").querySelectorAll(".p-nb").forEach(function(b){ b.onclick=function(){ $("p-nav").querySelectorAll(".p-nb").forEach(function(x){x.classList.remove("on");}); b.classList.add("on"); var p=b.getAttribute("data-p"); ["arcade","rides","food","show"].forEach(function(k){$("pp-"+k).style.display=(k===p)?"block":"none";}); if(p==="arcade") resizeClaw(); }; });
  $("p-atabs").querySelectorAll("[data-at]").forEach(function(b){ b.onclick=function(){ $("p-atabs").querySelectorAll("[data-at]").forEach(function(x){x.classList.remove("pink");}); b.classList.add("pink"); var t=b.getAttribute("data-at"); $("p-aclaw").style.display=t==="claw"?"block":"none"; $("p-adart").style.display=t==="dart"?"block":"none"; if(t==="claw") resizeClaw(); }; });

  function setTime(tm, silent){
    S.time=tm; document.body.className="p-"+tm;
    $("p-trow").querySelectorAll("[data-tm]").forEach(function(x){x.classList.toggle("on",x.getAttribute("data-tm")===tm);});
    if(tm==="day"){ curTrackIdx=0; $("p-sbg").textContent="☀️ 晴空白云 · 14:20"; $("p-stip").textContent="🎈 戳蓝天放气球！点右上角开启《童话花车华尔兹》"; }
    else if(tm==="sunset"){ curTrackIdx=2; $("p-sbg").textContent="🌅 橘子海落日 · 17:45"; $("p-stip").textContent="✨ 橘粉夕阳洒满湖面！戳天空放气球，过山车疾驰中"; }
    else { curTrackIdx=4; $("p-sbg").textContent="🎆 城堡烟花夜 · 20:30"; $("p-stip").textContent="🎆 戳星空绽放带音效的城堡烟花！"; if(!silent){launchSkyFw(sW*0.3,sH*0.24,false); setTimeout(function(){launchSkyFw(sW*0.62,sH*0.22,true);},260);} }
    if(bgmOn) startBgm();
    if(!silent) mark();
  }
  $("p-trow").querySelectorAll("[data-tm]").forEach(function(b){ b.onclick=function(){ setTime(b.getAttribute("data-tm"), false); }; });

  /* 全景湖面倒影 Canvas */
  var sBox=$("p-sbox"), sCv=$("p-scv"), sCtx=sCv.getContext("2d"), sW=390, sH=234, dpr=Math.min(window.devicePixelRatio||1,2);
  function resizeSky(){ sW=sBox.clientWidth||390; sH=sBox.clientHeight||234; sCv.width=sW*dpr; sCv.height=sH*dpr; sCtx.setTransform(dpr,0,0,dpr,0,0); }
  resizeSky(); setTimeout(resizeSky,130);
  var clouds=[{x:35,y:40,s:1},{x:185,y:30,s:0.85},{x:310,y:50,s:1.1}], stars=[];
  for(var i=0;i<55;i++) stars.push({x:Math.random(),y:Math.random()*0.62,r:0.6+Math.random()*1.3,ph:Math.random()*6.28});
  var balloons=[], rockets=[], parts=[], wheelAng=0, skyT=0, coasterU=0, BCOLS=["#fb7185","#fde047","#38bdf8","#c084fc","#34d399","#fb923c"];
  function launchSkyFw(tx,ty,h){ S.fwCnt++; if(S.fwCnt===1){mark();earnStamp("fw");} rockets.push({x:tx+(Math.random()-0.5)*18,y:sH*0.76,tx:tx,ty:ty,vy:-5.8,heart:!!h}); }
  sCv.addEventListener("pointerdown",function(e){ var r=sCv.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top; if(S.time==="night") launchSkyFw(px,Math.min(sH*0.52,Math.max(20,py)),Math.random()<0.32); else{sfxPop();for(var k=0;k<3;k++) balloons.push({x:px+(Math.random()-0.5)*22,y:Math.min(sH*0.72,py+10),vy:0.85+Math.random()*0.55,sw:Math.random()*6.28,c:BCOLS[Math.floor(Math.random()*BCOLS.length)],r:6.5+Math.random()*3});} });
  function coasterPt(u,by){ return {x:u*sW,y:by-18-Math.pow(Math.sin(u*Math.PI*2.1),2)*52-Math.sin(u*Math.PI)*18}; }
  function drawCastle(cx,by,isN){ sCtx.fillStyle=isN?"#121833":(S.time==="sunset"?"#3d1633":"#1e3a5f"); sCtx.fillRect(cx-34,by-44,68,44); sCtx.fillRect(cx-42,by-62,15,62); sCtx.fillRect(cx+27,by-62,15,62); sCtx.fillRect(cx-11,by-78,22,78); sCtx.beginPath(); sCtx.moveTo(cx-45,by-62); sCtx.lineTo(cx-34.5,by-85); sCtx.lineTo(cx-24,by-62); sCtx.fill(); sCtx.beginPath(); sCtx.moveTo(cx+24,by-62); sCtx.lineTo(cx+34.5,by-85); sCtx.lineTo(cx+45,by-62); sCtx.fill(); sCtx.beginPath(); sCtx.moveTo(cx-15,by-78); sCtx.lineTo(cx,by-108); sCtx.lineTo(cx+15,by-78); sCtx.fill(); sCtx.fillStyle="#fb7185"; sCtx.beginPath(); sCtx.moveTo(cx,by-108); sCtx.lineTo(cx+9+Math.sin(skyT*5)*2,by-104); sCtx.lineTo(cx,by-100); sCtx.fill(); sCtx.fillStyle=isN?"#fef08a":(S.time==="sunset"?"#fdba74":"rgba(255,255,255,0.55)"); sCtx.beginPath(); sCtx.arc(cx,by-8,7,Math.PI,0); sCtx.fillRect(cx-7,by-8,14,8); sCtx.fill(); [[-34,-46],[-34,-30],[34,-46],[34,-30],[0,-62],[-10,-32],[10,-32]].forEach(function(w){sCtx.fillRect(cx+w[0]-2.2,by+w[1],4.4,7.5);}); }
  function drawFerris(cx,cy,r,by,isN){ sCtx.strokeStyle=isN?"rgba(148,163,184,0.65)":"rgba(255,255,255,0.6)"; sCtx.lineWidth=2.4; sCtx.beginPath(); sCtx.moveTo(cx-24,by); sCtx.lineTo(cx,cy); sCtx.lineTo(cx+24,by); sCtx.stroke(); sCtx.strokeStyle=isN?"#f472b6":(S.time==="sunset"?"#fde68a":"#fff"); sCtx.lineWidth=2.2; sCtx.beginPath(); sCtx.arc(cx,cy,r,0,6.28); sCtx.stroke(); sCtx.lineWidth=1; sCtx.beginPath(); sCtx.arc(cx,cy,r*0.74,0,6.28); sCtx.stroke(); for(var i=0;i<12;i++){var a=wheelAng+(i/12)*6.28,gx=cx+Math.cos(a)*r,gy=cy+Math.sin(a)*r; sCtx.strokeStyle="rgba(255,255,255,0.28)"; sCtx.beginPath(); sCtx.moveTo(cx,cy); sCtx.lineTo(gx,gy); sCtx.stroke(); sCtx.fillStyle=isN?(i%2?"#fef08a":"#38bdf8"):(S.time==="sunset"?"#fed7aa":"#fb7185"); sCtx.fillRect(gx-3.8,gy-2,7.6,6.5);} sCtx.fillStyle="#fef08a"; sCtx.beginPath(); sCtx.arc(cx,cy,4.2,0,6.28); sCtx.fill(); }
  setTime(initTime, true);
  (function loopSky(){
    skyT+=0.026; wheelAng+=0.0058; coasterU=(coasterU+0.0042)%1;
    var isN=S.time==="night", waterY=sH*0.77, g=sCtx.createLinearGradient(0,0,0,waterY);
    if(S.time==="day"){g.addColorStop(0,"#0284c7");g.addColorStop(0.55,"#7dd3fc");g.addColorStop(1,"#e0f2fe");}
    else if(S.time==="sunset"){g.addColorStop(0,"#31104d");g.addColorStop(0.42,"#be185d");g.addColorStop(0.76,"#fb923c");g.addColorStop(1,"#fde68a");}
    else{g.addColorStop(0,"#030714");g.addColorStop(0.58,"#0e1b3b");g.addColorStop(1,"#201b4e");}
    sCtx.fillStyle=g; sCtx.fillRect(0,0,sW,waterY);
    if(S.time==="day"){ var sg=sCtx.createRadialGradient(sW*0.18,38,4,sW*0.18,38,34); sg.addColorStop(0,"#fffbeb"); sg.addColorStop(1,"rgba(255,251,235,0)"); sCtx.fillStyle=sg; sCtx.beginPath(); sCtx.arc(sW*0.18,38,34,0,6.28); sCtx.fill(); sCtx.fillStyle="#fef08a"; sCtx.beginPath(); sCtx.arc(sW*0.18,38,13,0,6.28); sCtx.fill(); }
    else if(S.time==="sunset"){ var sx=sW*0.52,sy=waterY-18,rg=sCtx.createRadialGradient(sx,sy,8,sx,sy,82); rg.addColorStop(0,"rgba(254,240,138,0.95)"); rg.addColorStop(0.45,"rgba(251,146,60,0.45)"); rg.addColorStop(1,"rgba(251,146,60,0)"); sCtx.fillStyle=rg; sCtx.beginPath(); sCtx.arc(sx,sy,82,0,6.28); sCtx.fill(); sCtx.fillStyle="#fef3c7"; sCtx.beginPath(); sCtx.arc(sx,sy,22,0,6.28); sCtx.fill(); }
    else stars.forEach(function(st){sCtx.fillStyle="rgba(255,250,230,"+(0.3+0.6*(0.5+0.5*Math.sin(skyT*2+st.ph))).toFixed(2)+")";sCtx.beginPath();sCtx.arc(st.x*sW,st.y*waterY,st.r,0,6.28);sCtx.fill();});
    if(!isN){ sCtx.fillStyle=S.time==="day"?"rgba(255,255,255,0.74)":"rgba(254,215,170,0.4)"; clouds.forEach(function(c){c.x+=0.18*c.s;if(c.x>sW+50)c.x=-50;sCtx.beginPath();sCtx.arc(c.x,c.y,13*c.s,0,6.28);sCtx.arc(c.x+15*c.s,c.y-4*c.s,15*c.s,0,6.28);sCtx.arc(c.x+30*c.s,c.y,11*c.s,0,6.28);sCtx.fill();}); }
    for(var ri=rockets.length-1;ri>=0;ri--){ var r=rockets[ri]; r.x+=(r.tx-r.x)*0.08; r.y+=r.vy; sCtx.fillStyle="#fef08a"; sCtx.beginPath(); sCtx.arc(r.x,r.y,2,0,6.28); sCtx.fill(); if(r.y<=r.ty){ sfxFw(); var col=BCOLS[Math.floor(Math.random()*BCOLS.length)]; if(r.heart){for(var hi=0;hi<36;hi++){var ht=(6.28*hi)/36;parts.push({x:r.x,y:r.y,vx:16*Math.pow(Math.sin(ht),3)*0.1,vy:-(13*Math.cos(ht)-5*Math.cos(2*ht)-2*Math.cos(3*ht)-Math.cos(4*ht))*0.1,a:1,c:"#fb7185",r:2});}} else{for(var k=0;k<36;k++){var a=Math.random()*6.28,sp=1+Math.random()*3.2;parts.push({x:r.x,y:r.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,a:1,c:k%2?col:"#fef08a",r:1.5+Math.random()*1.4});}} rockets.splice(ri,1); } }
    for(var pi=parts.length-1;pi>=0;pi--){ var p=parts[pi]; p.x+=p.vx; p.y+=p.vy; p.vy+=0.038; p.vx*=0.985; p.a-=0.017; if(p.a<=0){parts.splice(pi,1);continue;} sCtx.globalAlpha=p.a; sCtx.fillStyle=p.c; sCtx.beginPath(); sCtx.arc(p.x,p.y,p.r,0,6.28); sCtx.fill(); } sCtx.globalAlpha=1;
    for(var bi=balloons.length-1;bi>=0;bi--){ var bl=balloons[bi]; bl.y-=bl.vy; bl.x+=Math.sin(skyT*2+bl.sw)*0.45; if(bl.y<-20){balloons.splice(bi,1);continue;} sCtx.strokeStyle="rgba(255,255,255,0.5)"; sCtx.lineWidth=1; sCtx.beginPath(); sCtx.moveTo(bl.x,bl.y+bl.r); sCtx.lineTo(bl.x,bl.y+bl.r+12); sCtx.stroke(); sCtx.fillStyle=bl.c; sCtx.beginPath(); sCtx.ellipse(bl.x,bl.y,bl.r*0.85,bl.r,0,0,6.28); sCtx.fill(); }
    sCtx.strokeStyle=isN?"rgba(56,189,248,0.34)":"rgba(255,255,255,0.32)"; sCtx.lineWidth=2; sCtx.beginPath(); for(var st=0;st<=40;st++){var pt=coasterPt(st/40,waterY);if(st===0)sCtx.moveTo(pt.x,pt.y);else sCtx.lineTo(pt.x,pt.y);} sCtx.stroke();
    for(var car=0;car<4;car++){ var cp=coasterPt((coasterU-car*0.022+1)%1,waterY); sCtx.fillStyle=car===0?"#fef08a":"#fb7185"; sCtx.beginPath(); sCtx.arc(cp.x,cp.y-3,3.2,0,6.28); sCtx.fill(); }
    drawCastle(sW*0.26, waterY, isN); drawFerris(sW*0.76, waterY-74, 48, waterY, isN);
    var wg=sCtx.createLinearGradient(0,waterY,0,sH); if(S.time==="day"){wg.addColorStop(0,"#38bdf8");wg.addColorStop(1,"#0369a1");} else if(S.time==="sunset"){wg.addColorStop(0,"#f97316");wg.addColorStop(0.5,"#881337");wg.addColorStop(1,"#1e0b22");} else{wg.addColorStop(0,"#1e1b4b");wg.addColorStop(1,"#040817");}
    sCtx.fillStyle=wg; sCtx.fillRect(0,waterY,sW,sH-waterY);
    for(var w=0;w<6;w++){ var wy=waterY+6+w*8,wob=Math.sin(skyT*2.6+w*1.1)*9; sCtx.fillStyle=S.time==="sunset"?"rgba(254,240,138,0.32)":(isN?"rgba(254,240,138,0.26)":"rgba(255,255,255,0.28)"); sCtx.fillRect(sW*0.26-24+wob*0.4,wy,48-w*4,2); sCtx.fillStyle=isN?"rgba(244,114,182,0.3)":"rgba(254,240,138,0.26)"; sCtx.fillRect(sW*0.76-28-wob*0.4,wy,56-w*5,2); if(S.time==="sunset") sCtx.fillRect(sW*0.52-22+wob,wy,44-w*4,2.2); }
    requestAnimationFrame(loopSky);
  })();

  /* 抓娃娃机 + 飞镖扎气球 + 10项目 + 吃喝头箍 */
  var cBox=$("p-cbox"), cCv=$("p-ccv"), cCtx=cCv.getContext("2d"), cW=360, cH=218;
  function resizeClaw(){ cW=cBox.clientWidth||360; cH=cBox.clientHeight||218; cCv.width=cW*dpr; cCv.height=cH*dpr; cCtx.setTransform(dpr,0,0,dpr,0,0); }
  resizeClaw(); setTimeout(resizeClaw,140);
  var PLUSHES=[{emo:"🧸",name:"焦糖泰迪熊"},{emo:"🐰",name:"垂耳粉兔兔"},{emo:"🦊",name:"狡黠小狐狸"},{emo:"👑",name:"SSR金冠限定熊"},{emo:"🦈",name:"胖蓝鲨鱼"},{emo:"🐼",name:"糯米团熊猫"},{emo:"🦄",name:"星光独角兽"},{emo:"🐱",name:"三花招财猫"}];
  var plushies=[], claw={x:185,y:34,state:"idle",open:1,holding:null,slipAt:-1,dir:0}, conf=[];
  function resetPlush(){ plushies=[]; for(var i=0;i<8;i++) plushies.push({emo:PLUSHES[i].emo,name:PLUSHES[i].name,x:82+i*((cW-106)/7),y:cH-24-(i%2)*10,caught:false}); }
  resetPlush();
  $("p-left").addEventListener("pointerdown",function(e){e.preventDefault();if(claw.state==="idle")claw.dir=-1;});
  $("p-right").addEventListener("pointerdown",function(e){e.preventDefault();if(claw.state==="idle")claw.dir=1;});
  window.addEventListener("pointerup",function(){claw.dir=0;});
  $("p-left").onclick=function(){if(claw.state==="idle")claw.x=Math.max(74,claw.x-16);};
  $("p-right").onclick=function(){if(claw.state==="idle")claw.x=Math.min(cW-24,claw.x+16);};
  $("p-drop").onclick=function(){if(claw.state!=="idle")return; sfxChime(); claw.state="down";claw.open=1;claw.holding=null;};
  $("p-ast").onclick=function(){ S.assistMode=!S.assistMode; $("p-cmode").textContent=S.assistMode?("🔥 "+charName+"帮抓中（抓力UP！）"):"你亲自操控"; $("p-ast").textContent=S.assistMode?("✨ "+charName+"操控中（点此换回）"):("👀 嫌爪子松 · 换"+charName+"接手帮抓！"); toast(S.assistMode?("👀 把摇杆交给了"+charName):"换回你自己操控"); };
  $("p-ref").onclick=function(){resetPlush();toast("🧸 补满 8 只公仔！");};
  function updPrizes(){ $("p-pstr").textContent=S.prizes.length?("🎁 战利品袋("+S.prizes.length+")："+S.prizes.join(" · ")):"🎁 游艺战利品袋：还是空的，快去抓娃娃或扎气球！"; }
  (function loopClaw(){
    if(claw.state==="idle"&&claw.dir!==0) claw.x=Math.max(74,Math.min(cW-24,claw.x+claw.dir*3.2));
    else if(claw.state==="down"){ claw.y+=3.6; if(claw.y>=cH-48){ var best=null,bd=28; plushies.forEach(function(p){if(!p.caught){var d=Math.abs(p.x-claw.x);if(d<bd){bd=d;best=p;}}}); claw.open=0.2; if(best){claw.holding=best;best.caught=true;claw.slipAt=Math.random()>(S.assistMode?0.95:0.74)?(72+Math.random()*48):-1;} claw.state="up"; } }
    else if(claw.state==="up"){ claw.y-=2.8; if(claw.holding){claw.holding.x=claw.x;claw.holding.y=claw.y+22;if(claw.slipAt>0&&claw.y<=claw.slipAt){var dr=claw.holding;claw.holding=null;claw.slipAt=-1;dr.caught=false;dr.y=cH-24;toast("😱 爪子一松【"+dr.name+"】掉回去了！");}} if(claw.y<=34){claw.y=34;claw.state=claw.holding?"return":"idle";if(!claw.holding)claw.open=1;} }
    else if(claw.state==="return"){ claw.x-=3.2; if(claw.holding){claw.holding.x=claw.x;claw.holding.y=claw.y+22;} if(claw.x<=32){ claw.open=1; var won=claw.holding; claw.holding=null; S.prizes.push(won.emo+won.name+(S.assistMode?("("+charName+"帮抓)"):"")); updPrizes(); mark(); earnStamp("claw"); sfxWin(); for(var k=0;k<22;k++) conf.push({x:34,y:86,vx:(Math.random()-0.5)*5,vy:-2-Math.random()*3.5,a:1,c:BCOLS[k%BCOLS.length]}); toast("🎉 抓到了！【"+won.emo+won.name+"】！"); claw.state="idle"; } }
    cCtx.clearRect(0,0,cW,cH); cCtx.fillStyle="#334155"; cCtx.fillRect(0,12,cW,7); cCtx.fillStyle="#f43f5e"; cCtx.fillRect(0,0,cW,12);
    cCtx.fillStyle="rgba(15,23,42,0.76)"; cCtx.fillRect(0,cH-68,58,68); cCtx.strokeStyle="#fde047"; cCtx.lineWidth=2; cCtx.strokeRect(1,cH-68,56,67);
    cCtx.fillStyle="#fef08a"; cCtx.font="bold 10px sans-serif"; cCtx.textAlign="center"; cCtx.fillText("出货口",29,cH-32);
    plushies.forEach(function(p){if(!p.caught||p===claw.holding){cCtx.font="24px sans-serif";cCtx.textAlign="center";cCtx.textBaseline="middle";cCtx.fillText(p.emo,p.x,p.y);}});
    cCtx.strokeStyle="#e2e8f0"; cCtx.lineWidth=2.3; cCtx.beginPath(); cCtx.moveTo(claw.x,18); cCtx.lineTo(claw.x,claw.y); cCtx.stroke();
    cCtx.fillStyle="#fbbf24"; cCtx.fillRect(claw.x-9,10,18,10); cCtx.fillStyle="#cbd5e1"; cCtx.beginPath(); cCtx.arc(claw.x,claw.y,5.5,0,6.28); cCtx.fill();
    var sp=6+claw.open*12; cCtx.strokeStyle="#f8fafc"; cCtx.lineWidth=2.8; cCtx.lineCap="round";
    cCtx.beginPath(); cCtx.moveTo(claw.x,claw.y); cCtx.lineTo(claw.x-sp,claw.y+14); cCtx.lineTo(claw.x-sp*0.45,claw.y+24); cCtx.stroke();
    cCtx.beginPath(); cCtx.moveTo(claw.x,claw.y); cCtx.lineTo(claw.x+sp,claw.y+14); cCtx.lineTo(claw.x+sp*0.45,claw.y+24); cCtx.stroke();
    for(var ci=conf.length-1;ci>=0;ci--){var cf=conf[ci];cf.x+=cf.vx;cf.y+=cf.vy;cf.vy+=0.14;cf.a-=0.02;if(cf.a<=0){conf.splice(ci,1);continue;}cCtx.globalAlpha=cf.a;cCtx.fillStyle=cf.c;cCtx.fillRect(cf.x,cf.y,5,5);} cCtx.globalAlpha=1;
    requestAnimationFrame(loopClaw);
  })();

  var dartsLeft=5, dartPts=0, dartB=[];
  function initDarts(){ dartsLeft=5; dartPts=0; dartB=[]; var p=[10,15,20,25,30,15,20,10,30,25,15,20]; for(var i=0;i<12;i++) dartB.push({c:BCOLS[i%BCOLS.length],pts:p[Math.floor(Math.random()*p.length)],pop:false}); renDarts(); }
  function renDarts(){
    $("p-dhud").textContent="剩余 "+dartsLeft+" 镖 · "+dartPts+" 分";
    $("p-dwall").innerHTML=dartB.map(function(b,i){return '<div class="p-bln '+(b.pop?"pop":"")+'" style="background:'+(b.pop?"":b.c)+';" data-bi="'+i+'">'+(b.pop?("+"+b.pts):"🎈")+'</div>';}).join("");
    $("p-dwall").querySelectorAll("[data-bi]").forEach(function(el){ el.onclick=function(){ var b=dartB[parseInt(el.getAttribute("data-bi"),10)]; if(b.pop||dartsLeft<=0)return; b.pop=true; dartsLeft--; dartPts+=b.pts; S.dartScore=Math.max(S.dartScore,dartPts); sfxPop(); renDarts(); toast("💥 啪！+"+b.pts+" 分！"); if(dartPts>=80){ earnStamp("dart"); mark(); if(S.prizes.indexOf("🐻 飞镖特等奖巨型大熊")===-1){S.prizes.push("🐻 飞镖特等奖巨型大熊");updPrizes();} toast("🏆 满分赢得巨型大熊！"); } }; });
  }
  initDarts();
  $("p-dast").onclick=function(){ var rem=dartB.filter(function(b){return !b.pop;}); for(var k=0;k<Math.min(3,rem.length);k++){rem[k].pop=true;dartPts+=30;} dartsLeft=0; sfxPop(); setTimeout(sfxPop,110); setTimeout(sfxWin,240); renDarts(); earnStamp("dart"); mark(); var lb="🐻 "+charName+"飞镖满环赢的巨型熊"; if(S.prizes.indexOf(lb)===-1){S.prizes.push(lb);updPrizes();} toast("🎯 "+charName+"连扎三发满环抱走巨熊！"); };
  $("p-drst").onclick=function(){ initDarts(); toast("🎈 换了一墙新气球！"); };

  var RIDES=[{t:"🎢 垂直过山车第一排",d:"90度骤降失重拉满"},{t:"👻 暗黑病院鬼屋探险",d:"漆黑走廊紧抓衣角"},{t:"🚗 碰碰车专盯TA撞",d:"满场追尾碰瓷报仇"},{t:"🎠 双层暖灯旋转木马",d:"并排白马随乐慢转"},{t:"⚡ 80米自由落体跳楼机",d:"俯瞰全城瞬间坠落"},{t:"💦 激流勇进冲浪船",d:"水花浇透笑到停不住"},{t:"🏴☠️ 90度荡顶海盗船",d:"坐最后一排心脏悬空"},{t:"🌌 4D星际飞跃影院",d:"双脚悬空穿梭星云"},{t:"🪞 镜子迷宫抓迷藏",d:"满墙倒影差点撞脸"},{t:"🎈 空中观光缆车",d:"穿过夕阳与乐园上空"}];
  function renRides(){ $("p-rgrid").innerHTML=RIDES.map(function(r,i){return '<button class="p-ab '+(S.rides.indexOf(r.t)!==-1?"done":"")+'" data-ri="'+i+'"><b style="font-size:11px;display:block;">'+r.t+'</b><span style="font-size:9.5px;color:var(--mu);">'+r.d+'</span></button>';}).join(""); $("p-rgrid").querySelectorAll("[data-ri]").forEach(function(b){b.onclick=function(){var r=RIDES[parseInt(b.getAttribute("data-ri"),10)];if(S.rides.indexOf(r.t)===-1){S.rides.push(r.t);mark();earnStamp("ride");}sfxChime();renRides();toast("🎢 已打卡："+r.t.slice(2));};}); }
  renRides();
  $("p-alts").oninput=function(){ var v=parseInt(this.value,10); $("p-altt").textContent=v>=115?"✨ 120m 云端最高点！":("高度 "+v+"m"); if(v>=115&&!S.wheelPeak){S.wheelPeak=true;mark();earnStamp("wheel"); curTrackIdx=3; if(bgmOn) startBgm(); toast("🎡 升至 120m 云端最高点！切换星空八音盒");} };
  $("p-peak").onclick=function(){ $("p-alts").value=120; $("p-alts").oninput(); };
  $("p-copts").querySelectorAll("[data-co]").forEach(function(b){b.onclick=function(){var v=b.getAttribute("data-co"),i=S.cabinOpts.indexOf(v);if(i===-1){S.cabinOpts.push(v);b.classList.add("on");mark();}else{S.cabinOpts.splice(i,1);b.classList.remove("on");}};});
  var curCP="我闭眼尖叫紧抓他衣袖，他淡定伸手护住我帽子";
  $("p-pcos").querySelectorAll("[data-cp]").forEach(function(b){b.onclick=function(){$("p-pcos").querySelectorAll("[data-cp]").forEach(function(x){x.classList.remove("on");});b.classList.add("on");curCP=b.getAttribute("data-cp");};});
  $("p-bph").onclick=function(){ S.coasterPhoto=$("p-ccin").value.trim()||curCP; $("p-ccin").value=""; sfxChime(); mark(); earnStamp("ride"); toast("📸 过山车抓拍照已印出！"); };

  var HATS=["🐰 垂耳兔兔发光头箍","🦊 毛绒大狐狸耳发箍","😈 暗红小恶魔角","👑 亮闪闪小皇冠","🐸 显眼包青蛙帽","🐻 蓬松小熊耳朵","🦈 咬头大鲨鱼帽","🫧 仙女棒泡泡机","🎀 丝绒大蝴蝶结","🐱 猫耳铃铛发箍"];
  function renHats(){ $("p-hats").innerHTML=HATS.map(function(h){return '<button class="p-pill '+(S.selHat===h?"on":"")+'" data-ht="'+h+'">'+h+'</button>';}).join(""); $("p-hats").querySelectorAll("[data-ht]").forEach(function(b){b.onclick=function(){S.selHat=b.getAttribute("data-ht");renHats();};}); }
  renHats();
  function addHat(t){ if(S.hats.indexOf(t)===-1){S.hats.push(t);mark();} sfxChime(); toast(t); }
  $("p-hme").onclick=function(){addHat("自己戴了"+S.selHat);}; $("p-hhim").onclick=function(){addHat("强行扣"+charName+"头上："+S.selHat);}; $("p-hpr").onclick=function(){addHat("买情侣同款一起戴"+S.selHat);};

  var FOODS=[{t:"🍗 巨型烟熏烤火鸡腿",d:"撕最大一块递给他"},{t:"☁️ 粉色云朵棉花糖",d:"比脸大一口粘鼻尖"},{t:"🍿 焦糖奶油爆米花桶",d:"排队时互相投喂"},{t:"🥨 现炸肉桂吉事果",d:"酥脆蘸满热巧克力"},{t:"🍦 城堡造型海盐雪糕",d:"化得快急着分吃完"},{t:"🍓 冰糖巨峰糖葫芦",d:"咬开咯吱酸甜脆"},{t:"🌭 爆汁芝士瀑布热狗",d:"拉丝半米差点蹭脸"},{t:"🍹 落日橘子气泡特饮",d:"双吸管发光杯共饮"},{t:"🧇 现烤草莓华夫饼",d:"奶油厚到拿纸巾擦"},{t:"🍎 焦糖毒苹果糖",d:"童话颜值啃不动"}];
  function renFoods(){ $("p-fgrid").innerHTML=FOODS.map(function(f,i){return '<button class="p-ab '+(S.foods.indexOf(f.t)!==-1?"done":"")+'" data-fi="'+i+'"><b style="font-size:11px;display:block;">'+f.t+'</b><span style="font-size:9.5px;color:var(--mu);">'+f.d+'</span></button>';}).join(""); $("p-fgrid").querySelectorAll("[data-fi]").forEach(function(b){b.onclick=function(){var f=FOODS[parseInt(b.getAttribute("data-fi"),10)];if(S.foods.indexOf(f.t)===-1){S.foods.push(f.t);mark();earnStamp("food");}sfxChime();renFoods();toast("🍿 已买好："+f.t.slice(2));};}); }
  renFoods();

  $("p-par").onclick=function(){ if(S.showActs.indexOf("前排看花车大巡游并向人偶挥手")===-1){S.showActs.push("前排看花车大巡游并向人偶挥手");mark();} curTrackIdx=1; if(bgmOn) startBgm(); sfxWin(); toast("🎺 花车巡游来啦！"); };
  $("p-cfw").onclick=function(){ setTime("night",false); for(var i=0;i<7;i++){(function(k){setTimeout(function(){launchSkyFw(sW*(0.16+Math.random()*0.68),sH*(0.15+Math.random()*0.32),k===3);},k*210);})(i);} if(S.showActs.indexOf("城堡湖畔并肩看闭园烟花雨")===-1) S.showActs.push("城堡湖畔并肩看闭园烟花雨"); toast("🎆 城堡烟花雨齐放！"); };
  var S_ACTS=[{t:"🌅 落日湖畔偷偷抓拍侧脸",d:"橘粉余晖洒满肩头"},{t:"🎈 发光波波球系TA手腕",d:"人群里一眼精准锁定"},{t:"🫧 按下泡泡机漫天彩虹泡",d:"阳光灯光折射梦幻泡泡"},{t:"🫂 烟花巨响时凑近耳边说话",d:"说句只有彼此听得见的话"},{t:"🛍️ 所有战利品全挂TA手上",d:"理直气壮喊走不动了"},{t:"🎠 闭园乐响起牵手慢慢走",d:"拎着娃娃回味一整天"}];
  $("p-sacts").innerHTML=S_ACTS.map(function(a,i){return '<button class="p-ab" data-sa="'+i+'"><b style="font-size:11px;display:block;">'+a.t+'</b><span style="font-size:9.5px;color:var(--mu);">'+a.d+'</span></button>';}).join("");
  $("p-sacts").querySelectorAll("[data-sa]").forEach(function(b){b.onclick=function(){var a=S_ACTS[parseInt(b.getAttribute("data-sa"),10)];if(S.showActs.indexOf(a.t)===-1){S.showActs.push(a.t);mark();}sfxChime();toast("✨ 已记入游园票根");};});
  $("p-saybt").onclick=function(){var v=$("p-sayin").value.trim();if(!v)return;S.sayNote=v;$("p-sayin").value="";mark();sfxChime();toast("💬 已写入票根！");};

  function buildTkt(){
    var tm={day:"☀️ 晴空白云",sunset:"🌅 橘子海落日",night:"🎆 城堡烟花夜"}[S.time];
    var L=["🎡 "+parkTitle+" 游园票根｜"+tm+"｜集章 "+S.stamps.length+"/6"];
    if(S.prizes.length) L.push("• 🕹️ 游艺战利品："+S.prizes.join("、"));
    if(S.rides.length||S.wheelPeak||S.cabinOpts.length){ var rd=S.rides.slice(); if(S.wheelPeak||S.cabinOpts.length) rd.push("🎡 摩天轮"+(S.wheelPeak?"升至120m最高点":"")+(S.cabinOpts.length?"("+S.cabinOpts.join("+")+")":"")); L.push("• 🎢 打卡项目："+rd.join(" / ")); }
    if(S.coasterPhoto) L.push("• 📸 过山车出口抓拍照："+S.coasterPhoto);
    if(S.hats.length) L.push("• 🎀 头箍泡泡机："+S.hats.join("；"));
    if(S.foods.length) L.push("• 🍿 园区吃喝："+S.foods.join("、"));
    if(S.showActs.length||S.fwCnt>0){ var sh=S.showActs.slice(); if(S.fwCnt>0) sh.push("城堡湖畔看/放了"+S.fwCnt+"发烟花"); L.push("• 🎆 特别时刻："+sh.join("；")); }
    if(S.sayNote) L.push("• 💬 游园中对"+charName+"说：「"+S.sayNote+"」");
    if(L.length===1) L.push("• 检票踏入梦幻游乐场，准备从晴空玩到城堡烟花夜。");
    return L.join("\n");
  }
  $("p-orec").onclick=function(){$("p-tpre").textContent=buildTkt();$("p-mask").classList.add("show");};
  $("p-tcls").onclick=function(){$("p-mask").classList.remove("show");};
  $("p-mask").onclick=function(e){if(e.target===this)this.classList.remove("show");};
  $("p-tcopy").onclick=function(){
    var txt=$("p-tpre").textContent,ok=function(){$("p-tcopy").textContent="✅ 已复制！";setTimeout(function(){$("p-tcopy").textContent="📋 复制发给"+charName;},1800);};
    if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok).catch(function(){var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand("copy");document.body.removeChild(ta);ok();});
    else{var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand("copy");document.body.removeChild(ta);ok();}
  };
})();
