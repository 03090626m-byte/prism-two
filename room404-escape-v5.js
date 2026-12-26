/* ROOM 404 v5.0 · 三绝深度恐怖密室（病院暗室·民国喜堂·古堡钟楼 | 200%恐怖混响配乐） | 原创作者：阿玥玥（禁二传二改/拆包商用） */
(function(){
  if(window.__ROOM404_V5__) return;
  window.__ROOM404_V5__ = true;

  var CFG = window.ESCAPE_DATA || window.PRISM_DATA || {};
  var charName = CFG.charName || "他";
  var initTheme = (CFG.initTheme==="manor" || CFG.initTheme==="castle") ? CFG.initTheme : "ward";
  function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  var CSS = [
    ":root{--bg:#05090a;--card:rgba(12,19,22,0.94);--card2:rgba(20,31,36,0.95);--bd:rgba(52,211,153,0.26);--acc:#10b981;--acc2:#a7f3d0;--tx:#ecfdf5;--mu:#849fa0;}",
    "body.r4-manor{--bg:#120406;--card:rgba(30,8,12,0.94);--card2:rgba(48,13,18,0.95);--bd:rgba(248,113,113,0.34);--acc:#dc2626;--acc2:#fecaca;--tx:#fef2f2;--mu:#be9196;}",
    "body.r4-castle{--bg:#0a0710;--card:rgba(22,15,31,0.94);--card2:rgba(36,24,50,0.95);--bd:rgba(251,191,36,0.32);--acc:#f59e0b;--acc2:#fde68a;--tx:#fef9ec;--mu:#b6a29a;}",
    "*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}",
    "html,body{margin:0;padding:0;background:var(--bg);color:var(--tx);font-family:-apple-system,BlinkMacSystemFont,'PingFang SC','Helvetica Neue',sans-serif;font-size:13px;line-height:1.5;transition:background .4s;}",
    ".r4-app{max-width:468px;margin:0 auto;min-height:100vh;padding-bottom:26px;}",
    ".r4-app.shk{animation:r4shk .3s ease-out;}",
    "@keyframes r4shk{0%{transform:translate(0,0);}20%{transform:translate(-5px,4px);}45%{transform:translate(5px,-4px);}70%{transform:translate(-3px,2px);}100%{transform:translate(0,0);}}",
    ".r4-hdr{display:flex;justify-content:space-between;align-items:center;gap:5px;padding:8px 11px;border-bottom:1px solid var(--bd);background:rgba(4,7,9,0.94);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);position:sticky;top:0;z-index:35;}",
    ".r4-ht{font-weight:900;font-size:13px;letter-spacing:.6px;color:var(--acc2);}",
    ".r4-hs{font-size:9.5px;color:var(--mu);display:block;margin-top:-1px;max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}",
    ".r4-hr{display:flex;align-items:center;gap:4.5px;flex:0 0 auto;}",
    ".r4-tmr{font-size:10px;font-weight:800;color:#fca5a5;background:rgba(220,38,38,0.18);border:1px solid rgba(248,113,113,0.34);padding:3px 6.5px;border-radius:99px;font-variant-numeric:tabular-nums;}",
    ".r4-bgm{padding:4px 8px;border-radius:99px;border:1px solid var(--bd);background:rgba(255,255,255,0.06);color:var(--acc2);font-size:10.3px;font-weight:700;cursor:pointer;}",
    ".r4-bgm.on{border-color:#fde047;background:rgba(185,28,28,0.52);color:#fef08a;box-shadow:0 0 12px rgba(220,38,38,0.5);}",
    ".r4-rec{display:inline-flex;align-items:center;gap:4px;padding:4px 8px;border-radius:99px;border:1px solid rgba(253,224,71,0.48);background:rgba(255,255,255,0.08);color:#fef08a;font-size:10.4px;font-weight:700;cursor:pointer;}",
    ".r4-rbg{min-width:15px;height:15px;line-height:15px;text-align:center;border-radius:99px;background:#ef4444;color:#fff;font-size:9.5px;padding:0 4px;display:none;}",
    ".r4-rbg.show{display:inline-block;}",
    ".r4-vbar{display:none;align-items:center;gap:8px;padding:5px 12px;background:rgba(0,0,0,0.52);border-bottom:1px solid var(--bd);font-size:10.5px;color:#fef08a;}",
    ".r4-vbar.show{display:flex;}",
    ".r4-vbar input{flex:1;accent-color:#ef4444;}",
    ".r4-trow{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;padding:8px 11px 6px;}",
    ".r4-tbtn{padding:7px 3px;border-radius:10px;border:1px solid var(--bd);background:var(--card);color:var(--mu);font-size:10.5px;font-weight:800;cursor:pointer;text-align:center;}",
    ".r4-tbtn.on{background:rgba(255,255,255,0.13);border-color:var(--acc2);color:#fff;}",
    ".r4-sw{padding:0 11px 6px;}",
    ".r4-sbox{position:relative;width:100%;height:242px;border-radius:15px;overflow:hidden;border:1.5px solid var(--bd);background:#020405;box-shadow:0 12px 32px rgba(0,0,0,0.8);touch-action:none;user-select:none;}",
    ".r4-sbox canvas{position:absolute;inset:0;width:100%;height:100%;display:block;}",
    ".r4-shud{position:absolute;top:8px;left:9px;right:9px;z-index:5;display:flex;justify-content:space-between;pointer-events:none;}",
    ".r4-stag{font-size:10px;font-weight:700;color:#fff;background:rgba(0,0,0,0.68);border:1px solid var(--bd);padding:2.5px 8.5px;border-radius:99px;}",
    ".r4-stip{position:absolute;bottom:7px;left:50%;transform:translateX(-50%);z-index:5;background:rgba(0,0,0,0.74);color:#fde68a;padding:2px 10px;border-radius:99px;font-size:10px;white-space:nowrap;pointer-events:none;max-width:94%;overflow:hidden;text-overflow:ellipsis;}",
    ".r4-cov{display:none;position:absolute;inset:0;z-index:12;flex-direction:column;justify-content:space-between;padding:13px;text-align:center;background:repeating-linear-gradient(180deg,rgba(6,4,5,0.96) 0 16px,rgba(35,8,12,0.58) 16px 22px);}",
    ".r4-cov.show{display:flex;}",
    ".r4-swk{position:absolute;top:22%;left:-56px;width:54px;height:145px;border-radius:26px 26px 0 0;background:radial-gradient(circle at 50% 25%,rgba(220,38,38,0.9),rgba(0,0,0,0.96) 68%);filter:blur(5px);pointer-events:none;z-index:-1;}",
    ".r4-cov.walking .r4-swk{animation:r4npc 3.5s linear forwards;}",
    "@keyframes r4npc{0%{left:-56px;opacity:.4;}25%{opacity:1;}75%{opacity:1;}100%{left:110%;opacity:0;}}",
    ".r4-hbg{height:8px;border-radius:99px;background:rgba(255,255,255,0.16);overflow:hidden;margin:6px 16px;}",
    ".r4-hfl{height:100%;width:0%;background:linear-gradient(90deg,#f59e0b,#10b981);transition:width .06s linear;}",
    ".r4-hbtn{padding:12px 14px;border-radius:11px;border:2px solid #fca5a5;background:linear-gradient(135deg,#b91c1c,#7f1d1d);color:#fff;font-size:13px;font-weight:900;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:none;}",
    ".r4-hbtn.holding{background:linear-gradient(135deg,#047857,#065f46);border-color:#6ee7b7;transform:scale(.97);}",
    ".r4-card{margin:6px 11px 10px;padding:11px 12px;border-radius:15px;background:var(--card);border:1px solid var(--bd);}",
    ".r4-hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:6px;}",
    ".r4-st{font-weight:800;font-size:12.3px;color:var(--acc2);}",
    ".r4-ss{font-size:10px;color:var(--mu);}",
    ".r4-row{display:flex;gap:6px;flex-wrap:wrap;}",
    ".r4-btn{flex:1;padding:8px 8px;border-radius:9px;border:1px solid rgba(255,255,255,0.14);background:var(--card2);color:#fff;font-size:11.1px;font-weight:700;cursor:pointer;text-align:center;transition:transform .12s;}",
    ".r4-btn:active{transform:scale(.95);}",
    ".r4-btn.pri{background:linear-gradient(135deg,#059669,#047857);border-color:#6ee7b7;}",
    ".r4-btn.red{background:linear-gradient(135deg,#dc2626,#991b1b);border-color:#fca5a5;}",
    ".r4-btn.gold{background:rgba(245,158,11,0.24);border-color:#fde047;color:#fef08a;}",
    ".r4-irow{display:flex;gap:6px;margin-top:8px;}",
    ".r4-inp{flex:1;background:rgba(0,0,0,0.45);border:1px solid var(--bd);border-radius:9px;padding:7.5px 10px;color:#fff;font-size:12px;outline:none;}",
    ".r4-rid{padding:8.5px 10px;border-radius:10px;background:rgba(0,0,0,0.38);border:1px dashed rgba(253,224,71,0.36);color:#fef3c7;font-size:11.1px;line-height:1.58;margin-bottom:8px;}",
    ".r4-rid.ok{border-style:solid;border-color:#34d399;background:rgba(16,185,129,0.14);color:#d1fae5;}",
    ".r4-ibar{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:8px;}",
    ".r4-is{padding:6px 2px;border-radius:9px;border:1px dashed rgba(255,255,255,0.16);background:rgba(0,0,0,0.34);text-align:center;font-size:10px;color:var(--mu);cursor:pointer;}",
    ".r4-is.got{border-style:solid;border-color:var(--acc);background:rgba(16,185,129,0.16);color:#fff;font-weight:700;}",
    ".r4-is.on{border-color:#fde047;background:rgba(245,158,11,0.24);color:#fef08a;}",
    ".r4-is.uv{border-color:#d8b4fe;background:rgba(168,85,247,0.32);color:#f3e8ff;}",
    ".r4-vm{display:flex;justify-content:space-between;align-items:baseline;padding:7px 10px;border-radius:9px;background:#030507;border:1px solid #334155;margin-bottom:8px;font-family:monospace;}",
    ".r4-vn{font-size:21px;font-weight:900;color:#fbbf24;}.r4-vn.ok{color:#34d399;}.r4-vn.over{color:#ef4444;}",
    ".r4-swg{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:8px;}",
    ".r4-brk{padding:7px 2px;border-radius:9px;border:1.5px solid #475569;background:#1e293b;color:#cbd5e1;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;}",
    ".r4-brkh{width:20px;height:24px;border-radius:4px;background:#475569;position:relative;}",
    ".r4-brkh::after{content:'';position:absolute;left:2px;right:2px;bottom:2px;height:9px;border-radius:2px;background:#ef4444;transition:all .15s;}",
    ".r4-brk.on{border-color:#fde047;background:rgba(245,158,11,0.22);color:#fef08a;}.r4-brk.on .r4-brkh::after{bottom:12px;background:#10b981;}",
    ".r4-kps{padding:8px;border-radius:9px;background:#030609;border:1px solid #334155;font-size:21px;font-weight:900;letter-spacing:9px;color:#34d399;font-family:monospace;text-align:center;margin-bottom:8px;}",
    ".r4-kps.off{color:#64748b;font-size:11.5px;letter-spacing:.8px;}",
    ".r4-kpg{display:grid;grid-template-columns:repeat(6,1fr);gap:5px;margin-bottom:8px;}",
    ".r4-kb{padding:9px 0;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#fff;font-size:14px;font-weight:800;cursor:pointer;}",
    ".r4-kb:active{background:#059669;}",
    ".r4-bgw{display:flex;align-items:center;justify-content:space-around;gap:10px;padding:9px;border-radius:12px;background:rgba(18,4,7,0.72);border:1.5px solid rgba(248,113,113,0.34);}",
    ".r4-bgv{position:relative;width:132px;height:132px;flex:0 0 auto;}",
    ".r4-rg{position:absolute;border-radius:50%;display:flex;align-items:flex-start;justify-content:center;padding-top:3px;font-weight:900;transition:transform .28s cubic-bezier(.2,1.4,.4,1);}",
    ".r4-ro{inset:0;border:2px solid #f59e0b;background:rgba(127,29,29,0.35);color:#fef08a;font-size:12px;}",
    ".r4-rm{inset:22px;border:2px solid #fb7185;background:rgba(69,10,10,0.68);color:#fecaca;font-size:12px;}",
    ".r4-ri{inset:44px;border:2px solid #fde047;background:rgba(20,5,8,0.94);color:#fef08a;font-size:13px;align-items:center;padding:0;}",
    ".r4-rg.ok{border-color:#34d399;box-shadow:0 0 12px rgba(52,211,153,0.45);}",
    ".r4-bptr{position:absolute;top:-5px;left:50%;transform:translateX(-50%);width:3px;height:64px;background:rgba(239,68,68,0.9);z-index:5;pointer-events:none;}",
    ".r4-cdrow{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;padding:9px;border-radius:11px;background:rgba(0,0,0,0.38);border:1px solid rgba(248,113,113,0.28);margin-bottom:8px;}",
    ".r4-cd{padding:8px 2px;border-radius:9px;border:1px solid rgba(255,255,255,0.12);background:#1b0b0e;text-align:center;cursor:pointer;}",
    ".r4-cd.lit{border-color:#fde047;background:radial-gradient(circle at 50% 25%,rgba(251,146,60,0.48),rgba(127,29,29,0.52));box-shadow:0 0 12px rgba(251,146,60,0.42);}",
    ".r4-plrow{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:8px;}",
    ".r4-pl{padding:10px 3px;border-radius:9px;border:1.5px solid rgba(248,113,113,0.34);background:#23090d;color:#fecaca;text-align:center;font-weight:800;font-size:11px;cursor:pointer;}",
    ".r4-pl.sel{border-color:#fde047;background:rgba(245,158,11,0.28);color:#fef08a;}",
    ".r4-rdots{display:flex;justify-content:center;gap:8px;margin-top:5px;}",
    ".r4-rd{width:24px;height:24px;line-height:22px;border-radius:50%;border:1.5px solid #64748b;font-size:10px;font-weight:800;color:#94a3b8;text-align:center;}",
    ".r4-rd.lit{border-color:#fde047;background:rgba(245,158,11,0.38);color:#fef08a;}",
    ".r4-pno{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;}",
    ".r4-pk{height:78px;border-radius:0 0 8px 8px;border:1px solid #cbd5e1;background:linear-gradient(180deg,#ffffff,#e2e8f0);color:#0f172a;font-size:10.5px;font-weight:900;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding-bottom:6px;cursor:pointer;box-shadow:0 4px 0 #94a3b8;user-select:none;}",
    ".r4-pk:active{transform:translateY(3px);background:#fef08a;box-shadow:0 1px 0 #d97706;}",
    ".r4-clkw{display:flex;align-items:center;justify-content:space-around;gap:10px;padding:9px;border-radius:12px;background:rgba(12,8,20,0.72);border:1.5px solid rgba(251,191,36,0.32);}",
    ".r4-clkf{position:relative;width:112px;height:112px;border-radius:50%;border:3px solid #fde68a;background:radial-gradient(circle,#1e142d,#090610);flex:0 0 auto;}",
    ".r4-ch{position:absolute;bottom:50%;left:50%;transform-origin:50% 100%;border-radius:99px;transition:transform .24s ease;}",
    ".r4-grw{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-bottom:8px;}",
    ".r4-gb{padding:10px 4px;border-radius:11px;border:1.5px solid rgba(251,191,36,0.34);background:#1a1126;text-align:center;cursor:pointer;}",
    ".r4-gb.ok{border-color:#34d399;background:rgba(16,185,129,0.16);}",
    ".r4-clr{display:none;margin-top:8px;padding:10px;border-radius:11px;background:rgba(16,185,129,0.2);border:1.5px solid #34d399;color:#d1fae5;font-size:11.6px;font-weight:700;text-align:center;}",
    ".r4-clr.show{display:block;}",
    ".r4-ag{display:grid;grid-template-columns:1fr 1fr;gap:6px;}",
    ".r4-ab{text-align:left;padding:8px 9px;border-radius:10px;border:1px solid rgba(255,255,255,0.09);background:var(--card2);color:#fff;cursor:pointer;}",
    ".r4-ab:active{transform:scale(.97);border-color:var(--acc2);}",
    ".r4-mask{display:none;position:fixed;inset:0;background:rgba(0,0,0,0.84);z-index:65;align-items:center;justify-content:center;padding:18px;}",
    ".r4-mask.show{display:flex;}",
    ".r4-tkt{width:100%;max-width:385px;background:#0e1318;color:#f1f5f9;border-radius:16px;padding:15px;border:1.5px solid var(--acc);box-shadow:0 18px 46px rgba(0,0,0,0.8);}",
    ".r4-tpre{white-space:pre-wrap;font-size:12px;line-height:1.66;color:#e2e8f0;background:#05070a;padding:10px 11px;border-radius:10px;margin:10px 0 12px;font-family:inherit;max-height:48vh;overflow-y:auto;border:1px solid rgba(255,255,255,0.08);}",
    ".r4-tcopy{flex:1;padding:9.5px;border-radius:9px;border:none;background:linear-gradient(135deg,#059669,#047857);color:#fff;font-weight:700;font-size:12.2px;cursor:pointer;}",
    ".r4-tcls{padding:9.5px 13px;border-radius:9px;border:1px solid rgba(255,255,255,0.16);background:transparent;color:#cbd5e1;font-weight:600;cursor:pointer;}",
    ".r4-toast{position:fixed;top:56px;left:50%;transform:translateX(-50%);z-index:75;background:rgba(15,23,42,0.96);color:#fef08a;padding:6px 13px;border-radius:99px;font-size:11.2px;font-weight:600;border:1px solid var(--acc);opacity:0;pointer-events:none;transition:all .24s;white-space:nowrap;max-width:90%;overflow:hidden;text-overflow:ellipsis;}",
    ".r4-toast.show{opacity:1;top:64px;}"
  ].join("\n");
  var stEl=document.createElement("style"); stEl.textContent=CSS; document.head.appendChild(stEl);

  var root = document.getElementById("escape-root") || document.getElementById("prism-root") || document.body;
  root.innerHTML =
    '<div class="r4-toast" id="r4-toast"></div><div class="r4-app" id="r4-app">' +
      '<div class="r4-hdr"><div><span class="r4-ht">🔦 ROOM 404 · 三绝密室</span><span class="r4-hs" id="r4-bsub">🔇 点右侧开启阴森高响度恐怖配乐</span></div>' +
        '<div class="r4-hr"><span class="r4-tmr" id="r4-tmr">59:59</span><button class="r4-bgm" id="r4-btog">🎵 恐怖配乐</button><button class="r4-rec" id="r4-orec">🧾 通关单 <span class="r4-rbg" id="r4-rbg">0</span></button></div></div>' +
      '<div class="r4-vbar" id="r4-vbar"><span>🔊 响度增幅</span><input type="range" id="r4-vsl" min="50" max="200" value="180" /><b id="r4-vtxt" style="width:42px;text-align:right;">180%</b></div>' +
      '<div class="r4-trow" id="r4-trow"><button class="r4-tbtn on" data-th="ward">🏥 404病院(暗室)</button><button class="r4-tbtn" data-th="manor">🏮 民国喜堂(民俗)</button><button class="r4-tbtn" data-th="castle">🎩 古堡钟楼(推理)</button></div>' +
      '<div class="r4-sw"><div class="r4-sbox" id="r4-sbox"><canvas id="r4-cv"></canvas>' +
        '<div class="r4-shud"><span class="r4-stag" id="r4-stag">🏥 404 废弃病院 · 漆黑病房</span><span class="r4-stag" id="r4-ptag">机关 0/3</span></div>' +
        '<div class="r4-stip" id="r4-stip">🔦 手指划动照亮黑房：搜桌子和药柜拿道具，再切紫光照裂纹镜！</div>' +
        '<div class="r4-cov" id="r4-cov"><div class="r4-swk"></div><div><div style="font-size:14.5px;font-weight:900;color:#fca5a5;">⚠️ 巡夜脚步逼近！你俩挤进了窄铁柜！</div><div style="font-size:10.5px;color:#fef08a;">门缝外黑影提灯走过… 一直按住千万别出声！</div></div><div><div class="r4-hbg"><div class="r4-hfl" id="r4-hfl"></div></div><button class="r4-hbtn" id="r4-hbtn">🤫 一直按住！拉着' + esc(charName) + '屏住呼吸</button></div></div>' +
      '</div></div>' +

      /* 🏥 病院 */
      '<div id="r4-play-ward">' +
        '<div class="r4-card"><div class="r4-hd"><span class="r4-st">🔦 第①关：暗室双光搜证（切手电/紫光）</span><span class="r4-ss">自己推算密码</span></div>' +
          '<div class="r4-ibar"><div class="r4-is got on" id="r4-wTorch">🔦 白光手电<br><span style="font-size:8.8px;">使用中</span></div><div class="r4-is" id="r4-wUv">🟣 UV紫光<br><span style="font-size:8.8px;">黑房拾取</span></div><div class="r4-is" id="r4-wKey">🔑 电箱钥匙<br><span style="font-size:8.8px;">黑房拾取</span></div><div class="r4-is" id="r4-wPwr">⚡ 115V电<br><span style="font-size:8.8px;">待接通</span></div></div>' +
          '<div class="r4-rid" id="r4-wClues"></div><button class="r4-btn red" id="r4-wCloset" style="width:100%;">🚪 触发巡夜脚步 · 躲进窄铁柜屏息！</button></div>' +
        '<div class="r4-card"><div class="r4-hd"><span class="r4-st">⚡ 第②关：工业配电箱（精准凑满 115V）</span><span class="r4-ss" id="r4-wFTip">🔒 需找钥匙</span></div>' +
          '<div class="r4-vm"><div><span style="font-size:10px;color:#94a3b8;display:block;">安全启动电压</span><b style="color:#6ee7b7;font-size:13.5px;">115 V</b></div><div style="text-align:right;"><span style="font-size:10px;color:#94a3b8;display:block;">当前回路电压</span><span class="r4-vn" id="r4-wVnum">0 V</span></div></div>' +
          '<div class="r4-swg" id="r4-wSwg"></div><button class="r4-btn" id="r4-wFRst" style="width:100%;">🔄 拉下全部电闸重置</button></div>' +
        '<div class="r4-card"><div class="r4-hd"><span class="r4-st">🔐 第③关：病房重型电子门禁（4位密码）</span><span class="r4-ss" id="r4-wDStat">⚡ 断电中</span></div>' +
          '<div class="r4-kps off" id="r4-wKps">NO POWER · 请先接通 115V 电力</div><div class="r4-kpg" id="r4-wKpg"></div>' +
          '<div class="r4-row" style="margin-bottom:7px;"><button class="r4-btn" id="r4-wKClr" style="flex:0 0 68px;">清空</button><button class="r4-btn pri" id="r4-wKOk">🔓 验证开门逃生</button></div>' +
          '<div class="r4-row"><button class="r4-btn gold" id="r4-wHint">📻 老板提示</button><button class="r4-btn" id="r4-wHelp">🧠 推给' + esc(charName) + '解</button></div>' +
          '<div class="r4-clr" id="r4-clr-ward">🔓 滴——磁力铁门弹开！你们成功逃出了 404 废弃病院！</div></div>' +
      '</div>' +

      /* 🏮 喜堂 */
      '<div id="r4-play-manor" style="display:none;">' +
        '<div class="r4-card"><div class="r4-hd"><span class="r4-st">🧭 第①关：读喜轿残诗 · 归正三层八卦罗盘</span><span class="r4-ss" id="r4-mBTip">先掀红盖头找线索</span></div>' +
          '<div class="r4-rid" id="r4-mNote">🏮 堂中停着一顶无声红轿，轿帘低垂，似乎藏着破解罗盘三环的旧婚书……</div>' +
          '<button class="r4-btn red" id="r4-mVeil" style="width:100%;margin-bottom:9px;">🏮 壮着胆子掀开喜轿红盖头</button>' +
          '<div class="r4-bgw"><div class="r4-bgv"><div class="r4-bptr"></div><div class="r4-rg r4-ro" id="r4-rg0">坎</div><div class="r4-rg r4-rm" id="r4-rg1">煞</div><div class="r4-rg r4-ri" id="r4-rg2">空</div></div>' +
          '<div style="flex:1;display:flex;flex-direction:column;gap:6px;"><button class="r4-btn gold" id="r4-rot0">🔄 转天盘（<b id="r4-lb0">坎</b>）</button><button class="r4-btn red" id="r4-rot1">🔄 转地盘（<b id="r4-lb1">煞</b>）</button><button class="r4-btn" id="r4-rot2">🔄 转人盘（<b id="r4-lb2">空</b>）</button></div></div></div>' +
        '<div class="r4-card"><div class="r4-hd"><span class="r4-st">🕯️ 第②关：五支红烛连环阵（全亮破障）</span><span class="r4-ss">火传左右·自行摸索</span></div>' +
          '<div class="r4-rid">📜 烛台刻字：「一烛明灭牵连左右，唯有五火同燃，方显供桌暗格。」</div><div class="r4-cdrow" id="r4-mCds"></div><button class="r4-btn" id="r4-mCdRst" style="width:100%;">🔄 吹灭重置烛阵</button></div>' +
        '<div class="r4-card"><div class="r4-hd"><span class="r4-st">🪵 第③关：供桌四枚木牌 · 按怪谈童谣落位</span><span class="r4-ss" id="r4-mPStat">已按 0/4</span></div>' +
          '<div class="r4-rid">👻 暗格纸条残谣：<br>「<b>枯井</b>映残月，无风起<b>红烛</b>；<br>　无人抬<b>纸轿</b>，终锁旧<b>门廊</b>。」<br><span style="font-size:10px;opacity:.8;">（按四个意象在童谣中出现的先后顺序依次按下木牌！）</span></div>' +
          '<div class="r4-plrow" id="r4-mPls"></div>' +
          '<div class="r4-row" style="margin-bottom:7px;"><button class="r4-btn" id="r4-mPlRst" style="flex:0 0 70px;">🔄 重排</button><button class="r4-btn gold" id="r4-mHint">📻 老板提示</button><button class="r4-btn" id="r4-mHelp">🧠 推给' + esc(charName) + '解</button></div>' +
          '<div class="r4-clr" id="r4-clr-manor">🔓 罗盘归正、五烛同明、四牌落定！红木喜堂大门轰隆敞开！</div></div>' +
      '</div>' +

      /* 🎩 古堡 */
      '<div id="r4-play-castle" style="display:none;">' +
        '<div class="r4-card"><div class="r4-hd"><span class="r4-st">🎹 第①关：破译乐理暗语 · 钢琴弹 5 音</span><span class="r4-ss" id="r4-cPStat">点白键发声</span></div>' +
          '<div class="r4-rid">📜 残破乐谱暗语（自行推演 5 个琴键）：<br>「从<b>第三白键</b>起音 → <b>跨过一白键</b>上行 → <b>紧邻再升一阶</b> → <b>退回前一音</b> → 终结于<b>最右端最高之音</b>。」<div class="r4-rdots" id="r4-cRds"><span class="r4-rd">1</span><span class="r4-rd">2</span><span class="r4-rd">3</span><span class="r4-rd">4</span><span class="r4-rd">5</span></div></div>' +
          '<div class="r4-pno" id="r4-cPno"></div></div>' +
        '<div class="r4-card"><div class="r4-hd"><span class="r4-st">🕰️ 第②关：破译伯爵遗言 · 校准钟楼巨钟</span><span class="r4-ss" id="r4-cCTxt">当前 09:00</span></div>' +
          '<div class="r4-rid" id="r4-cCTip">📜 钟摆暗槽遗言：「在<b>午夜零点敲响之前，还差整整一刻钟</b>时，拉动钟绳唤醒深层齿轮。」</div>' +
          '<div class="r4-clkw"><div class="r4-clkf"><div style="position:absolute;top:5px;left:50%;transform:translateX(-50%);font-size:9.5px;color:#fde68a;font-weight:800;">XII</div><div style="position:absolute;bottom:5px;left:50%;transform:translateX(-50%);font-size:9.5px;color:#94a3b8;">VI</div><div style="position:absolute;left:7px;top:50%;transform:translateY(-50%);font-size:9.5px;color:#94a3b8;">IX</div><div style="position:absolute;right:7px;top:50%;transform:translateY(-50%);font-size:9.5px;color:#94a3b8;">III</div><div class="r4-ch" id="r4-hrH" style="width:4px;height:28px;margin-left:-2px;background:#fde047;"></div><div class="r4-ch" id="r4-mnH" style="width:2.5px;height:40px;margin-left:-1.25px;background:#f8fafc;"></div><div style="position:absolute;top:50%;left:50%;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:#ef4444;"></div></div>' +
          '<div style="flex:1;display:flex;flex-direction:column;gap:6px;"><button class="r4-btn gold" id="r4-cHr">⏩ 拨时针 (+1小时)</button><button class="r4-btn" id="r4-cMn">⏩ 拨分针 (+15分钟)</button><button class="r4-btn pri" id="r4-cRng">🔔 拉动钟绳校验！</button></div></div></div>' +
        '<div class="r4-card"><div class="r4-hd"><span class="r4-st">⚙️ 第③关：天窗联动三齿轮（全对齐 ⬆ 正北）</span><span class="r4-ss">每个会带动下一枚</span></div>' +
          '<div class="r4-grw" id="r4-cGrw"></div>' +
          '<div class="r4-row"><button class="r4-btn gold" id="r4-cHint">📻 老板提示</button><button class="r4-btn" id="r4-cHelp">🧠 推给' + esc(charName) + '解</button></div>' +
          '<div class="r4-clr" id="r4-clr-castle">🔔 琴声、巨钟与三齿轮全部咬合！星空天窗逃生梯缓缓降下！</div></div>' +
      '</div>' +

      /* 通用双人互动 */
      '<div class="r4-card"><div class="r4-hd"><span class="r4-st">🤝 密室双人互动（随时写入通关单）</span><span class="r4-ss">零预设反应·随人设</span></div><div class="r4-ag" id="r4-coop"></div><div class="r4-irow"><input class="r4-inp" id="r4-sayin" placeholder="✍️ 在暗处凑近耳边对' + esc(charName) + '说句话..." /><button class="r4-btn red" id="r4-saybt" style="flex:0 0 72px;">贴耳说</button></div></div>' +

      '<div class="r4-mask" id="r4-mask"><div class="r4-tkt"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px dashed rgba(255,255,255,0.2);padding-bottom:8px;"><b style="font-size:13px;color:#fef08a;">🔦 ROOM 404 · 密室通关回执</b><span style="font-size:10px;color:#94a3b8;">客观记录 · 反应随人设</span></div><pre class="r4-tpre" id="r4-tpre"></pre><div class="r4-row"><button class="r4-tcls" id="r4-tcls">继续玩</button><button class="r4-tcopy" id="r4-tcopy">📋 复制发给' + esc(charName) + '</button></div></div></div>' +
    '</div>';

  function $(id){ return document.getElementById(id); }
  function toast(m){ var e=$("r4-toast"); e.textContent=m; e.classList.add("show"); clearTimeout(e._t); e._t=setTimeout(function(){ e.classList.remove("show"); },2500); }
  function shake(){ var a=$("r4-app"); a.classList.remove("shk"); void a.offsetWidth; a.classList.add("shk"); }

  /* === 👻 200%大音量恐怖混响母带引擎 === */
  var AC=null, busIn=null, echoSend=null, outGain=null, noiseBuf=null, windNode=null;
  var bgmOn=false, bgmIv=null, stepIdx=0, volMul=1.8;
  function makeSat(){ var c=new Float32Array(256); for(var i=0;i<256;i++){var x=(i*2)/256-1; c[i]=Math.tanh(x*2.4);} return c; }
  function ensureAudio(){
    var Ctx=window.AudioContext||window.webkitAudioContext; if(!Ctx) return false;
    if(!AC){
      AC=new Ctx(); busIn=AC.createGain(); busIn.gain.value=1.65;
      var sh=AC.createWaveShaper(); sh.curve=makeSat(); sh.oversample="2x";
      var cp=AC.createDynamicsCompressor(); cp.threshold.value=-10; cp.ratio.value=9;
      outGain=AC.createGain(); outGain.gain.value=volMul;
      echoSend=AC.createGain();
      var dly=AC.createDelay(1.0); dly.delayTime.value=0.34;
      var fb=AC.createGain(); fb.gain.value=0.44; var wet=AC.createGain(); wet.gain.value=0.52;
      echoSend.connect(busIn); echoSend.connect(dly); dly.connect(fb); fb.connect(dly); dly.connect(wet); wet.connect(busIn);
      busIn.connect(sh); sh.connect(cp); cp.connect(outGain); outGain.connect(AC.destination);
      noiseBuf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);
      var d=noiseBuf.getChannelData(0); for(var i=0;i<d.length;i++) d[i]=Math.random()*2-1;
    }
    if(AC.state==="suspended") AC.resume();
    return true;
  }
  function startWind(){ stopWind(); if(!AC||!bgmOn)return; var ns=AC.createBufferSource(); ns.buffer=noiseBuf; ns.loop=true; var bp=AC.createBiquadFilter(); bp.type="bandpass"; bp.frequency.value=340; bp.Q.value=4.5; var lfo=AC.createOscillator(),lg=AC.createGain(); lfo.frequency.value=0.17; lg.gain.value=160; lfo.connect(lg); lg.connect(bp.frequency); lfo.start(); var wg=AC.createGain(); wg.gain.value=0.28; ns.connect(bp); bp.connect(wg); wg.connect(busIn); ns.start(); windNode={ns:ns,lfo:lfo}; }
  function stopWind(){ if(windNode){ try{windNode.ns.stop();windNode.lfo.stop();}catch(e){} windNode=null; } }

  function playVoice(f,dur,vol,kind,dl,det){
    if(!AC||!f) return; var now=AC.currentTime+(dl||0);
    if(kind==="eerieBox"){
      [1,2.02].forEach(function(m,idx){ var o=AC.createOscillator(),g=AC.createGain(); o.type="triangle"; o.frequency.setValueAtTime(f*m,now); o.frequency.linearRampToValueAtTime(f*m*0.985,now+dur); if(det)o.detune.setValueAtTime(det,now); g.gain.setValueAtTime(0.0001,now); g.gain.linearRampToValueAtTime(vol*(idx===0?0.85:0.32),now+0.008); g.gain.exponentialRampToValueAtTime(0.0001,now+dur); o.connect(g); g.connect(echoSend); o.start(now); o.stop(now+dur+0.05); });
    } else if(kind==="ghostWail"){
      var o=AC.createOscillator(),vib=AC.createOscillator(),vg=AC.createGain(),bp=AC.createBiquadFilter(),g=AC.createGain(); o.type="sawtooth"; o.frequency.setValueAtTime(f*0.92,now); o.frequency.exponentialRampToValueAtTime(f,now+0.18); vib.frequency.value=6.2; vg.gain.value=16; vib.connect(vg); vg.connect(o.frequency); bp.type="bandpass"; bp.frequency.value=1350; bp.Q.value=2.4; g.gain.setValueAtTime(0.0001,now); g.gain.linearRampToValueAtTime(vol*0.75,now+0.12); g.gain.exponentialRampToValueAtTime(0.0001,now+dur); o.connect(bp); bp.connect(g); g.connect(echoSend); o.start(now); vib.start(now); o.stop(now+dur+0.05); vib.stop(now+dur+0.05);
    } else if(kind==="piano"){
      [1,2,3].forEach(function(m,idx){ var o=AC.createOscillator(),g=AC.createGain(); o.type=idx===0?"triangle":"sine"; o.frequency.setValueAtTime(f*m,now); g.gain.setValueAtTime(0.0001,now); g.gain.linearRampToValueAtTime(vol*(idx===0?0.9:idx===1?0.34:0.15),now+0.008); g.gain.exponentialRampToValueAtTime(0.0001,now+dur/(idx+1)); o.connect(g); g.connect(echoSend); o.start(now); o.stop(now+dur+0.05); });
    } else if(kind==="organ"){
      [-7,7].forEach(function(dt){ var o=AC.createOscillator(),lp=AC.createBiquadFilter(),g=AC.createGain(); o.type="sawtooth"; o.frequency.setValueAtTime(f,now); o.detune.setValueAtTime(dt,now); lp.type="lowpass"; lp.frequency.value=1500; g.gain.setValueAtTime(0.0001,now); g.gain.linearRampToValueAtTime(vol*0.52,now+0.06); g.gain.exponentialRampToValueAtTime(0.0001,now+dur); o.connect(lp); lp.connect(g); g.connect(echoSend); o.start(now); o.stop(now+dur+0.08); });
    } else if(kind==="screech"){
      var o2=AC.createOscillator(),bp2=AC.createBiquadFilter(),g2=AC.createGain(); o2.type="sawtooth"; o2.frequency.setValueAtTime(f,now); o2.frequency.exponentialRampToValueAtTime(f*1.35,now+dur); bp2.type="bandpass"; bp2.frequency.value=2800; bp2.Q.value=8; g2.gain.setValueAtTime(0.0001,now); g2.gain.linearRampToValueAtTime(vol*0.45,now+0.08); g2.gain.exponentialRampToValueAtTime(0.0001,now+dur); o2.connect(bp2); bp2.connect(g2); g2.connect(echoSend); o2.start(now); o2.stop(now+dur+0.05);
    }
  }
  function sfxClick(p){ if(!ensureAudio())return; var now=AC.currentTime,o=AC.createOscillator(),g=AC.createGain(); o.type="triangle"; o.frequency.setValueAtTime(p||1040,now); o.frequency.exponentialRampToValueAtTime(260,now+0.04); g.gain.setValueAtTime(0.7,now); g.gain.exponentialRampToValueAtTime(0.001,now+0.045); o.connect(g); g.connect(busIn); o.start(now); o.stop(now+0.05); }
  function sfxHeart(v){ if(!ensureAudio())return; [0,0.22].forEach(function(dl,i){ var now=AC.currentTime+dl,o=AC.createOscillator(),g=AC.createGain(); o.type="triangle"; o.frequency.setValueAtTime(i===0?115:88,now); o.frequency.exponentialRampToValueAtTime(38,now+0.16); g.gain.setValueAtTime((v||0.95)*(i===0?1:0.75),now); g.gain.exponentialRampToValueAtTime(0.001,now+0.19); o.connect(g); g.connect(busIn); o.start(now); o.stop(now+0.2); }); }
  function sfxZap(){ if(!ensureAudio())return; var now=AC.currentTime,ns=AC.createBufferSource(); ns.buffer=noiseBuf; var bp=AC.createBiquadFilter(); bp.type="bandpass"; bp.frequency.value=2600; var g=AC.createGain(); g.gain.setValueAtTime(0.95,now); g.gain.exponentialRampToValueAtTime(0.001,now+0.34); ns.connect(bp); bp.connect(g); g.connect(busIn); ns.start(now); ns.stop(now+0.36); }
  function sfxBell(){ if(!ensureAudio())return; [196,392,587.3,987.8].forEach(function(f,i){playVoice(f,2.2,0.9/(i+1),"piano",i*0.02);}); }
  function sfxWin(){ if(!ensureAudio())return; [523.3,659.3,784,1046.5].forEach(function(f,i){playVoice(f,0.8,0.85,"piano",i*0.09);}); }

  var N={D3:146.8,Eb3:155.6,E3:164.8,F3:174.6,G3:196,Ab3:207.7,A3:220,Bb3:233.1,B3:246.9,C4:261.6,Cs4:277.2,D4:293.7,Eb4:311.1,E4:329.6,F4:349.2,G4:392,Ab4:415.3,A4:440,Bb4:466.2,B4:493.9,C5:523.3,Cs5:554.4,D5:587.3,Eb5:622.3,E5:659.3,F5:698.5,G5:784,Ab5:830.6,A5:880,Bb5:932.3,B5:987.8,C6:1046.5};
  var TRACKS={
    ward:{name:"👻 404病院 · 阴风走音童谣 × 重心跳",ms:380,tick:function(s){var i=s%32,m=[N.E5,0,N.F5,0,N.E5,N.Bb4,0,0,N.E5,0,N.F5,N.Eb5,N.B4,0,0,0,N.A5,0,N.Bb5,0,N.E5,N.Eb5,0,N.C5,N.B4,0,N.F5,0,N.E5,0,0,0];if(i%8===0){playVoice(N.E3,2.8,0.65,"organ");playVoice(N.Bb3,2.8,0.45,"organ");}if(i%4===0)sfxHeart(0.9);if(i===22)playVoice(1680,0.75,0.6,"screech");if(m[i])playVoice(m[i],1.2,0.9,"eerieBox",0,22);}},
    manor:{name:"🏮 民国喜堂 · 鬼戏凄厉颤音 × 丧鼓梆子",ms:360,tick:function(s){var i=s%32,w=[N.E5,0,0,N.F5,0,N.D5,0,0,N.B4,0,N.E5,0,N.Ab4,0,0,0,N.A5,0,0,N.Ab5,0,N.F5,0,N.E5,N.D5,0,N.B4,0,N.A4,0,0,0];if(i%8===0){playVoice(N.A3,2.6,0.65,"organ");playVoice(N.Eb3,2.6,0.42,"organ");sfxHeart(1.0);}if(i%4===2||i===15||i===31)sfxClick(1480);if(w[i])playVoice(w[i],1.25,0.9,"ghostWail");}},
    castle:{name:"🎩 哥特钟楼 · 暗黑减七管风琴 × 丧钟",ms:320,tick:function(s){var i=s%32,a=[N.D4,N.F4,N.Ab4,N.B4,N.D5,N.B4,N.Ab4,N.F4,N.Cs4,N.E4,N.G4,N.Bb4,N.Cs5,N.Bb4,N.G4,N.E4,N.D4,N.F4,N.A4,N.Eb5,N.D5,N.A4,N.F4,N.D4,N.A3,N.Cs4,N.G4,N.Bb4,N.A4,0,0,0];if(i%8===0){playVoice(N.D3,2.4,0.72,"organ");playVoice(N.Ab3,2.4,0.5,"organ");}if(i===0||i===16)sfxBell();if(i%2===0)sfxClick(i%4===0?1180:820);if(a[i])playVoice(a[i],0.65,0.72,"piano");}}
  };
  function startBgm(){ clearInterval(bgmIv); if(!bgmOn)return; startWind(); var tk=TRACKS[S.theme]; stepIdx=0; $("r4-bsub").textContent=tk.name; tk.tick(stepIdx++); bgmIv=setInterval(function(){if(bgmOn)tk.tick(stepIdx++);},tk.ms); }
  $("r4-btog").onclick=function(){ if(!ensureAudio()){toast("不支持音频");return;} bgmOn=!bgmOn; $("r4-btog").classList.toggle("on",bgmOn); $("r4-btog").textContent=bgmOn?"🔊 恐怖中":"🎵 恐怖配乐"; $("r4-vbar").classList.toggle("show",bgmOn); if(bgmOn){startBgm();toast("👻 已开启高响度恐怖阴风配乐！");}else{clearInterval(bgmIv);stopWind();$("r4-bsub").textContent="🔇 配乐已静音";} };
  $("r4-vsl").oninput=function(){ var v=parseInt(this.value,10); volMul=v/100; $("r4-vtxt").textContent=v+"%"; if(outGain) outGain.gain.value=volMul; };

  /* === 核心状态 === */
  var S={
    count:0, theme:initTheme,
    wLamp:"white", wHasKey:false, wHasUv:false, wHasMirror:false, wPowerOn:false, wEscaped:false, wSwVals:[20,25,35,45,50], wSwOn:[false,false,false,false,false], wKp:"", wHintLv:0, closetWin:0, closetFail:0,
    mVeil:false, mRings:[2,1,3], mBagua:false, mCandles:[0,1,0,1,0], mCandlesDone:false, mPlaqueSeq:[], mEscaped:false, mHintLv:0,
    cPianoProg:0, cPianoDone:false, cHr:9, cMn:0, cClockDone:false, cGears:[2,1,1], cEscaped:false, cHintLv:0,
    charHelped:[], coopActs:[], sayNote:""
  };
  function mark(){ S.count++; var b=$("r4-rbg"); b.textContent=S.count; b.classList.add("show"); }
  var remSec=3599; setInterval(function(){ remSec=Math.max(0,remSec-1); var m=Math.floor(remSec/60),s=remSec%60; $("r4-tmr").textContent=(m<10?"0":"")+m+":"+(s<10?"0":"")+s; },1000);
  function updProg(){
    if(S.theme==="ward") $("r4-ptag").textContent=S.wEscaped?"🔓 病院已脱出":("机关 "+((S.wHasMirror?1:0)+(S.wPowerOn?1:0)+(S.wEscaped?1:0))+"/3");
    else if(S.theme==="manor") $("r4-ptag").textContent=S.mEscaped?"🔓 喜堂已脱出":("机关 "+((S.mBagua?1:0)+(S.mCandlesDone?1:0)+(S.mEscaped?1:0))+"/3");
    else $("r4-ptag").textContent=S.cEscaped?"🔓 钟楼已脱出":("机关 "+((S.cPianoDone?1:0)+(S.cClockDone?1:0)+(S.cEscaped?1:0))+"/3");
  }
  function switchTheme(k){
    S.theme=k; document.body.className = k==="ward" ? "" : ("r4-"+k);
    $("r4-trow").querySelectorAll("[data-th]").forEach(function(x){x.classList.toggle("on",x.getAttribute("data-th")===k);});
    ["ward","manor","castle"].forEach(function(t){$("r4-play-"+t).style.display=(t===k)?"block":"none";});
    if(k==="ward"){$("r4-stag").textContent="🏥 404 废弃病院 · 漆黑病房";$("r4-stip").textContent="🔦 划动黑房：点左下桌拿钥匙、右下药柜拿紫光灯、紫光照裂纹镜！";}
    else if(k==="manor"){$("r4-stag").textContent="🏮 民国纸嫁老宅 · 喜堂";$("r4-stip").textContent="🏮 掀盖头读残诗 → 拨八卦盘 → 破五烛阵 → 按童谣排四木牌！";}
    else{$("r4-stag").textContent="🎩 维多利亚古堡 · 钟楼";$("r4-stip").textContent="🎩 推演乐理弹钢琴 → 读遗言校巨钟 → 对齐三枚联动铜齿轮！";}
    if(bgmOn) startBgm(); updProg();
  }
  $("r4-trow").querySelectorAll("[data-th]").forEach(function(b){ b.onclick=function(){ switchTheme(b.getAttribute("data-th")); }; });

  /* 顶部3实景交互 Canvas */
  var sBox=$("r4-sbox"), sCv=$("r4-cv"), ctx=sCv.getContext("2d"), W=390, H=242, dpr=Math.min(window.devicePixelRatio||1,2);
  function resizeCv(){ W=sBox.clientWidth||390; H=sBox.clientHeight||242; sCv.width=W*dpr; sCv.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
  resizeCv(); setTimeout(resizeCv,130);
  var t=0, beam={x:195,y:125,down:false}, embers=[], autoPatrol=false;
  for(var i=0;i<24;i++) embers.push({x:Math.random()*390,y:Math.random()*242,vy:-0.38-Math.random()*0.5,r:1+Math.random()*1.8});

  function touchWard(px,py,dn){
    if(S.theme!=="ward")return; beam.x=px; beam.y=py;
    if(S.wLamp==="uv"&&!S.wHasMirror&&Math.hypot(px-W*0.5,py-H*0.28)<44){ S.wHasMirror=true; mark(); sfxWin(); syncWard(); updProg(); toast("🟣 紫光扫出镜面血字算式！"); if(!autoPatrol){autoPatrol=true;setTimeout(startCloset,1400);} }
    if(!dn)return;
    if(Math.hypot(px-W*0.18,py-H*0.74)<40&&!S.wHasKey){S.wHasKey=true;mark();sfxWin();syncWard();toast("🔑 摸出【电箱铜钥匙】与半页病历！");}
    else if(Math.hypot(px-W*0.82,py-H*0.72)<40&&!S.wHasUv){S.wHasUv=true;mark();sfxWin();syncWard();toast("🟣 捡到【UV紫光灯】！切紫光去照镜子！");}
    else if(Math.hypot(px-W*0.5,py-H*0.28)<42&&!S.wHasMirror){toast(S.wHasUv?"点下方道具栏切「🟣 UV紫光」再照镜子！":"白光下镜子满是灰，看不清东西…");}
    else if(Math.hypot(px-W*0.84,py-H*0.32)<36){startCloset();}
  }
  sCv.addEventListener("pointerdown",function(e){beam.down=true;var r=sCv.getBoundingClientRect();touchWard(e.clientX-r.left,e.clientY-r.top,true);});
  sCv.addEventListener("pointermove",function(e){if(!beam.down)return;e.preventDefault();var r=sCv.getBoundingClientRect();touchWard(e.clientX-r.left,e.clientY-r.top,false);});
  window.addEventListener("pointerup",function(){beam.down=false;});
  function drawGear(cx,cy,rad,teeth,ang,col){ ctx.save();ctx.translate(cx,cy);ctx.rotate(ang);ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();for(var i=0;i<teeth*2;i++){var a=(i/(teeth*2))*6.28,rr=(i%2===0)?rad+5:rad-2;if(i===0)ctx.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);else ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}ctx.closePath();ctx.stroke();ctx.beginPath();ctx.arc(0,0,rad*0.4,0,6.28);ctx.stroke();ctx.restore(); }
  (function loopScene(){
    t+=0.025; ctx.clearRect(0,0,W,H);
    if(S.theme==="ward"){
      ctx.fillStyle="#071011";ctx.fillRect(0,0,W,H); ctx.strokeStyle="rgba(255,255,255,0.08)";ctx.lineWidth=1.4;ctx.strokeRect(24,20,W-48,H-68);
      ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(24,20);ctx.moveTo(W,0);ctx.lineTo(W-24,20);ctx.moveTo(0,H);ctx.lineTo(24,H-48);ctx.moveTo(W,H);ctx.lineTo(W-24,H-48);ctx.stroke();
      ctx.fillStyle="#111827";ctx.fillRect(W*0.5-46,H*0.28-26,92,52);ctx.strokeStyle="#64748b";ctx.lineWidth=2;ctx.strokeRect(W*0.5-46,H*0.28-26,92,52);
      ctx.strokeStyle="rgba(255,255,255,0.22)";ctx.beginPath();ctx.moveTo(W*0.5-24,H*0.28-24);ctx.lineTo(W*0.5+6,H*0.28+8);ctx.lineTo(W*0.5+34,H*0.28-6);ctx.stroke();
      if(S.wLamp==="uv"&&Math.hypot(beam.x-W*0.5,beam.y-H*0.28)<98){ctx.fillStyle="#e879f9";ctx.shadowColor="#c084fc";ctx.shadowBlur=12;ctx.font="900 13px monospace";ctx.textAlign="center";ctx.fillText("14+28+37=?",W*0.5,H*0.28+5);ctx.shadowBlur=0;}
      ctx.fillStyle="#152324";ctx.fillRect(W*0.84-22,H*0.32-30,44,60);ctx.strokeStyle="rgba(255,255,255,0.18)";ctx.strokeRect(W*0.84-22,H*0.32-30,44,60);ctx.fillStyle="#fca5a5";ctx.font="bold 10px sans-serif";ctx.textAlign="center";ctx.fillText("窄铁柜",W*0.84,H*0.32+4);
      ctx.fillStyle="#1e293b";ctx.fillRect(W*0.16-19,H*0.32-23,38,46);ctx.strokeStyle=S.wPowerOn?"#34d399":"#f59e0b";ctx.strokeRect(W*0.16-19,H*0.32-23,38,46);ctx.font="16px sans-serif";ctx.fillText("⚡",W*0.16,H*0.32+6);
      ctx.fillStyle="#142122";ctx.fillRect(W*0.5-30,H*0.56,60,92);ctx.strokeStyle=S.wEscaped?"#34d399":(S.wPowerOn?"#fde047":"#475569");ctx.strokeRect(W*0.5-30,H*0.56,60,92);
      ctx.fillStyle="#182829";ctx.fillRect(W*0.18-26,H*0.74-19,52,38);ctx.strokeStyle="#64748b";ctx.strokeRect(W*0.18-26,H*0.74-19,52,38);ctx.font="18px sans-serif";ctx.fillText(S.wHasKey?"📋":"🔑",W*0.18,H*0.74+6);
      ctx.fillStyle="#182829";ctx.fillRect(W*0.82-25,H*0.72-22,50,44);ctx.strokeRect(W*0.82-25,H*0.72-22,50,44);ctx.fillText(S.wHasUv?"🧪":"🟣",W*0.82,H*0.72+6);
      var rad=S.wLamp==="uv"?96:112,oa=S.wPowerOn?0.82:0.96,mg=ctx.createRadialGradient(beam.x,beam.y,18,beam.x,beam.y,rad);
      if(S.wLamp==="uv"){mg.addColorStop(0,"rgba(139,92,246,0.12)");mg.addColorStop(0.55,"rgba(38,12,68,0.62)");mg.addColorStop(1,"rgba(2,3,6,"+oa+")");}
      else{mg.addColorStop(0,"rgba(254,249,195,0.05)");mg.addColorStop(0.55,"rgba(4,8,10,0.62)");mg.addColorStop(1,"rgba(1,3,5,"+oa+")");}
      ctx.fillStyle=mg;ctx.fillRect(0,0,W,H); if(!S.wPowerOn&&Math.sin(t*2.4)>0.55){ctx.fillStyle="rgba(220,38,38,0.09)";ctx.fillRect(0,0,W,H);}
    } else if(S.theme==="manor"){
      var mg2=ctx.createRadialGradient(W*0.5,H*0.38,12,W*0.5,H*0.5,W*0.68);mg2.addColorStop(0,"#3a0a11");mg2.addColorStop(1,"#0b0204");ctx.fillStyle=mg2;ctx.fillRect(0,0,W,H);
      [W*0.2,W*0.8].forEach(function(lx,idx){var sw=Math.sin(t*1.6+idx*1.4)*8;ctx.strokeStyle="#fde047";ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(lx,0);ctx.lineTo(lx+sw,48);ctx.stroke();var lg=ctx.createRadialGradient(lx+sw,66,4,lx+sw,66,44);lg.addColorStop(0,"rgba(239,68,68,0.68)");lg.addColorStop(1,"rgba(239,68,68,0)");ctx.fillStyle=lg;ctx.beginPath();ctx.arc(lx+sw,66,44,0,6.28);ctx.fill();ctx.fillStyle="#b91c1c";ctx.strokeStyle="#fbbf24";ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(lx+sw,66,16,21,0,0,6.28);ctx.fill();ctx.stroke();});
      ctx.fillStyle=S.mEscaped?"rgba(253,224,71,0.4)":"rgba(220,38,38,0.24)";ctx.font="900 58px serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("囍",W*0.5,H*0.42);
      for(var c=0;c<5;c++){var cx=W*(0.22+c*0.14),cy=H-40;ctx.fillStyle="#991b1b";ctx.fillRect(cx-5,cy-16,10,28);if(S.mCandles[c]){var flk=Math.sin(t*8+c)*2,cg=ctx.createRadialGradient(cx,cy-24,2,cx,cy-24,24);cg.addColorStop(0,"rgba(254,240,138,0.92)");cg.addColorStop(1,"rgba(239,68,68,0)");ctx.fillStyle=cg;ctx.beginPath();ctx.arc(cx,cy-24,24,0,6.28);ctx.fill();ctx.fillStyle="#fef08a";ctx.beginPath();ctx.ellipse(cx+flk*0.4,cy-23,3.8,8,0,0,6.28);ctx.fill();}}
      ctx.fillStyle="rgba(251,146,60,0.65)";embers.forEach(function(em){em.y+=em.vy;em.x+=Math.sin(t+em.y*0.04)*0.4;if(em.y<0){em.y=H;em.x=Math.random()*W;}ctx.beginPath();ctx.arc(em.x,em.y,em.r,0,6.28);ctx.fill();});
    } else {
      var cg3=ctx.createRadialGradient(W*0.5,H*0.45,10,W*0.5,H*0.5,W*0.65);cg3.addColorStop(0,"#241634");cg3.addColorStop(1,"#08050d");ctx.fillStyle=cg3;ctx.fillRect(0,0,W,H);
      drawGear(W*0.19,H*0.36,38,12,t*0.55,"rgba(245,158,11,0.36)");drawGear(W*0.81,H*0.64,44,14,-t*0.42,"rgba(251,191,36,0.3)");drawGear(W*0.23,H*0.76,24,9,-t*0.8,"rgba(253,224,71,0.28)");
      var ccx=W*0.5,ccy=H*0.48,cr=66;ctx.strokeStyle=S.cEscaped?"#34d399":"#fbbf24";ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(ccx,ccy,cr,0,6.28);ctx.stroke();ctx.strokeStyle="rgba(253,224,71,0.28)";ctx.lineWidth=1;ctx.beginPath();ctx.arc(ccx,ccy,cr-9,0,6.28);ctx.stroke();
      for(var k=0;k<12;k++){var ka=(k/12)*6.28-Math.PI/2;ctx.strokeStyle="#fde68a";ctx.lineWidth=k%3===0?2.2:1;ctx.beginPath();ctx.moveTo(ccx+Math.cos(ka)*(cr-8),ccy+Math.sin(ka)*(cr-8));ctx.lineTo(ccx+Math.cos(ka)*(cr-1),ccy+Math.sin(ka)*(cr-1));ctx.stroke();}
      var hAng=(((S.cHr%12)+S.cMn/60)/12)*6.28-Math.PI/2,mAng=(S.cMn/60)*6.28-Math.PI/2;
      ctx.strokeStyle="#fef08a";ctx.lineWidth=3.4;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(ccx,ccy);ctx.lineTo(ccx+Math.cos(hAng)*34,ccy+Math.sin(hAng)*34);ctx.stroke();
      ctx.strokeStyle="#fb7185";ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(ccx,ccy);ctx.lineTo(ccx+Math.cos(mAng)*48,ccy+Math.sin(mAng)*48);ctx.stroke();
      ctx.fillStyle="#fde047";ctx.beginPath();ctx.arc(ccx,ccy,4.5,0,6.28);ctx.fill();
    }
    requestAnimationFrame(loopScene);
  })();

  /* 🏥 1. 404病院 */
  function syncWard(){
    $("r4-wTorch").className="r4-is got"+(S.wLamp==="white"?" on":"");
    $("r4-wUv").className="r4-is"+(S.wHasUv?" got":"")+(S.wLamp==="uv"?" uv":"");
    $("r4-wUv").innerHTML='🟣 UV紫光<br><span style="font-size:8.8px;">'+(S.wHasUv?(S.wLamp==="uv"?"照射中":"点切换"):"黑房拾取")+'</span>';
    $("r4-wKey").className="r4-is"+(S.wHasKey?" got":""); $("r4-wKey").innerHTML='🔑 电箱钥匙<br><span style="font-size:8.8px;">'+(S.wHasKey?"已持有":"黑房拾取")+'</span>';
    $("r4-wPwr").className="r4-is"+(S.wPowerOn?" got on":""); $("r4-wPwr").innerHTML='⚡ 115V电<br><span style="font-size:8.8px;">'+(S.wPowerOn?"已通电":"待接通")+'</span>';
    $("r4-wClues").innerHTML=(S.wHasKey?"✅ 病历桌：找到【🔑 电箱铜钥匙】！泛黄纸条：「门禁前两位即本病房号的前两位数。」<br>":"• 左侧病历桌：尚未用白光搜索…<br>")+(S.wHasUv?"✅ 旧药柜：捡到【🟣 UV紫光灯】！<br>":"• 右侧旧药柜：尚未用白光搜索…<br>")+(S.wHasMirror?"✅ 裂纹镜（紫光显影）：血字「三具空床号之和：<b>14 + 28 + 37 = 后两位密码</b>」":"• 上方裂纹镜：白光下灰蒙蒙一片，似乎藏着不可见之物…");
    $("r4-wFTip").textContent=S.wPowerOn?"✅ 115V 已接通！":(S.wHasKey?"🔓 自行凑满 115V":"🔒 需先找钥匙");
    var sum=0; S.wSwVals.forEach(function(v,i){if(S.wSwOn[i])sum+=v;});
    $("r4-wVnum").textContent=sum+" V"; $("r4-wVnum").className="r4-vn "+(sum===115?"ok":sum>115?"over":"");
    $("r4-wSwg").innerHTML=S.wSwVals.map(function(v,i){return '<button class="r4-brk '+(S.wSwOn[i]?"on":"")+'" data-wsw="'+i+'"><div class="r4-brkh"></div><b style="font-size:10.5px;">+'+v+'V</b></button>';}).join("");
    $("r4-wSwg").querySelectorAll("[data-wsw]").forEach(function(b){ b.onclick=function(){ if(!S.wHasKey){sfxZap();toast("🔒 先用白光点黑房左下病历桌拿钥匙");return;} if(S.wPowerOn){toast("⚡ 已通电，去输4位密码吧！");return;} var idx=parseInt(b.getAttribute("data-wsw"),10); S.wSwOn[idx]=!S.wSwOn[idx]; sfxClick(880+idx*70); var cur=0; S.wSwVals.forEach(function(v,i){if(S.wSwOn[i])cur+=v;}); if(cur>115){sfxZap();shake();toast("⚡ "+cur+"V 超载冒火花啦！");}else if(cur===115){S.wPowerOn=true;mark();sfxWin();updProg();toast("⚡ 115V 精准接通！门禁亮绿灯了！");} syncWard(); }; });
    $("r4-wDStat").textContent=S.wEscaped?"🔓 已逃脱！":(S.wPowerOn?"🟢 门禁通电，输4位码":"⚡ 断电中");
    var sc=$("r4-wKps"); if(!S.wPowerOn){sc.className="r4-kps off";sc.textContent="NO POWER · 请先接通 115V 电力";}else{sc.className="r4-kps";sc.textContent=S.wKp?S.wKp.padEnd(4,"_"):"_ _ _ _";}
  }
  $("r4-wTorch").onclick=function(){S.wLamp="white";sfxClick(960);syncWard();};
  $("r4-wUv").onclick=function(){if(!S.wHasUv){toast("先点黑房右下旧药柜捡紫光灯！");return;}S.wLamp="uv";sfxClick(1160);syncWard();toast("🟣 紫光已开，划过上方裂纹镜！");};
  $("r4-wFRst").onclick=function(){if(S.wPowerOn)return;S.wSwOn=[false,false,false,false,false];sfxClick(700);syncWard();};
  $("r4-wKpg").innerHTML=["1","2","3","4","5","6","7","8","9","0","*","#"].map(function(k){return '<button class="r4-kb" data-wk="'+k+'">'+k+'</button>';}).join("");
  $("r4-wKpg").querySelectorAll("[data-wk]").forEach(function(b){ b.onclick=function(){ if(!S.wPowerOn){sfxZap();toast("⚡ 门禁没电！");return;} if(S.wEscaped)return; var k=b.getAttribute("data-wk"); if(k==="*"||k==="#"){S.wKp="";sfxClick(600);syncWard();return;} if(S.wKp.length<4){S.wKp+=k;sfxClick(780+parseInt(k,10)*50);syncWard();} }; });
  $("r4-wKClr").onclick=function(){S.wKp="";sfxClick(600);syncWard();};
  $("r4-wKOk").onclick=function(){ if(!S.wPowerOn){sfxZap();toast("⚡ 先凑满115V！");return;} if(S.wKp==="4079"){S.wEscaped=true;mark();sfxWin();updProg();$("r4-clr-ward").classList.add("show");syncWard();toast("🎉 4079 正确！成功逃出病院！");}else{sfxZap();shake();toast("❌ 密码不对！病房号前两位 + (14+28+37)");S.wKp="";syncWard();} };
  $("r4-wHint").onclick=function(){ S.wHintLv++; sfxClick(1080); if(S.wHintLv===1) toast("📻 老板提示：黑房左下拿钥匙、右下拿紫光灯照镜子；电箱凑115V！"); else toast("📻 老板放水：电箱拉 20+45+50=115V，密码 4079！"); };
  $("r4-wHelp").onclick=function(){ S.wHasKey=true;S.wHasUv=true;S.wHasMirror=true;S.wSwOn=[true,false,false,true,true];S.wPowerOn=true;S.wKp="4079";S.wEscaped=true;$("r4-clr-ward").classList.add("show");if(S.charHelped.indexOf("帮我接通病院115V电箱并破译4079")===-1)S.charHelped.push("帮我接通病院115V电箱并破译4079");sfxWin();mark();updProg();syncWard();toast("🧠 "+charName+"三秒接电开门！"); };
  syncWard();

  var cAct=false, cHld=false, cPct=0, cIv=null, sIv=null;
  function startCloset(){ if(cAct)return; cAct=true;cHld=false;cPct=0;$("r4-hfl").style.width="0%"; var ov=$("r4-cov");ov.classList.add("show");ov.classList.remove("walking");void ov.offsetWidth;ov.classList.add("walking"); sfxHeart(1.0); sIv=setInterval(function(){if(cAct)sfxHeart(0.95);},560); setTimeout(function(){if(cAct&&!cHld)endCloset(false);},2000); }
  function endCloset(win){ if(!cAct)return; cAct=false;clearInterval(cIv);clearInterval(sIv); $("r4-cov").classList.remove("show","walking"); $("r4-hbtn").classList.remove("holding"); $("r4-hbtn").textContent="🤫 一直按住！拉着"+charName+"屏住呼吸"; mark(); if(win){S.closetWin++;sfxWin();toast("😮💨 屏息躲过黑影！窄铁柜里呼吸滚烫…");}else{S.closetFail++;sfxZap();playVoice(1750,0.6,0.9,"screech");shake();toast("😱 松手出声被巡夜NPC猛拉柜门吓个正着！");} }
  $("r4-wCloset").onclick=startCloset;
  var hb=$("r4-hbtn"); hb.addEventListener("contextmenu",function(e){e.preventDefault();});
  hb.addEventListener("pointerdown",function(e){e.preventDefault();if(!cAct)return;cHld=true;hb.classList.add("holding");hb.textContent="🤫 屏息中…黑影就在门缝外！";sfxHeart(1.0);clearInterval(cIv);cIv=setInterval(function(){if(!cHld||!cAct)return;cPct+=3.2;$("r4-hfl").style.width=Math.min(100,cPct)+"%";if(cPct>=100)endCloset(true);},95);});
  window.addEventListener("pointerup",function(){if(cAct&&cHld&&cPct<100)endCloset(false);cHld=false;});
  window.addEventListener("pointercancel",function(){if(cAct&&cHld&&cPct<100)endCloset(false);cHld=false;});

  /* 🏮 2. 民国喜堂 */
  $("r4-mVeil").onclick=function(){ S.mVeil=true;mark();playVoice(N.E5,0.9,0.75,"ghostWail"); $("r4-mNote").classList.add("ok"); $("r4-mNote").innerHTML="📜 轿内泛黄合卺婚书残诗（自行推演三盘吉字）：<br>· 天盘：「<b>天覆万物以为首</b>」<br>· 地盘：「<b>双口同心结连理</b>」<br>· 人盘：「<b>趋避凶煞唯求祥</b>」"; $("r4-mBTip").textContent="按婚书残诗对齐三环"; toast("🏮 摸出暗藏三环玄机的泛黄婚书！"); };
  var M_W=[["乾","震","坎","坤"],["囍","煞","离","兑"],["吉","凶","晦","空"]];
  function renBg(){ for(var i=0;i<3;i++){var w=M_W[i][S.mRings[i]];$("r4-rg"+i).textContent=w;$("r4-rg"+i).style.transform="rotate("+(S.mRings[i]*90)+"deg)";$("r4-rg"+i).classList.toggle("ok",S.mRings[i]===0);$("r4-lb"+i).textContent=w;} if(S.mBagua)$("r4-mBTip").textContent="✅ 罗盘三环已归正！"; }
  renBg();
  [0,1,2].forEach(function(i){ $("r4-rot"+i).onclick=function(){ if(S.mBagua){toast("🧭 罗盘已归正！");return;} S.mRings[i]=(S.mRings[i]+1)%4;sfxClick(820+i*140); if(S.mRings[0]===0&&S.mRings[1]===0&&S.mRings[2]===0){S.mBagua=true;mark();sfxWin();updProg();toast("🧭 乾·囍·吉三盘归正！");} renBg(); }; });
  function renCd(){ $("r4-mCds").innerHTML=S.mCandles.map(function(on,i){return '<div class="r4-cd '+(on?"lit":"")+'" data-cd="'+i+'"><div style="font-size:20px;">'+(on?"🕯️":"🌑")+'</div><div style="font-size:10px;font-weight:700;margin-top:2px;">#'+(i+1)+'</div></div>';}).join(""); $("r4-mCds").querySelectorAll("[data-cd]").forEach(function(el){ el.onclick=function(){ if(S.mCandlesDone){toast("🕯️ 五烛已全亮！");return;} var i=parseInt(el.getAttribute("data-cd"),10); [i-1,i,i+1].forEach(function(k){if(k>=0&&k<5)S.mCandles[k]=S.mCandles[k]?0:1;}); sfxClick(1060); if(S.mCandles.every(function(x){return x===1;})){S.mCandlesDone=true;mark();sfxWin();updProg();toast("🕯️ 五烛齐明！供桌暗格解锁！");} renCd(); }; }); }
  renCd(); $("r4-mCdRst").onclick=function(){if(S.mCandlesDone)return;S.mCandles=[0,1,0,1,0];sfxClick(700);renCd();};
  var PLS=[{id:"candle",txt:"🕯️ 红烛"},{id:"corridor",txt:"🔒 门廊"},{id:"well",txt:"🌑 枯井"},{id:"sedan",txt:"🏮 纸轿"}], PL_T=["well","candle","sedan","corridor"];
  function renPl(){ $("r4-mPStat").textContent=S.mEscaped?"✅ 四牌落定！":("已按 "+S.mPlaqueSeq.length+"/4"); $("r4-mPls").innerHTML=PLS.map(function(p){var idx=S.mPlaqueSeq.indexOf(p.id);return '<div class="r4-pl '+(idx!==-1?"sel":"")+'" data-pl="'+p.id+'">'+p.txt+(idx!==-1?('<div style="font-size:9.5px;color:#fde047;">第'+(idx+1)+'位</div>'):'')+'</div>';}).join(""); $("r4-mPls").querySelectorAll("[data-pl]").forEach(function(el){ el.onclick=function(){ if(S.mEscaped)return; var id=el.getAttribute("data-pl"); if(S.mPlaqueSeq.indexOf(id)!==-1)return; S.mPlaqueSeq.push(id); sfxClick(980+S.mPlaqueSeq.length*90); if(S.mPlaqueSeq.length===4){ if(PL_T.every(function(t,i){return S.mPlaqueSeq[i]===t;})){ if(!S.mBagua||!S.mCandlesDone) toast("✅ 顺序正确！把上面罗盘与五烛也解开即可开门！"); else{S.mEscaped=true;mark();sfxWin();updProg();$("r4-clr-manor").classList.add("show");toast("🏮 三关全破！喜堂大门轰隆敞开！");} }else{sfxZap();shake();toast("❌ 顺序不对，重读四句童谣！");S.mPlaqueSeq=[];} } renPl(); }; }); }
  renPl(); $("r4-mPlRst").onclick=function(){if(S.mEscaped)return;S.mPlaqueSeq=[];sfxClick(700);renPl();};
  $("r4-mHint").onclick=function(){ S.mHintLv++; sfxClick(1080); if(S.mHintLv===1) toast("📻 老板提示：婚书三字乾·囍·吉；五烛只点奇数；木牌从枯井排起！"); else toast("📻 老板放水：罗盘[乾囍吉]，红烛依次点[1,3,5]，木牌[枯井→红烛→纸轿→门廊]！"); };
  $("r4-mHelp").onclick=function(){ S.mVeil=true;S.mRings=[0,0,0];S.mBagua=true;S.mCandles=[1,1,1,1,1];S.mCandlesDone=true;S.mPlaqueSeq=PL_T.slice();S.mEscaped=true;renBg();renCd();renPl();$("r4-clr-manor").classList.add("show");if(S.charHelped.indexOf("帮我连破喜堂三重机关")===-1)S.charHelped.push("帮我连破喜堂三重机关");sfxWin();mark();updProg();toast("🧠 "+charName+"连破喜堂三重机关！"); };

  /* 🎩 3. 古堡钟楼 */
  var P_K=[{l:"Do",f:N.C5},{l:"Re",f:N.D5},{l:"Mi",f:N.E5},{l:"Fa",f:N.F5},{l:"Sol",f:N.G5},{l:"La",f:N.A5},{l:"Si",f:N.B5},{l:"Do'",f:N.C6}], P_T=[2,4,5,4,7];
  function updRds(){ var d=$("r4-cRds").children; for(var i=0;i<d.length;i++) d[i].classList.toggle("lit",i<S.cPianoProg); }
  $("r4-cPno").innerHTML=P_K.map(function(k,i){return '<button class="r4-pk" data-pk="'+i+'">'+k.l+'</button>';}).join("");
  $("r4-cPno").querySelectorAll("[data-pk]").forEach(function(b){ b.onclick=function(){ ensureAudio(); var idx=parseInt(b.getAttribute("data-pk"),10); playVoice(P_K[idx].f,0.9,0.9,"piano"); if(S.cPianoDone)return; if(idx===P_T[S.cPianoProg]){S.cPianoProg++;updRds();$("r4-cPStat").textContent="已对 "+S.cPianoProg+"/5";if(S.cPianoProg>=5){S.cPianoDone=true;mark();sfxWin();updProg();$("r4-cPStat").textContent="✅ 琴盖弹开！";toast("🎹 五音暗语正确！");}}else{S.cPianoProg=0;updRds();$("r4-cPStat").textContent="音不对，重读暗语";} }; });
  function renClk(){ $("r4-cCTxt").textContent="当前 "+(S.cHr<10?"0":"")+S.cHr+":"+(S.cMn<10?"0":"")+S.cMn; $("r4-hrH").style.transform="rotate("+(((S.cHr%12)+S.cMn/60)*30)+"deg)"; $("r4-mnH").style.transform="rotate("+(S.cMn*6)+"deg)"; }
  renClk();
  $("r4-cHr").onclick=function(){S.cHr=(S.cHr%12)+1;sfxClick(880);renClk();};
  $("r4-cMn").onclick=function(){S.cMn=(S.cMn+15)%60;sfxClick(1120);renClk();};
  $("r4-cRng").onclick=function(){ sfxBell(); if(S.cClockDone){toast("🕰️ 已校准，去对齐三齿轮！");return;} if(S.cHr===11&&S.cMn===45){S.cClockDone=true;mark();updProg();$("r4-cCTip").classList.add("ok");$("r4-cCTip").textContent="✅ 11:45 校准成功！天窗联动三齿轮已解锁！";toast("🔔 11:45 校准成功！");}else{shake();toast("🕰️ 时间不对！再读遗言：午夜差一刻钟");} };
  var GN=["大齿轮(联动中)","中齿轮(联动小)","小齿轮(联动大)"];
  function renGr(){ $("r4-cGrw").innerHTML=S.cGears.map(function(st,i){var ok=st===0;return '<div class="r4-gb '+(ok?"ok":"")+'" data-cg="'+i+'"><span style="display:inline-block;font-size:22px;transition:transform .25s;transform:rotate('+(st*90)+'deg);">⬆️</span><div style="font-size:10.3px;font-weight:700;margin-top:4px;color:'+(ok?"#6ee7b7":"#fde68a")+';">'+GN[i]+'</div></div>';}).join(""); $("r4-cGrw").querySelectorAll("[data-cg]").forEach(function(el){ el.onclick=function(){ if(S.cEscaped)return; var i=parseInt(el.getAttribute("data-cg"),10); S.cGears[i]=(S.cGears[i]+1)%4; S.cGears[(i+1)%3]=(S.cGears[(i+1)%3]+1)%4; sfxClick(760+i*120); if(S.cGears[0]===0&&S.cGears[1]===0&&S.cGears[2]===0){ if(!S.cPianoDone||!S.cClockDone) toast("⚙️ 齿轮已对齐！完成上面钢琴和巨钟即可脱出！"); else{S.cEscaped=true;mark();sfxBell();updProg();$("r4-clr-castle").classList.add("show");toast("🔔 三关全破！星空天窗降下！");} } renGr(); }; }); }
  renGr();
  $("r4-cHint").onclick=function(){ S.cHintLv++; sfxClick(1080); if(S.cHintLv===1) toast("📻 老板提示：第3白键是Mi；午夜差一刻是11:45；齿轮每按联动下一枚！"); else toast("📻 老板放水：钢琴 Mi-Sol-La-Sol-Do'，时钟 11:45，齿轮初始按 大×1→中×2→小×1！"); };
  $("r4-cHelp").onclick=function(){ S.cPianoProg=5;S.cPianoDone=true;S.cHr=11;S.cMn=45;S.cClockDone=true;S.cGears=[0,0,0];S.cEscaped=true;updRds();renClk();renGr();$("r4-cPStat").textContent="✅ 已弹完";$("r4-clr-castle").classList.add("show");if(S.charHelped.indexOf("帮我连破古堡钢琴、巨钟与三联动齿轮")===-1)S.charHelped.push("帮我连破古堡钢琴、巨钟与三联动齿轮");sfxBell();mark();updProg();toast("🧠 "+charName+"一路带飞破完古堡三重机关！"); };

  /* 双人互动与极简小票 */
  var COOPS=[{t:"🫂 吓到一把钻进TA怀里",d:"揪住衣角一步也不肯挪"},{t:"🛡️ 主动挡在TA前面探路",d:"“别怕，抓紧我外套跟着走”"},{t:"🤝 漆黑里悄悄十指紧扣",d:"借着伸手不见五指牵住手"},{t:"😈 暗处凑耳后吹气吓TA",d:"反客为主搞一把恶作剧"},{t:"🧠 俩人凑脑袋一起算谜题",d:"互相争论刚才谁算错了"},{t:"🏃 门一开拉TA拔腿冲出去",d:"成功逃出笑到喘不上气"}];
  $("r4-coop").innerHTML=COOPS.map(function(a,i){return '<button class="r4-ab" data-ca="'+i+'"><b style="font-size:11px;display:block;">'+a.t+'</b><span style="font-size:9.5px;color:var(--mu);">'+a.d+'</span></button>';}).join("");
  $("r4-coop").querySelectorAll("[data-ca]").forEach(function(b){ b.onclick=function(){ var a=COOPS[parseInt(b.getAttribute("data-ca"),10)]; if(S.coopActs.indexOf(a.t)===-1){S.coopActs.push(a.t);mark();} sfxClick(940); toast("🔦 已记入："+a.t.slice(2)); }; });
  $("r4-saybt").onclick=function(){ var v=$("r4-sayin").value.trim(); if(!v)return; S.sayNote=v; $("r4-sayin").value=""; mark(); sfxClick(1000); toast("💬 已记入通关单！"); };

  function buildTkt(){
    var nm={ward:"🏥 404废弃病院",manor:"🏮 民国纸嫁喜堂",castle:"🎩 维多利亚古堡钟楼"}[S.theme];
    var L=["🔦 ROOM 404 三绝密室通关单｜"+nm];
    if(S.theme==="ward"){
      var w=[]; if(S.wHasMirror) w.push("黑房双光搜证破镜面血字算式"); if(S.wPowerOn) w.push("配电箱凑满115V通电"); if(S.wEscaped) w.push("🔓 输4079开门逃脱");
      if(S.closetWin) w.push("窄铁柜贴身屏息躲过NPC×"+S.closetWin); if(S.closetFail) w.push("铁柜发出动静被NPC吓到×"+S.closetFail);
      L.push("• 🏥 病院进程："+(w.length?w.join(" → "):"正在暗室搜证"));
    } else if(S.theme==="manor"){
      var m=[]; if(S.mVeil) m.push("掀红盖头破婚书残诗"); if(S.mBagua) m.push("三层八卦盘归正"); if(S.mCandlesDone) m.push("破解五烛连环阵"); if(S.mEscaped) m.push("🔓 按童谣排齐四木牌逃脱");
      L.push("• 🏮 喜堂进程："+(m.length?m.join(" → "):"正在喜堂探索"));
    } else {
      var c=[]; if(S.cPianoDone) c.push("破乐理暗语手弹钢琴"); if(S.cClockDone) c.push("解遗言校准巨钟11:45"); if(S.cEscaped) c.push("🔓 对齐三枚联动齿轮逃脱");
      L.push("• 🎩 钟楼进程："+(c.length?c.join(" → "):"正在钟楼探索"));
    }
    if(S.charHelped.length) L.push("• 🧠 "+charName+"出手相助："+S.charHelped.join(" / "));
    if(S.coopActs.length) L.push("• 🤝 暗室互动："+S.coopActs.slice(-4).join("；"));
    if(S.sayNote) L.push("• 💬 漆黑里贴耳对"+charName+"说：「"+S.sayNote+"」");
    return L.join("\n");
  }
  $("r4-orec").onclick=function(){$("r4-tpre").textContent=buildTkt();$("r4-mask").classList.add("show");};
  $("r4-tcls").onclick=function(){$("r4-mask").classList.remove("show");};
  $("r4-mask").onclick=function(e){if(e.target===this)this.classList.remove("show");};
  $("r4-tcopy").onclick=function(){
    var txt=$("r4-tpre").textContent,ok=function(){$("r4-tcopy").textContent="✅ 已复制！";setTimeout(function(){$("r4-tcopy").textContent="📋 复制发给"+charName;},1800);};
    if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok).catch(function(){var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand("copy");document.body.removeChild(ta);ok();});
    else{var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand("copy");document.body.removeChild(ta);ok();}
  };
  switchTheme(initTheme);
})();
