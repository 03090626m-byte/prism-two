/* OBEY v3.0 · 零预设绝对支配控制台（独立扩展终端） | 原创作者：阿玥玥（禁二传二改/拆包商用） */
(function(){
  if(window.__OBEY_V3_LOADED__) return;
  window.__OBEY_V3_LOADED__ = true;

  var CFG = window.OBEY_DATA || window.PRISM_DATA || {};
  var charName = CFG.charName || "他";
  var sceneTitle = CFG.sceneTitle || "📍 当前剧情实时场景";

  function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  var CSS = [
    ":root{--bg:#070509;--card:rgba(17,12,21,0.93);--card2:rgba(28,19,34,0.94);--bd:rgba(225,29,72,0.24);--cr:#be123c;--rs:#fb7185;--gd:#d97706;--gd2:#fde68a;--tx:#f6eff2;--mu:#9a8b99;}",
    "*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}",
    "html,body{margin:0;padding:0;background:var(--bg);color:var(--tx);font-family:-apple-system,BlinkMacSystemFont,'PingFang SC','Helvetica Neue',sans-serif;font-size:13px;line-height:1.5;}",
    ".o-app{max-width:468px;margin:0 auto;min-height:100vh;padding-bottom:26px;position:relative;background:radial-gradient(circle at 50% 0%,rgba(190,18,60,0.24),transparent 46%),radial-gradient(circle at 86% 62%,rgba(217,119,6,0.1),transparent 45%),var(--bg);transition:box-shadow .22s;}",
    ".o-app.shake{animation:oshk .15s infinite;box-shadow:inset 0 0 65px rgba(225,29,72,0.52);}",
    "@keyframes oshk{0%{transform:translate(0,0);}25%{transform:translate(1.8px,-1.2px);}50%{transform:translate(-1.8px,1.2px);}75%{transform:translate(1.2px,1.6px);}100%{transform:translate(0,0);}}",
    ".o-hdr{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 12px;border-bottom:1px solid var(--bd);background:rgba(7,5,10,0.92);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);position:sticky;top:0;z-index:35;}",
    ".o-brand{display:flex;align-items:center;gap:8px;min-width:0;}",
    ".o-dot{width:8px;height:8px;border-radius:50%;background:var(--cr);flex:0 0 auto;box-shadow:0 0 12px var(--cr);animation:obp 1.5s infinite;}",
    "@keyframes obp{0%,100%{opacity:1;}50%{opacity:.35;}}",
    ".o-ht{font-weight:900;font-size:13.5px;letter-spacing:1.4px;color:#fff;}",
    ".o-hs{font-size:10px;color:var(--gd2);display:block;margin-top:-1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:210px;}",
    ".o-hr{display:flex;align-items:center;gap:6px;flex:0 0 auto;}",
    ".o-scp{font-size:10.5px;color:var(--gd2);background:rgba(217,119,6,0.16);border:1px solid rgba(253,224,71,0.34);padding:3px 7px;border-radius:99px;font-variant-numeric:tabular-nums;}",
    ".o-rec{display:inline-flex;align-items:center;gap:4px;padding:4px 8.5px;border-radius:99px;border:1px solid rgba(253,224,71,0.42);background:rgba(159,18,57,0.34);color:#fef08a;font-size:11px;font-weight:700;cursor:pointer;}",
    ".o-rbg{min-width:15px;height:15px;line-height:15px;text-align:center;border-radius:99px;background:#e11d48;color:#fff;font-size:9.5px;padding:0 4px;display:none;}",
    ".o-rbg.show{display:inline-block;}",
    ".o-card{margin:8px 12px 9px;padding:11px 12px;border-radius:15px;background:var(--card);border:1px solid var(--bd);}",
    ".o-hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;gap:6px;}",
    ".o-st{font-weight:800;font-size:12.3px;color:#ffe4e6;letter-spacing:.3px;}",
    ".o-ss{font-size:10.1px;color:var(--mu);}",
    ".o-lbl{font-size:10.4px;color:var(--mu);margin:8px 0 5px;display:block;font-weight:600;}",
    ".o-row{display:flex;gap:6px;flex-wrap:wrap;}",
    ".o-btn{flex:1;padding:8px 8px;border-radius:9px;border:1px solid rgba(255,255,255,0.1);background:var(--card2);color:#fff;font-size:11.2px;font-weight:700;cursor:pointer;text-align:center;transition:transform .12s;}",
    ".o-btn:active{transform:scale(.96);}",
    ".o-btn.red{background:linear-gradient(135deg,#e11d48,#9f1239);border-color:rgba(254,205,211,0.45);}",
    ".o-btn.gold{background:rgba(245,158,11,0.22);border-color:rgba(251,191,36,0.52);color:#fef08a;}",
    ".o-btn.soft{background:rgba(16,185,129,0.16);border-color:rgba(52,211,153,0.42);color:#d1fae5;}",
    ".o-pill{padding:5px 9px;border-radius:99px;font-size:10.8px;cursor:pointer;background:var(--card2);border:1px solid rgba(255,255,255,0.1);color:#e2d5dc;transition:all .15s;}",
    ".o-pill.on{background:rgba(225,29,72,0.32);border-color:var(--rs);color:#fff;font-weight:700;}",
    ".o-pill.gon{background:rgba(245,158,11,0.24);border-color:#fbbf24;color:#fef08a;font-weight:700;}",
    ".o-irow{display:flex;gap:6px;margin-top:8px;}",
    ".o-inp{flex:1;background:rgba(0,0,0,0.42);border:1px solid rgba(255,255,255,0.12);border-radius:9px;padding:7.5px 10px;color:#fff;font-size:12px;outline:none;}",
    ".o-inp:focus{border-color:var(--rs);}",
    ".o-brow{display:flex;align-items:center;gap:8px;margin-bottom:7px;font-size:10.8px;}",
    ".o-pbg{flex:1;height:5px;border-radius:99px;background:rgba(255,255,255,0.1);overflow:hidden;}",
    ".o-pfill{height:100%;background:linear-gradient(90deg,#d97706,#e11d48);transition:width .35s;}",
    ".o-atags{display:flex;gap:4.5px;flex-wrap:wrap;margin-bottom:7px;}",
    ".o-atag{font-size:10px;padding:2px 6.5px;border-radius:5px;background:rgba(225,29,72,0.18);border:1px solid rgba(251,113,133,0.36);color:#fecdd3;}",
    ".o-log{padding:7px 10px;border-radius:9px;background:rgba(0,0,0,0.36);border-left:3px solid var(--gd);font-size:11.2px;color:#e7dce2;line-height:1.5;}",
    ".o-nav{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:0 12px 2px;}",
    ".o-nbtn{padding:8.5px 4px;border-radius:11px;border:1px solid var(--bd);background:var(--card);color:var(--mu);font-size:11.4px;font-weight:800;cursor:pointer;transition:all .2s;}",
    ".o-nbtn.on{background:linear-gradient(155deg,rgba(190,18,60,0.52),rgba(136,19,55,0.64));border-color:rgba(253,224,71,0.55);color:#fff;box-shadow:0 4px 14px rgba(190,18,60,0.32);}",
    ".o-lstg{position:relative;width:100%;height:252px;border-radius:14px;overflow:hidden;background:radial-gradient(circle at 50% 18%,#2a0b17 0%,#0d0710 66%,#050307 100%);border:1.5px solid rgba(251,113,133,0.34);box-shadow:inset 0 0 40px rgba(0,0,0,0.82);touch-action:none;user-select:none;margin-bottom:8px;}",
    ".o-lstg canvas{position:absolute;inset:0;width:100%;height:100%;display:block;}",
    ".o-chud{position:absolute;top:8px;left:10px;right:10px;z-index:4;display:flex;justify-content:space-between;pointer-events:none;}",
    ".o-cbg{font-size:10.2px;font-weight:700;color:var(--gd2);padding:2px 9px;border-radius:99px;background:rgba(8,5,12,0.74);border:1px solid rgba(253,224,71,0.32);}",
    ".o-ctip{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);z-index:4;background:rgba(0,0,0,0.62);color:#fecdd3;padding:2px 10px;border-radius:99px;font-size:10px;white-space:nowrap;pointer-events:none;}",
    ".o-agrid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:9px;}",
    ".o-abtn{text-align:left;padding:7.5px 9px;border-radius:10px;border:1px solid rgba(255,255,255,0.08);background:var(--card2);color:#fff;cursor:pointer;}",
    ".o-abtn:active{transform:scale(.97);border-color:var(--rs);}",
    ".o-ggrid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;}",
    ".o-gear{padding:7.5px 4px;border-radius:10px;border:1px solid rgba(255,255,255,0.09);background:var(--card2);color:#cbd5e1;font-size:10.4px;font-weight:600;cursor:pointer;text-align:center;transition:all .18s;}",
    ".o-gear.on{background:rgba(190,18,60,0.36);border-color:var(--rs);color:#fff;box-shadow:0 0 12px rgba(225,29,72,0.28);}",
    ".o-rgrid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;}",
    ".o-rule{display:flex;justify-content:space-between;align-items:center;gap:5px;padding:7.5px 8.5px;border-radius:10px;border:1px solid rgba(255,255,255,0.08);background:var(--card2);color:#cbd5e1;font-size:10.5px;font-weight:600;cursor:pointer;text-align:left;}",
    ".o-rule.on{background:rgba(190,18,60,0.32);border-color:var(--rs);color:#fff;}",
    ".o-sw{width:24px;height:13px;border-radius:99px;background:#334155;position:relative;flex:0 0 auto;transition:background .2s;}",
    ".o-sw::after{content:'';position:absolute;top:2px;left:2px;width:9px;height:9px;border-radius:50%;background:#fff;transition:left .2s;}",
    ".o-rule.on .o-sw{background:#e11d48;}.o-rule.on .o-sw::after{left:13px;}",
    ".o-tbox{padding:10px 11px;border-radius:11px;margin-bottom:9px;background:linear-gradient(90deg,rgba(190,18,60,0.22),rgba(217,119,6,0.16));border:1px solid rgba(253,224,71,0.34);}",
    ".o-tnum{font-size:20px;font-weight:900;color:var(--gd2);font-variant-numeric:tabular-nums;}",
    ".o-wstg{position:relative;width:100%;height:282px;display:flex;align-items:center;justify-content:center;margin:6px 0 8px;}",
    ".o-wstg canvas{width:268px;height:268px;display:block;}",
    ".o-wptr{position:absolute;top:2px;left:50%;transform:translateX(-50%);width:0;height:0;border-left:10px solid transparent;border-right:10px solid transparent;border-top:18px solid #fde047;filter:drop-shadow(0 2px 6px rgba(0,0,0,0.85));z-index:5;}",
    ".o-wspn{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:54px;height:54px;border-radius:50%;border:2.5px solid #fde68a;background:radial-gradient(circle,#e11d48,#881337);color:#fff;font-weight:900;font-size:11.5px;cursor:pointer;z-index:6;box-shadow:0 0 18px rgba(225,29,72,0.65);}",
    ".o-wres{display:none;padding:10px;border-radius:11px;background:rgba(190,18,60,0.18);border:1px solid rgba(253,224,71,0.45);margin-bottom:9px;}",
    ".o-wres.show{display:block;}",
    ".o-spanel{padding:10px 11px;border-radius:12px;background:rgba(0,0,0,0.34);border:1px solid rgba(253,224,71,0.22);margin-bottom:9px;}",
    ".o-mask{display:none;position:fixed;inset:0;background:rgba(0,0,0,0.82);z-index:65;align-items:center;justify-content:center;padding:18px;}",
    ".o-mask.show{display:flex;}",
    ".o-tkt{width:100%;max-width:385px;background:#140d18;color:#f8eff4;border-radius:16px;padding:15px;border:1.5px solid rgba(251,113,133,0.55);box-shadow:0 18px 46px rgba(0,0,0,0.78);}",
    ".o-tpre{white-space:pre-wrap;font-size:12px;line-height:1.66;color:#ffe4e6;background:#08050b;padding:10px 11px;border-radius:10px;margin:10px 0 12px;font-family:inherit;max-height:48vh;overflow-y:auto;border:1px solid rgba(255,255,255,0.08);}",
    ".o-tcopy{flex:1;padding:9.5px;border-radius:9px;border:none;background:linear-gradient(135deg,#e11d48,#9f1239);color:#fff;font-weight:700;font-size:12.2px;cursor:pointer;}",
    ".o-tcls{padding:9.5px 13px;border-radius:9px;border:1px solid rgba(255,255,255,0.14);background:transparent;color:#cbd5e1;font-weight:600;cursor:pointer;}",
    ".o-toast{position:fixed;top:58px;left:50%;transform:translateX(-50%);z-index:75;background:rgba(190,18,60,0.96);color:#fff;padding:6px 13px;border-radius:99px;font-size:11.2px;font-weight:600;border:1px solid rgba(254,205,211,0.45);opacity:0;pointer-events:none;transition:all .24s;white-space:nowrap;max-width:90%;overflow:hidden;text-overflow:ellipsis;}",
    ".o-toast.show{opacity:1;top:66px;}"
  ].join("\n");

  var stEl = document.createElement("style"); stEl.textContent = CSS; document.head.appendChild(stEl);

  var root = document.getElementById("obey-root") || document.getElementById("prism-root") || document.body;
  root.innerHTML =
    '<div class="o-toast" id="o-toast"></div><div class="o-app" id="o-app">' +
      '<div class="o-hdr">' +
        '<div class="o-brand"><span class="o-dot"></span><div><span class="o-ht">OBEY · 支配控制台</span><span class="o-hs">' + esc(sceneTitle) + '</span></div></div>' +
        '<div class="o-hr"><span class="o-scp">记分 <b id="o-tsc">0</b></span><button class="o-rec" id="o-orec">🧾 回执 <span class="o-rbg" id="o-rbg">0</span></button></div>' +
      '</div>' +
      '<div class="o-card">' +
        '<div class="o-brow"><span style="color:var(--gd2);font-weight:700;white-space:nowrap;">⚡ 支配施压度</span><div class="o-pbg"><div class="o-pfill" id="o-pbar" style="width:10%;"></div></div><b style="color:#fecdd3;width:34px;text-align:right;" id="o-ptxt">10%</b></div>' +
        '<div class="o-atags" id="o-atags"><span class="o-atag" style="opacity:.6;">尚未施加束缚与律令</span></div>' +
        '<div class="o-log" id="o-log">控制台已就绪 · 仅客观记录指令与施压，' + esc(charName) + '的真实反应由当前剧情与人设决定。</div>' +
      '</div>' +
      '<div class="o-nav" id="o-nav"><button class="o-nbtn on" data-p="leash">⛓️ 牵引·束缚</button><button class="o-nbtn" data-p="rules">📜 律令·指令</button><button class="o-nbtn" data-p="wheel">🎡 轮盘·记分</button></div>' +

      '<div id="op-leash"><div class="o-card">' +
        '<div class="o-hd"><span class="o-st">⛓️ 项圈定制与金属牵引链</span><span class="o-ss" id="o-cltxt">松紧：贴合</span></div>' +
        '<div class="o-row" id="o-csty" style="margin-bottom:6px;"></div><div class="o-row" id="o-clen" style="margin-bottom:8px;"></div>' +
        '<div class="o-lstg" id="o-lstg"><canvas id="o-lcv"></canvas><div class="o-chud"><span class="o-cbg" id="o-pbg2">牵引张力：0%</span><span class="o-cbg" style="color:#fda4af;border-color:rgba(251,113,133,0.35);" id="o-ybg">拽链 0 次</span></div><div class="o-ctip">👇 按住圆环向下/左右拽动 · 拉满触发猛拽施压</div></div>' +
        '<div class="o-irow" style="margin-top:0;margin-bottom:9px;"><input class="o-inp" id="o-engi" maxlength="10" placeholder="✒️ 在项圈金属牌刻字（实时刻在上方项圈中央）..." /><button class="o-btn gold" id="o-engb" style="flex:0 0 70px;">刻上去</button></div>' +
        '<div class="o-hd" style="margin-bottom:6px;"><span class="o-st">🖐️ 牵引与近身掌控（10种动作）</span><span class="o-ss">点即施压</span></div><div class="o-agrid" id="o-lacts"></div>' +
        '<div class="o-hd" style="margin-bottom:6px;"><span class="o-st">🖤 束缚与感官限制装备（12项）</span><span class="o-ss">自由叠加</span></div><div class="o-ggrid" id="o-gears"></div>' +
      '</div></div>' +

      '<div id="op-rules" style="display:none;"><div class="o-card">' +
        '<div class="o-hd" style="margin-bottom:5px;"><span class="o-st">👑 强制指定敬称</span><span class="o-ss" id="o-ctb">当前：未强制</span></div>' +
        '<div class="o-row" id="o-tpills" style="margin-bottom:6px;"></div>' +
        '<div class="o-irow" style="margin-top:0;margin-bottom:10px;"><input class="o-inp" id="o-ctinp" placeholder="✍️ 自定义要求' + esc(charName) + '叫你的专属称呼..." /><button class="o-btn gold" id="o-ctbtn" style="flex:0 0 70px;">立敬称</button></div>' +
        '<div class="o-hd" style="margin-bottom:6px;"><span class="o-st">🚫 绝对服从律令（12条铁律）</span><span class="o-ss">开关生效</span></div>' +
        '<div class="o-rgrid" id="o-rgrid"></div>' +
        '<div class="o-irow" style="margin-top:0;margin-bottom:10px;"><input class="o-inp" id="o-crinp" placeholder="📜 自由拟定一条专属规矩..." /><button class="o-btn red" id="o-crbtn" style="flex:0 0 72px;">立家规</button></div>' +
        '<div class="o-tbox"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><div><div style="font-size:11.6px;font-weight:800;color:#ffe4e6;">⏳ 律令忍耐倒计时考验</div><div style="font-size:10px;color:#fde68a;" id="o-tsub">选好考验项与时长后点击开始</div></div><div style="display:flex;align-items:center;gap:7px;"><span class="o-tnum" id="o-tnum">15s</span><button class="o-btn red" id="o-tbtn" style="flex:0 0 auto;padding:6px 11px;">开始</button></div></div><div class="o-row" id="o-tmps" style="margin-bottom:5px;"></div><div class="o-row" id="o-tdps"><button class="o-pill" data-dur="10" style="padding:2px 8px;font-size:10px;">10秒</button><button class="o-pill on" data-dur="15" style="padding:2px 8px;font-size:10px;">15秒</button><button class="o-pill" data-dur="30" style="padding:2px 8px;font-size:10px;">30秒</button><button class="o-pill" data-dur="60" style="padding:2px 8px;font-size:10px;">60秒</button></div></div>' +
        '<div class="o-hd" style="margin-bottom:6px;"><span class="o-st">📜 下达指令（18项分类预设 + 自由发令）</span></div>' +
        '<div class="o-row" id="o-ccats" style="margin-bottom:7px;"><button class="o-pill gon" data-cc="pose">🧎 姿态服从(6)</button><button class="o-pill" data-cc="talk">🗣️ 言语示弱(6)</button><button class="o-pill" data-cc="serve">👑 贴身侍奉(6)</button></div>' +
        '<div class="o-row" id="o-cpills" style="margin-bottom:6px;"></div>' +
        '<div class="o-irow"><input class="o-inp" id="o-ccin" placeholder="✍️ 自由输入任何你想命令' + esc(charName) + '做的动作或话..." /><button class="o-btn red" id="o-ccbt" style="flex:0 0 70px;">下令</button></div>' +
      '</div></div>' +

      '<div id="op-wheel" style="display:none;">' +
        '<div class="o-card"><div class="o-hd"><span class="o-st">🎡 支配命运轮盘（点中心开转）</span><span class="o-ss">可自由塞自定义狠招</span></div>' +
          '<div class="o-row" id="o-wmodes" style="margin-bottom:4px;"><button class="o-btn red" data-wm="punish">🔥 惩戒加码盘</button><button class="o-btn" data-wm="task">🎲 支配任务盘</button></div>' +
          '<div class="o-wstg"><div class="o-wptr"></div><canvas id="o-wcv" width="268" height="268"></canvas><button class="o-wspn" id="o-spin">开转</button></div>' +
          '<div class="o-wres" id="o-wres"></div>' +
          '<div class="o-irow" style="margin-top:0;"><input class="o-inp" id="o-asin" maxlength="14" placeholder="✍️ 往转盘里塞入你的自定义惩罚/指令..." /><button class="o-btn gold" id="o-asbt" style="flex:0 0 78px;">塞进轮盘</button></div>' +
        '</div>' +
        '<div class="o-card"><div class="o-hd"><span class="o-st">⚖️ 乖巧与违令记分簿</span><span class="o-ss">按' + esc(charName) + '正文表现亲自打分</span></div>' +
          '<div class="o-spanel"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><div><div style="font-size:11px;color:var(--mu);">当前累计表现分</div><div style="font-size:24px;font-weight:900;color:var(--gd2);font-variant-numeric:tabular-nums;" id="o-sbig">0 分</div></div><div style="text-align:right;font-size:10.5px;color:#fecdd3;" id="o-stier">裁决档位：观望考察中</div></div>' +
          '<div class="o-row"><button class="o-btn gold" id="o-sp1">+1 乖巧</button><button class="o-btn gold" id="o-sp2">+2 极乖</button><button class="o-btn red" id="o-sm1">-1 嘴硬/违令</button><button class="o-btn red" id="o-sm2">-2 反骨加罚</button></div></div>' +
          '<span class="o-lbl" style="margin-top:0;">⚡ 即时赏罚裁决与安全词</span>' +
          '<div class="o-row" style="margin-bottom:6px;"><button class="o-btn gold" data-vd="🏆 裁决赏赐：摸头夸奖/口头嘉奖">🏆 摸头嘉奖</button><button class="o-btn gold" data-vd="💋 裁决赏赐：恩准他主动触碰/亲吻一次">💋 恩准触碰</button></div>' +
          '<div class="o-row" style="margin-bottom:7px;"><button class="o-btn red" data-vd="⚠️ 裁决惩戒：记过警告，剥夺下一轮发言权" data-shk="1">⚠️ 剥夺发言权</button><button class="o-btn red" data-vd="🔥 裁决惩戒：违令清算，立刻加罚一项指令" data-shk="1">🔥 违令加罚</button></div>' +
          '<button class="o-btn soft" id="o-acbtn" style="width:100%;">🕊️ 叫停 / 安全词 · 解除全部束缚与律令</button>' +
        '</div>' +
      '</div>' +

      '<div class="o-mask" id="o-mask"><div class="o-tkt"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px dashed rgba(251,113,133,0.32);padding-bottom:8px;"><b style="font-size:13px;color:#fde68a;">⛓️ OBEY 支配指令小票</b><span style="font-size:10px;color:var(--mu);">客观指令 · 反应随人设</span></div><pre class="o-tpre" id="o-tpre"></pre><div class="o-row"><button class="o-tcls" id="o-tcls">继续操作</button><button class="o-tcopy" id="o-tcopy">📋 复制发给' + esc(charName) + '</button></div></div></div>' +
    '</div>';

  function $(id){ return document.getElementById(id); }
  function toast(m){ var e=$("o-toast"); e.textContent=m; e.classList.add("show"); clearTimeout(e._t); e._t=setTimeout(function(){ e.classList.remove("show"); },2100); }
  function mShk(){ $("o-app").classList.add("shake"); setTimeout(function(){ $("o-app").classList.remove("shake"); },260); }
  function setLog(t){ $("o-log").textContent = "▸ " + t; }

  var COLLARS = [{id:"leather",name:"🍷 暗红真皮",band:"#4c0519",rim:"#fb7185",metal:"#fde68a"},{id:"silver",name:"⛓️ 冰凉暗银",band:"#1e293b",rim:"#e2e8f0",metal:"#f8fafc"},{id:"velvet",name:"🖤 黑丝绒带",band:"#181024",rim:"#c084fc",metal:"#f472b6"},{id:"gold",name:"✨ 黑金定制",band:"#1c140d",rim:"#f59e0b",metal:"#fef08a"}];
  var CHAIN_LENS = [{id:"long",name:"长链(自由)",restY:186,links:13},{id:"mid",name:"半米牵引",restY:152,links:10},{id:"short",name:"贴身短链",restY:118,links:7},{id:"fixed",name:"🔒 定点锁扣",restY:96,links:5}];
  var LEASH_ACTS = [
    {id:"yank",t:"⚡ 猛地拽紧链条",d:"瞬间绷紧链身向下施压",shk:1,txt:"猛地拽紧金属牵引链向下施压"},
    {id:"wrap",t:"🔗 链条缠手拉近",d:"一圈圈绕掌心缩近距离",txt:"把链条一圈圈绕在手心缓缓拉近彼此距离"},
    {id:"tight",t:"🔒 项圈再紧一格",d:"贴紧脖颈与喉结线条",txt:"指尖把项圈皮带/搭扣又收紧了一格"},
    {id:"chin",t:"☝️ 食指挑起下巴",d:"抬起他的脸强迫直视",txt:"伸出食指勾起他下巴强迫抬头对视"},
    {id:"step",t:"👠 脚尖轻踩链尾",d:"垂落链尾被踩住限死幅度",shk:1,txt:"故意垂下链条尾端，用鞋尖/脚尖轻踩压住"},
    {id:"flick",t:"🔔 轻弹金属环脆响",d:"清脆撞击声无声示警",txt:"屈指轻弹项圈金属环发出清脆声响作为警告"},
    {id:"hand",t:"🤲 链尾塞回他手里",d:"“自己牵好，别松手”",txt:"把金属牵引环反向塞进他手里让他自己握紧"},
    {id:"lead",t:"🪞 牵着去镜前/墙边",d:"拉着链条引导换位",txt:"拉着牵引链把他带到镜子前/墙边站定"},
    {id:"pulse",t:"💓 按住项圈边脉搏",d:"贴近颈动脉感受跳动",txt:"微凉指腹贴着项圈边缘按住他颈侧动脉"},
    {id:"pet",t:"✋ 放缓力道抚侧颈",d:"顺着项圈边缘轻抚",txt:"暂时松开链条张力，指腹顺着项圈边缘轻抚侧颈"}
  ];
  var GEARS = [{id:"blind",ic:"🖤",name:"真丝蒙眼"},{id:"wrist",ic:"⛓️",name:"皮带束腕"},{id:"back",ic:"🪢",name:"双腕反剪"},{id:"ankle",ic:"🔗",name:"踝链限步"},{id:"mute",ic:"🔇",name:"禁声控制"},{id:"bell",ic:"🔔",name:"挂声控铃铛"},{id:"ice",ic:"🧊",name:"冰块温差"},{id:"wax",ic:"🕯️",name:"低温香氛蜡"},{id:"feath",ic:"🪶",name:"羽毛轻扫"},{id:"mirr",ic:"🪞",name:"落地镜逼视"},{id:"earp",ic:"🎧",name:"降噪隔绝"},{id:"lock",ic:"🔐",name:"链尾定点锁"}];
  var TITLES = ["主人","大小姐","姐姐","女王","小姐","宝贝"];
  var RULES = [{id:"notouch",name:"🚫 未准不许碰我"},{id:"title",name:"👑 回答必带敬称"},{id:"gaze",name:"👁️ 必须抬头对视"},{id:"mute",name:"🔇 不准发出声音"},{id:"kneel",name:"🧎 未准不许起身"},{id:"hands",name:"🙌 双手背在身后"},{id:"nono",name:"🔒 今夜禁止说「不」"},{id:"repeat",name:"🗣️ 必须复述指令"},{id:"nododge",name:"🎯 触碰不准躲闪"},{id:"askperm",name:"🙏 动作须先请示"},{id:"nohide",name:"🫣 不准遮挡神情"},{id:"double",name:"⚡ 违令惩罚翻倍"}];
  var TMODES = ["绝对静止不准动","对视不准移开眼","全程禁声忍耐","清晰报数不准抖"];
  var CMDS = {
    pose:["🧎 过来半跪/蹲坐到我面前仰起头","🙌 双手背到身后交叠，未准不许放下","🙇 低下头凑到我手边，乖乖让我扣项圈","🪑 坐直不准靠椅背，双手规矩放膝上","🧱 转身撑住墙面/桌沿，不准回头看我","🪞 站到镜子正前方，直视此刻的自己"],
    talk:["🗣️ 带上指定敬称，把刚才的话重说一遍","💬 凑近耳边，压低声音坦白此刻真实想法","🔢 一字一顿数满十秒，声音不准发颤","🙏 认真开口求我，直到我满意为止","🎙️ 一字不差把必须遵守的规矩念出来","🤫 承认今晚所有控制权都在我手里"],
    serve:["💋 俯下身，只准吻我的手背和指尖","👠 蹲下身替我脱鞋，手掌稳稳握住脚踝","🥂 亲手斟好酒/水递到我唇边伺候喝完","🧥 替我整理衣领或披上外套，不准越界","👀 闭上眼睛仰起脸，不准预判和躲避","🤲 主动把牵引链尾端双手奉到我掌心"]
  };
  var WDATA = {
    punish: (Array.isArray(CFG.wheelPunish) && CFG.wheelPunish.length >= 4) ? CFG.wheelPunish.slice() : ["项圈收紧一格","加罚30秒静止","强制戴蒙眼带","违令扣2分","双手反剪束腕","剥夺发言权","带敬称重说","轻拍手背示警"],
    task: (Array.isArray(CFG.wheelTask) && CFG.wheelTask.length >= 4) ? CFG.wheelTask.slice() : ["虔诚吻手背","贴耳说真心话","镜前仰头对视","含冰块10秒","递上链尾示弱","单膝蹲坐膝边","自报心率秘密","由你任选一项"]
  };

  var S = {
    count:0, score:parseInt(CFG.initScore,10)||0,
    collarStyle:"leather", chainLen:"mid", collarLv:0, collarText:"", yankCnt:0, leashMoves:[],
    gears:[], honorific:"", rules:[], customRules:[], cmdCat:"pose", timerMode:0, timerDur:15, timerRecords:[],
    cmds:[], wheelMode:"punish", wheelResults:[], verdicts:[]
  };
  function calcP(){ var p = Math.min(100, 10 + S.collarLv*10 + (S.chainLen==="short"?8:S.chainLen==="fixed"?14:0) + S.gears.length*6 + S.rules.length*5 + Math.min(18,S.yankCnt*4)); $("o-pbar").style.width=p+"%"; $("o-ptxt").textContent=p+"%"; }
  function mark(){ S.count++; var b=$("o-rbg"); b.textContent=S.count; b.classList.add("show"); calcP(); }
  function renderTags(){
    var a=[]; if(S.honorific) a.push("👑 敬称:"+S.honorific); if(S.collarText) a.push("✒️ 刻字:"+S.collarText);
    var cl=CHAIN_LENS.filter(function(x){return x.id===S.chainLen;})[0]; if(S.chainLen!=="mid") a.push("🔗 "+cl.name);
    if(S.collarLv>0) a.push(S.collarLv===2?"🔒 项圈贴喉":"⛓️ 项圈收紧");
    GEARS.forEach(function(g){ if(S.gears.indexOf(g.id)!==-1) a.push(g.ic+g.name); });
    RULES.forEach(function(r){ if(S.rules.indexOf(r.id)!==-1) a.push(r.name); });
    S.customRules.forEach(function(cr){ a.push("📜 "+cr); });
    $("o-atags").innerHTML = a.length ? a.map(function(t){return '<span class="o-atag">'+esc(t)+'</span>';}).join("") : '<span class="o-atag" style="opacity:.6;">尚未施加束缚与律令</span>';
    calcP();
  }

  $("o-nav").querySelectorAll(".o-nbtn").forEach(function(b){
    b.onclick=function(){ $("o-nav").querySelectorAll(".o-nbtn").forEach(function(x){x.classList.remove("on");}); b.classList.add("on"); var p=b.getAttribute("data-p"); ["leash","rules","wheel"].forEach(function(k){$("op-"+k).style.display=(k===p)?"block":"none";}); if(p==="leash") resizeL(); if(p==="wheel") drawW(); };
  });

  function renderCollarUI(){
    $("o-csty").innerHTML = COLLARS.map(function(c){ return '<button class="o-pill '+(S.collarStyle===c.id?"on":"")+'" data-cs="'+c.id+'">'+c.name+'</button>'; }).join("");
    $("o-csty").querySelectorAll("[data-cs]").forEach(function(b){ b.onclick=function(){ S.collarStyle=b.getAttribute("data-cs"); renderCollarUI(); setLog("更换项圈材质："+b.textContent); }; });
    $("o-clen").innerHTML = CHAIN_LENS.map(function(l){ return '<button class="o-pill '+(S.chainLen===l.id?"gon":"")+'" data-cl="'+l.id+'">'+l.name+'</button>'; }).join("");
    $("o-clen").querySelectorAll("[data-cl]").forEach(function(b){ b.onclick=function(){ S.chainLen=b.getAttribute("data-cl"); renderCollarUI(); renderTags(); mark(); setLog("锁定链长："+b.textContent); toast("🔗 "+b.textContent); }; });
  }
  renderCollarUI();
  $("o-engb").onclick=function(){ var v=$("o-engi").value.trim(); if(!v)return; S.collarText=v; $("o-engi").value=""; renderTags(); mark(); setLog("铭牌刻字：「"+v+"」"); toast("✒️ 已刻字："+v); };

  $("o-lacts").innerHTML = LEASH_ACTS.map(function(a,i){ return '<button class="o-abtn" data-la="'+i+'"><b style="font-size:11.1px;display:block;">'+a.t+'</b><span style="font-size:9.6px;color:var(--mu);">'+a.d+'</span></button>'; }).join("");
  $("o-lacts").querySelectorAll("[data-la]").forEach(function(b){
    b.onclick=function(){
      var a=LEASH_ACTS[parseInt(b.getAttribute("data-la"),10)];
      if(a.id==="yank"){ hy=lH-18; trigYank(true); return; }
      if(a.id==="tight"){ S.collarLv=(S.collarLv+1)%3; $("o-cltxt").textContent=["松紧：贴合","松紧：收紧一格","松紧：🔒 贴喉锁紧"][S.collarLv]; renderTags(); }
      if(a.shk) mShk(); if(S.leashMoves.indexOf(a.txt)===-1) S.leashMoves.push(a.txt); mark(); setLog("执行操作："+a.txt); toast(a.t);
    };
  });
  function renderGears(){
    $("o-gears").innerHTML = GEARS.map(function(g){ return '<button class="o-gear '+(S.gears.indexOf(g.id)!==-1?"on":"")+'" data-gid="'+g.id+'"><span style="font-size:15px;display:block;margin-bottom:1px;">'+g.ic+'</span>'+g.name+'</button>'; }).join("");
    $("o-gears").querySelectorAll("[data-gid]").forEach(function(b){ b.onclick=function(){ var id=b.getAttribute("data-gid"), g=GEARS.filter(function(x){return x.id===id;})[0], idx=S.gears.indexOf(id); if(idx===-1){S.gears.push(id);mark();setLog("施加装备：【"+g.name+"】");toast("🖤 已施加："+g.name);}else{S.gears.splice(idx,1);setLog("解除装备：【"+g.name+"】");} renderGears(); renderTags(); }; });
  }
  renderGears();

  var lStg=$("o-lstg"), lCv=$("o-lcv"), lCtx=lCv.getContext("2d"), lW=380, lH=252, dpr=Math.min(window.devicePixelRatio||1,2);
  function resizeL(){ lW=lStg.clientWidth||380; lH=lStg.clientHeight||252; lCv.width=lW*dpr; lCv.height=lH*dpr; lCtx.setTransform(dpr,0,0,dpr,0,0); }
  resizeL(); setTimeout(resizeL,130);
  var hx=190, hy=152, dragL=false, yTrig=false, spks=[];
  function trigYank(m){ S.yankCnt++; $("o-ybg").textContent="拽链 "+S.yankCnt+" 次"; mShk(); mark(); setLog("猛拽牵引链（第"+S.yankCnt+"次）· 等待"+charName+"真实反应"); for(var i=0;i<18;i++){var a=Math.random()*6.28,sp=1.5+Math.random()*3.6;spks.push({x:lW*0.5,y:58,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,a:1});} if(m) toast("⛓️ 已猛拽牵引链！"); }
  lCv.addEventListener("pointerdown",function(e){ var r=lCv.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top; if(Math.hypot(px-hx,py-hy)<64||py>85){dragL=true;yTrig=false;hx=px;hy=Math.max(88,Math.min(lH-18,py));} });
  lCv.addEventListener("pointermove",function(e){ if(!dragL)return; e.preventDefault(); var r=lCv.getBoundingClientRect(); hx=Math.max(32,Math.min(lW-32,e.clientX-r.left)); hy=Math.max(88,Math.min(lH-16,e.clientY-r.top)); var cl=CHAIN_LENS.filter(function(x){return x.id===S.chainLen;})[0]; var t=Math.min(100,Math.max(0,Math.round(((hy-cl.restY+12)/(lH-cl.restY-12))*100))); $("o-pbg2").textContent="牵引张力："+t+"%"; if(t>=85&&!yTrig){yTrig=true;trigYank(false);toast("⛓️ 链条拉满！施压已记录");} });
  window.addEventListener("pointerup",function(){ if(dragL){dragL=false;$("o-pbg2").textContent="牵引张力：0%";} });
  (function loopL(){
    var cl=CHAIN_LENS.filter(function(x){return x.id===S.chainLen;})[0], rx0=lW*0.5, ry0=cl.restY;
    if(!dragL){hx+=(rx0-hx)*0.16;hy+=(ry0-hy)*0.16;}
    var cs=COLLARS.filter(function(x){return x.id===S.collarStyle;})[0], dist=Math.hypot(hx-rx0,hy-56), strain=Math.min(1,Math.max(0,(dist-(ry0-56))/72));
    lCtx.clearRect(0,0,lW,lH); var cx=rx0, cy=48;
    var rg=lCtx.createRadialGradient(cx,cy,4,cx,cy,62+strain*34); rg.addColorStop(0,"rgba(225,29,72,"+(0.22+strain*0.48).toFixed(2)+")"); rg.addColorStop(1,"rgba(0,0,0,0)");
    lCtx.fillStyle=rg; lCtx.beginPath(); lCtx.arc(cx,cy,62+strain*34,0,6.28); lCtx.fill();
    var rx=56-S.collarLv*5; lCtx.strokeStyle=cs.band; lCtx.lineWidth=14; lCtx.beginPath(); lCtx.ellipse(cx,cy-4,rx,17,0,0,6.28); lCtx.stroke();
    lCtx.strokeStyle=strain>0.55?"#fb7185":cs.rim; lCtx.lineWidth=2.2; lCtx.beginPath(); lCtx.ellipse(cx,cy-4,rx,17,0,0,6.28); lCtx.stroke();
    if(S.collarText){ lCtx.fillStyle="rgba(10,6,12,0.92)"; lCtx.strokeStyle=cs.metal; lCtx.lineWidth=1.4; lCtx.fillRect(cx-38,cy-11,76,17); lCtx.strokeRect(cx-38,cy-11,76,17); lCtx.fillStyle=cs.metal; lCtx.font="bold 10px sans-serif"; lCtx.textAlign="center"; lCtx.textBaseline="middle"; lCtx.fillText(S.collarText,cx,cy-2); }
    lCtx.strokeStyle=strain>0.6?"#fde047":cs.metal; lCtx.lineWidth=4; lCtx.beginPath(); lCtx.arc(cx,cy+16,10,0,6.28); lCtx.stroke();
    var sy=cy+25;
    for(var i=1;i<=cl.links;i++){ var t=i/(cl.links+1),sag=(1-strain)*12*Math.sin(t*Math.PI),lx=cx+(hx-cx)*t,ly=sy+(hy-sy)*t+sag*0.35; lCtx.save(); lCtx.translate(lx,ly); lCtx.rotate(Math.atan2(hy-sy,hx-cx)); lCtx.strokeStyle=strain>0.65?"#fb7185":(i%2?cs.metal:"#94a3b8"); lCtx.lineWidth=2.6; lCtx.beginPath(); lCtx.ellipse(0,0,7,i%2?3.5:5,0,0,6.28); lCtx.stroke(); lCtx.restore(); }
    var hr=dragL?25:21; lCtx.strokeStyle=strain>0.6?"#fb7185":cs.metal; lCtx.lineWidth=4; lCtx.beginPath(); lCtx.arc(hx,hy,hr,0,6.28); lCtx.stroke();
    lCtx.fillStyle="rgba(18,12,22,0.88)"; lCtx.beginPath(); lCtx.arc(hx,hy,hr-3,0,6.28); lCtx.fill();
    lCtx.fillStyle="#ffe4e6"; lCtx.font="bold 11px sans-serif"; lCtx.textAlign="center"; lCtx.textBaseline="middle"; lCtx.fillText(S.chainLen==="fixed"?"已锁":(dragL?"拉紧":"拽拉"),hx,hy);
    for(var s=spks.length-1;s>=0;s--){ var sp=spks[s]; sp.x+=sp.vx; sp.y+=sp.vy; sp.a-=0.035; if(sp.a<=0){spks.splice(s,1);continue;} lCtx.globalAlpha=sp.a; lCtx.fillStyle="#fde047"; lCtx.beginPath(); lCtx.arc(sp.x,sp.y,2,0,6.28); lCtx.fill(); }
    lCtx.globalAlpha=1; requestAnimationFrame(loopL);
  })();

  function renderTitles(){
    $("o-tpills").innerHTML = TITLES.map(function(t){ return '<button class="o-pill '+(S.honorific===t?"gon":"")+'" data-ti="'+t+'">'+t+'</button>'; }).join("");
    $("o-tpills").querySelectorAll("[data-ti]").forEach(function(b){ b.onclick=function(){ var v=b.getAttribute("data-ti"); S.honorific=(S.honorific===v)?"":v; $("o-ctb").textContent="当前："+(S.honorific||"未强制"); renderTitles(); renderTags(); if(S.honorific){mark();setLog("指定强制敬称：「"+S.honorific+"」");toast("👑 敬称："+S.honorific);} }; });
  }
  renderTitles();
  $("o-ctbtn").onclick=function(){ var v=$("o-ctinp").value.trim(); if(!v)return; S.honorific=v; $("o-ctinp").value=""; $("o-ctb").textContent="当前："+v; renderTitles(); renderTags(); mark(); setLog("指定敬称：「"+v+"」"); toast("👑 敬称："+v); };

  function renderRules(){
    $("o-rgrid").innerHTML = RULES.map(function(r){ return '<button class="o-rule '+(S.rules.indexOf(r.id)!==-1?"on":"")+'" data-rid="'+r.id+'"><span>'+r.name+'</span><span class="o-sw"></span></button>'; }).join("");
    $("o-rgrid").querySelectorAll("[data-rid]").forEach(function(b){ b.onclick=function(){ var id=b.getAttribute("data-rid"),r=RULES.filter(function(x){return x.id===id;})[0],idx=S.rules.indexOf(id); if(idx===-1){S.rules.push(id);mark();setLog("开启律令：【"+r.name+"】");toast("📜 "+r.name);}else{S.rules.splice(idx,1);setLog("解除律令：【"+r.name+"】");} renderRules(); renderTags(); }; });
  }
  renderRules();
  $("o-crbtn").onclick=function(){ var v=$("o-crinp").value.trim(); if(!v)return; S.customRules.push(v); $("o-crinp").value=""; renderTags(); mark(); setLog("新增家规：「"+v+"」"); toast("📜 已立家规"); };

  function renderTModes(){
    $("o-tmps").innerHTML = TMODES.map(function(m,i){ return '<button class="o-pill '+(S.timerMode===i?"gon":"")+'" data-tm="'+i+'" style="padding:2.5px 8px;font-size:10px;">'+m+'</button>'; }).join("");
    $("o-tmps").querySelectorAll("[data-tm]").forEach(function(b){ b.onclick=function(){ S.timerMode=parseInt(b.getAttribute("data-tm"),10); renderTModes(); }; });
  }
  renderTModes();
  var tLeft=15, tIv=null;
  $("o-tdps").querySelectorAll("[data-dur]").forEach(function(b){ b.onclick=function(){ if(tIv)return; $("o-tdps").querySelectorAll("[data-dur]").forEach(function(x){x.classList.remove("on");}); b.classList.add("on"); S.timerDur=parseInt(b.getAttribute("data-dur"),10); tLeft=S.timerDur; $("o-tnum").textContent=tLeft+"s"; }; });
  $("o-tbtn").onclick=function(){
    if(tIv){ clearInterval(tIv); tIv=null; tLeft=S.timerDur; $("o-tnum").textContent=tLeft+"s"; $("o-tbtn").textContent="开始"; $("o-tsub").textContent="已中止"; return; }
    tLeft=S.timerDur; $("o-tbtn").textContent="中止"; var mn=TMODES[S.timerMode]; $("o-tsub").textContent="⏳ 进行中："+mn; setLog("启动"+S.timerDur+"秒考验：【"+mn+"】");
    tIv=setInterval(function(){ tLeft--; $("o-tnum").textContent=tLeft+"s"; if(tLeft<=0){ clearInterval(tIv); tIv=null; $("o-tbtn").textContent="再来"; var rec=S.timerDur+"秒「"+mn+"」考验"; $("o-tsub").textContent="✅ 计时结束 · 已记入回执"; if(S.timerRecords.indexOf(rec)===-1) S.timerRecords.push(rec); mark(); setLog("倒计时完成："+rec); toast("⏳ 计时完成"); } },1000);
  };

  function renderCmds(){
    var list=CMDS[S.cmdCat];
    $("o-cpills").innerHTML = list.map(function(c){ return '<button class="o-pill '+(S.cmds.indexOf(c)!==-1?"on":"")+'" data-cmd="'+esc(c)+'">'+esc(c)+'</button>'; }).join("");
    $("o-cpills").querySelectorAll("[data-cmd]").forEach(function(b){ b.onclick=function(){ var c=b.getAttribute("data-cmd"); if(S.cmds.indexOf(c)===-1) S.cmds.push(c); renderCmds(); mark(); setLog("下达指令："+c); toast("👑 已下令"); }; });
  }
  renderCmds();
  $("o-ccats").querySelectorAll("[data-cc]").forEach(function(b){ b.onclick=function(){ $("o-ccats").querySelectorAll("[data-cc]").forEach(function(x){x.classList.remove("gon");}); b.classList.add("gon"); S.cmdCat=b.getAttribute("data-cc"); renderCmds(); }; });
  $("o-ccbt").onclick=function(){ var v=$("o-ccin").value.trim(); if(!v)return; S.cmds.push("自定义命令：「"+v+"」"); $("o-ccin").value=""; mark(); setLog("自定义命令：「"+v+"」"); toast("👑 已发令"); };

  var wCv=$("o-wcv"), wCtx=wCv.getContext("2d"); wCv.width=268*dpr; wCv.height=268*dpr; wCtx.scale(dpr,dpr);
  var wAng=0, wVel=0, spin=false, SCOLS=["#881337","#1c1022","#9f1239","#27152e","#be123c","#170e1c","#7f1d1d","#2b1724"];
  function drawW(){
    var items=WDATA[S.wheelMode], n=items.length, arc=(Math.PI*2)/n; wCtx.clearRect(0,0,268,268);
    wCtx.strokeStyle="#fde68a"; wCtx.lineWidth=3; wCtx.beginPath(); wCtx.arc(134,134,127,0,6.28); wCtx.stroke();
    for(var i=0;i<n;i++){
      var s=wAng+i*arc, e=s+arc; wCtx.fillStyle=SCOLS[i%SCOLS.length]; wCtx.beginPath(); wCtx.moveTo(134,134); wCtx.arc(134,134,124,s,e); wCtx.closePath(); wCtx.fill();
      wCtx.strokeStyle="rgba(253,224,71,0.35)"; wCtx.lineWidth=1.2; wCtx.stroke();
      wCtx.save(); wCtx.translate(134,134); wCtx.rotate(s+arc/2); wCtx.fillStyle="#fef9c3"; wCtx.font="bold 10.5px sans-serif"; wCtx.textAlign="right"; wCtx.textBaseline="middle";
      wCtx.fillText(items[i].length>8?items[i].slice(0,7)+"…":items[i],112,0); wCtx.restore();
    }
  }
  drawW();
  $("o-spin").onclick=function(){
    if(spin)return; spin=true; wVel=0.34+Math.random()*0.22; $("o-wres").classList.remove("show");
    (function st(){ wAng+=wVel; wVel*=0.982; drawW(); if(wVel>0.003) requestAnimationFrame(st); else {
      spin=false; var items=WDATA[S.wheelMode], n=items.length, arc=(Math.PI*2)/n;
      var hit=items[Math.floor((((-Math.PI/2-wAng)%(Math.PI*2)+Math.PI*2)%(Math.PI*2))/arc)%n];
      $("o-wres").innerHTML='<div style="font-size:12.4px;font-weight:800;color:#fef08a;margin-bottom:6px;">🎯 轮盘裁定：【'+esc(hit)+'】</div><div class="o-row"><button class="o-btn red" id="o-exw">✅ 执行此项（记入回执）</button><button class="o-btn" id="o-rew" style="flex:0 0 72px;">🔄 重转</button></div>';
      $("o-wres").classList.add("show");
      $("o-exw").onclick=function(){ if(S.wheelResults.indexOf(hit)===-1) S.wheelResults.push(hit); mark(); setLog("轮盘执行：【"+hit+"】"); toast("🎯 已写入回执"); };
      $("o-rew").onclick=function(){ $("o-spin").click(); };
    } })();
  };
  $("o-wmodes").querySelectorAll("[data-wm]").forEach(function(b){ b.onclick=function(){ if(spin)return; $("o-wmodes").querySelectorAll("[data-wm]").forEach(function(x){x.classList.remove("red");}); b.classList.add("red"); S.wheelMode=b.getAttribute("data-wm"); $("o-wres").classList.remove("show"); drawW(); }; });
  $("o-asbt").onclick=function(){ var v=$("o-asin").value.trim(); if(!v)return; WDATA[S.wheelMode].unshift(v); if(WDATA[S.wheelMode].length>10) WDATA[S.wheelMode].pop(); $("o-asin").value=""; drawW(); toast("🎡 已塞进轮盘："+v); };

  function updSc(d,r){ S.score+=d; var txt=(S.score>0?"+":"")+S.score; $("o-tsc").textContent=txt; $("o-sbig").textContent=txt+" 分"; $("o-stier").textContent=S.score>=3?"裁决档位：🏆 表现极佳":S.score>0?"裁决档位：✨ 尚算乖巧":S.score===0?"裁决档位：观望考察中":S.score>-3?"裁决档位：⚠️ 记过警告":"裁决档位：🔥 违令清算线"; if(d<0) mShk(); mark(); setLog("表现记分 "+(d>0?"+":"")+d+"（"+r+"），总分 "+txt); toast((d>0?"🏆 ":"⚠️ ")+r); }
  $("o-sp1").onclick=function(){updSc(1,"表现乖巧");}; $("o-sp2").onclick=function(){updSc(2,"极度顺从");}; $("o-sm1").onclick=function(){updSc(-1,"嘴硬/违令");}; $("o-sm2").onclick=function(){updSc(-2,"反骨加罚");};
  document.querySelectorAll("[data-vd]").forEach(function(b){ b.onclick=function(){ var t=b.getAttribute("data-vd"); if(b.getAttribute("data-shk")) mShk(); if(S.verdicts.indexOf(t)===-1) S.verdicts.push(t); mark(); setLog("下达裁决："+t); toast(t); }; });
  $("o-acbtn").onclick=function(){ S.gears=[]; S.rules=[]; S.customRules=[]; S.collarLv=0; S.chainLen="long"; renderCollarUI(); renderGears(); renderRules(); renderTags(); var t="🕊️ 解除全部束缚与律令"; if(S.verdicts.indexOf(t)===-1) S.verdicts.push(t); mark(); setLog(t); toast("🕊️ 已解除全部限制"); };

  function buildTkt(){
    var cs=COLLARS.filter(function(x){return x.id===S.collarStyle;})[0], cl=CHAIN_LENS.filter(function(x){return x.id===S.chainLen;})[0];
    var L=["⛓️ OBEY 支配指令小票｜施压度 "+$("o-ptxt").textContent+"｜表现分 "+(S.score>0?"+":"")+S.score];
    var ci=[cs.name,cl.name]; if(S.collarText) ci.push("铭牌刻字「"+S.collarText+"」"); if(S.collarLv>0) ci.push(S.collarLv===2?"贴喉锁紧":"收紧一格"); if(S.yankCnt>0) ci.push("拽链×"+S.yankCnt);
    if(S.yankCnt||S.collarLv||S.collarText||S.chainLen!=="mid"||S.leashMoves.length) L.push("• ⛓️ 牵引操作："+ci.join(" · ")+(S.leashMoves.length?("｜"+S.leashMoves.slice(-4).join("；")):""));
    if(S.gears.length) L.push("• 🖤 施加装备："+GEARS.filter(function(g){return S.gears.indexOf(g.id)!==-1;}).map(function(g){return g.name;}).join(" / "));
    var rl=[]; if(S.honorific) rl.push("强制敬称「"+S.honorific+"」"); RULES.forEach(function(r){if(S.rules.indexOf(r.id)!==-1) rl.push(r.name);}); S.customRules.forEach(function(cr){rl.push("家规「"+cr+"」");});
    if(rl.length) L.push("• 🚫 生效律令："+rl.join("、"));
    if(S.timerRecords.length) L.push("• ⏳ 忍耐考验："+S.timerRecords.slice(-2).join("；"));
    if(S.cmds.length) L.push("• 📜 下达指令："+S.cmds.slice(-4).join("；"));
    if(S.wheelResults.length) L.push("• 🎡 轮盘裁定："+S.wheelResults.slice(-3).join("、"));
    if(S.verdicts.length) L.push("• ⚖️ 赏罚裁决："+S.verdicts.slice(-3).join(" / "));
    if(L.length===1) L.push("• 握紧牵引环，正式接管当前场景的主导权。");
    return L.join("\n");
  }
  $("o-orec").onclick=function(){ $("o-tpre").textContent=buildTkt(); $("o-mask").classList.add("show"); };
  $("o-tcls").onclick=function(){ $("o-mask").classList.remove("show"); };
  $("o-mask").onclick=function(e){ if(e.target===this) this.classList.remove("show"); };
  $("o-tcopy").onclick=function(){
    var txt=$("o-tpre").textContent, ok=function(){ $("o-tcopy").textContent="✅ 已复制！"; setTimeout(function(){ $("o-tcopy").textContent="📋 复制发给"+charName; },1800); };
    if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok).catch(function(){var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand("copy");document.body.removeChild(ta);ok();});
    else{var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand("copy");document.body.removeChild(ta);ok();}
  };
})();
