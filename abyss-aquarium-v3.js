/* ABYSS v3.0 · 午夜包场海洋王国（6生态馆·14生物·潜水员举牌·开蚌·夜宿） | 原创作者：阿玥玥（禁二传二改/拆包商用） */
(function(){
  if(window.__ABYSS_V3_LOADED__) return;
  window.__ABYSS_V3_LOADED__ = true;

  var CFG = window.ABYSS_DATA || window.PRISM_DATA || {};
  var charName = CFG.charName || "他";
  var subTitle = CFG.subTitle || "包场夜游 · 6大生态馆 · 14种海洋生物";
  function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  var CSS = [
    ":root{--bg:#020813;--card:rgba(7,18,35,0.9);--card2:rgba(13,29,54,0.92);--bd:rgba(56,189,248,0.22);--cy:#38bdf8;--cy2:#bae6fd;--gd:#fbbf24;--gd2:#fef08a;--tx:#f0f9ff;--mu:#7fa2be;}",
    "*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}",
    "html,body{margin:0;padding:0;background:var(--bg);color:var(--tx);font-family:-apple-system,BlinkMacSystemFont,'PingFang SC','Helvetica Neue',sans-serif;font-size:13px;line-height:1.5;}",
    ".a-app{max-width:468px;margin:0 auto;min-height:100vh;padding-bottom:26px;background:radial-gradient(circle at 50% 0%,rgba(14,165,233,0.16),transparent 48%),var(--bg);}",
    ".a-hdr{display:flex;justify-content:space-between;align-items:center;gap:6px;padding:8.5px 12px;border-bottom:1px solid var(--bd);background:rgba(3,10,22,0.92);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);position:sticky;top:0;z-index:35;}",
    ".a-ht{font-weight:900;font-size:13.5px;letter-spacing:.7px;color:var(--cy2);}",
    ".a-hs{font-size:10px;color:var(--mu);display:block;margin-top:-1px;max-width:210px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}",
    ".a-hr{display:flex;align-items:center;gap:5px;flex:0 0 auto;}",
    ".a-dtag{font-size:10px;color:var(--gd2);background:rgba(245,158,11,0.16);border:1px solid rgba(251,191,36,0.34);padding:3px 7px;border-radius:99px;}",
    ".a-rec{display:inline-flex;align-items:center;gap:4px;padding:4px 8.5px;border-radius:99px;border:1px solid rgba(186,230,253,0.42);background:rgba(14,165,233,0.24);color:#e0f2fe;font-size:11px;font-weight:700;cursor:pointer;}",
    ".a-rbg{min-width:15px;height:15px;line-height:15px;text-align:center;border-radius:99px;background:#0ea5e9;color:#fff;font-size:9.5px;padding:0 4px;display:none;}",
    ".a-rbg.show{display:inline-block;}",
    ".a-tw{padding:9px 11px 6px;}",
    ".a-tank{position:relative;width:100%;height:352px;border-radius:16px;overflow:hidden;border:1.5px solid rgba(56,189,248,0.36);box-shadow:0 16px 38px rgba(0,0,0,0.75),0 0 34px rgba(14,165,233,0.16);background:#020a16;touch-action:none;user-select:none;}",
    ".a-tank canvas{position:absolute;inset:0;width:100%;height:100%;display:block;}",
    ".a-thud{position:absolute;top:8px;left:9px;right:9px;z-index:5;display:flex;justify-content:space-between;pointer-events:none;}",
    ".a-tbg{font-size:10px;font-weight:700;color:#e0f2fe;background:rgba(2,10,22,0.68);border:1px solid rgba(56,189,248,0.3);padding:2.5px 8px;border-radius:99px;backdrop-filter:blur(6px);}",
    ".a-ttip{position:absolute;bottom:7px;left:50%;transform:translateX(-50%);z-index:5;background:rgba(2,10,22,0.64);color:#bae6fd;padding:2px 10px;border-radius:99px;font-size:10px;white-space:nowrap;pointer-events:none;max-width:94%;overflow:hidden;text-overflow:ellipsis;}",
    ".a-fl{position:absolute;inset:0;background:#e0f2fe;opacity:0;pointer-events:none;z-index:9;}",
    ".a-fl.pop{animation:aflp .45s ease-out;}",
    "@keyframes aflp{0%{opacity:.92;}100%{opacity:0;}}",
    ".a-tstr{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;padding:3px 11px 7px;}",
    ".a-tt{padding:6px 1px;border-radius:9px;border:1px solid rgba(255,255,255,0.09);background:var(--card2);color:#cbd5e1;font-size:10px;font-weight:700;cursor:pointer;text-align:center;}",
    ".a-tt.on{background:rgba(14,165,233,0.34);border-color:var(--cy);color:#fff;box-shadow:0 0 12px rgba(56,189,248,0.28);}",
    ".a-nav{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;padding:0 11px 4px;}",
    ".a-nb{padding:7.5px 2px;border-radius:10px;border:1px solid var(--bd);background:var(--card);color:var(--mu);font-size:10.8px;font-weight:800;cursor:pointer;text-align:center;}",
    ".a-nb.on{background:linear-gradient(155deg,rgba(3,105,161,0.58),rgba(30,58,138,0.62));border-color:var(--cy2);color:#fff;}",
    ".a-card{margin:6px 11px 10px;padding:11px 12px;border-radius:15px;background:var(--card);border:1px solid var(--bd);}",
    ".a-hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:6px;}",
    ".a-st{font-weight:800;font-size:12.4px;color:var(--cy2);}",
    ".a-ss{font-size:10px;color:var(--mu);}",
    ".a-lbl{font-size:10.4px;color:var(--mu);margin:8px 0 5px;display:block;font-weight:600;}",
    ".a-row{display:flex;gap:6px;flex-wrap:wrap;}",
    ".a-btn{flex:1;padding:8px 8px;border-radius:9px;border:1px solid rgba(56,189,248,0.24);background:var(--card2);color:#e0f2fe;font-size:11.2px;font-weight:700;cursor:pointer;text-align:center;transition:transform .12s;}",
    ".a-btn:active{transform:scale(.96);}",
    ".a-btn.pri{background:linear-gradient(135deg,#0284c7,#1d4ed8);border-color:rgba(186,230,253,0.48);color:#fff;}",
    ".a-btn.gold{background:rgba(245,158,11,0.22);border-color:rgba(251,191,36,0.52);color:#fef08a;}",
    ".a-btn.vio{background:rgba(168,85,247,0.22);border-color:rgba(216,180,254,0.45);color:#f3e8ff;}",
    ".a-pill{padding:5px 9px;border-radius:99px;font-size:10.8px;cursor:pointer;background:var(--card2);border:1px solid rgba(255,255,255,0.09);color:#cbd5e1;transition:all .15s;}",
    ".a-pill.on{background:rgba(14,165,233,0.32);border-color:var(--cy);color:#fff;font-weight:700;}",
    ".a-irow{display:flex;gap:6px;margin-top:7px;}",
    ".a-inp{flex:1;background:rgba(2,8,18,0.58);border:1px solid var(--bd);border-radius:9px;padding:7.5px 10px;color:#fff;font-size:12px;outline:none;}",
    ".a-inp:focus{border-color:var(--cy);}",
    ".a-ag{display:grid;grid-template-columns:1fr 1fr;gap:6px;}",
    ".a-ab{text-align:left;padding:8px 9px;border-radius:10px;border:1px solid rgba(255,255,255,0.08);background:var(--card2);color:#fff;cursor:pointer;}",
    ".a-ab:active{transform:scale(.97);border-color:var(--cy);}",
    ".a-dg{display:grid;grid-template-columns:repeat(2,1fr);gap:7px;}",
    ".a-dc{padding:8.5px;border-radius:11px;background:var(--card2);border:1px solid rgba(255,255,255,0.08);cursor:pointer;transition:all .18s;}",
    ".a-dc.got{border-color:rgba(56,189,248,0.52);background:rgba(14,165,233,0.14);}",
    ".a-shg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:9px;}",
    ".a-sh{padding:11px 5px;border-radius:12px;background:radial-gradient(circle at 50% 35%,rgba(56,189,248,0.18),rgba(10,20,38,0.92));border:1.5px solid rgba(186,230,253,0.28);text-align:center;cursor:pointer;}",
    ".a-sh.op{border-color:#fde047;background:rgba(245,158,11,0.15);}",
    ".a-pres{display:none;padding:9px 10px;border-radius:11px;background:rgba(245,158,11,0.12);border:1px dashed rgba(253,224,71,0.52);color:#fef3c7;font-size:11.3px;margin-bottom:9px;}",
    ".a-pres.show{display:block;}",
    ".a-pf{padding:10px;border-radius:12px;background:linear-gradient(160deg,#08203e,#031024);border:1.5px solid rgba(186,230,253,0.45);margin-bottom:8px;text-align:center;}",
    ".a-mask{display:none;position:fixed;inset:0;background:rgba(0,6,16,0.82);z-index:65;align-items:center;justify-content:center;padding:18px;}",
    ".a-mask.show{display:flex;}",
    ".a-tkt{width:100%;max-width:385px;background:linear-gradient(165deg,#08192e,#040e1c);color:#f0f9ff;border-radius:16px;padding:15px;border:1.5px solid rgba(56,189,248,0.5);box-shadow:0 18px 46px rgba(0,0,0,0.75);}",
    ".a-tpre{white-space:pre-wrap;font-size:12px;line-height:1.66;color:#e0f2fe;background:rgba(2,8,18,0.75);padding:10px 11px;border-radius:10px;margin:10px 0 12px;font-family:inherit;max-height:48vh;overflow-y:auto;border:1px solid rgba(56,189,248,0.18);}",
    ".a-tcopy{flex:1;padding:9.5px;border-radius:9px;border:none;background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;font-weight:700;font-size:12.2px;cursor:pointer;}",
    ".a-tcls{padding:9.5px 13px;border-radius:9px;border:1px solid rgba(186,230,253,0.22);background:transparent;color:#bae6fd;font-weight:600;cursor:pointer;}",
    ".a-toast{position:fixed;top:56px;left:50%;transform:translateX(-50%);z-index:75;background:rgba(3,105,161,0.96);color:#fff;padding:6px 13px;border-radius:99px;font-size:11.2px;font-weight:600;border:1px solid rgba(186,230,253,0.45);opacity:0;pointer-events:none;transition:all .24s;white-space:nowrap;max-width:90%;overflow:hidden;text-overflow:ellipsis;}",
    ".a-toast.show{opacity:1;top:64px;}"
  ].join("\n");
  var stEl=document.createElement("style"); stEl.textContent=CSS; document.head.appendChild(stEl);

  var root = document.getElementById("abyss-root") || document.getElementById("prism-root") || document.body;
  root.innerHTML =
    '<div class="a-toast" id="a-toast"></div><div class="a-app">' +
      '<div class="a-hdr"><div><span class="a-ht">🌊 ABYSS · 午夜海洋王国</span><span class="a-hs">' + esc(subTitle) + '</span></div>' +
        '<div class="a-hr"><span class="a-dtag" id="a-dtag">📖 图鉴 3/14</span><button class="a-rec" id="a-orec">🧾 回执 <span class="a-rbg" id="a-rbg">0</span></button></div></div>' +
      '<div class="a-tw"><div class="a-tank" id="a-tbox"><canvas id="a-cv"></canvas><div class="a-fl" id="a-fl"></div>' +
        '<div class="a-thud"><span class="a-tbg" id="a-zbg">🐋 深海大洋</span><span class="a-tbg" id="a-tbg2">☝️ 逗生物</span></div>' +
        '<div class="a-ttip" id="a-ttip">☝️ 鲸鲨、魔鬼鱼、鲨鱼、海龟同缸巡游！点下方切换月夜海豚湾与珊瑚馆</div></div></div>' +
      '<div class="a-tstr" id="a-tstr"><button class="a-tt on" data-tl="tease">☝️ 逗生物</button><button class="a-tt" data-tl="feed">🍤 撒饵</button><button class="a-tt" data-tl="bubble">🫧 泡泡</button><button class="a-tt" data-tl="sonar">🎶 声呐</button><button class="a-tt" data-tl="torch">🔦 手电</button></div>' +
      '<div class="a-nav" id="a-nav"><button class="a-nb on" data-p="hall">🗺️ 6大展馆</button><button class="a-nb" data-p="dex">📖 14生物</button><button class="a-nb" data-p="shop">🦪 开蚌吃逛</button><button class="a-nb" data-p="night">⛺ 剪影夜宿</button></div>' +

      '<div id="ap-hall"><div class="a-card"><div class="a-hd"><span class="a-st">🗺️ 切换 6 大实景生态馆（水缸实时变）</span><span class="a-ss">每种玩法不同</span></div><div class="a-row" id="a-zrow" style="margin-bottom:10px;"></div>' +
        '<div style="padding:9px 10px;border-radius:11px;background:rgba(14,165,233,0.12);border:1px dashed rgba(186,230,253,0.42);margin-bottom:10px;"><div style="font-size:11.6px;font-weight:800;color:#fef08a;margin-bottom:4px;">🤿 召唤潜水员隔着玻璃举牌！（实时游进水缸）</div>' +
        '<div class="a-row" id="a-dpre" style="margin-bottom:6px;"><button class="a-pill" data-dp="你比白鲸还会臭美">🦭 调侃白鲸</button><button class="a-pill" data-dp="今晚不许装高冷！">❄️ 拆穿高冷</button><button class="a-pill" data-dp="帮我买蓝盐冰激凌">🍦 讨冰激凌</button><button class="a-pill" data-dp="别看鱼了，看我">✨ 专心看我</button></div>' +
        '<div class="a-irow" style="margin-top:0;"><input class="a-inp" id="a-dinp" maxlength="16" placeholder="✍️ 输入任意字让潜水员举在玻璃后..." /><button class="a-btn gold" id="a-dbtn" style="flex:0 0 80px;">下潜举牌</button></div></div>' +
        '<div class="a-hd" style="margin-bottom:6px;"><span class="a-st">🌊 展馆双人互动与整活（8项）</span><span class="a-ss">零固定反应·随人设</span></div><div class="a-ag" id="a-hacts"></div>' +
      '</div></div>' +

      '<div id="ap-dex" style="display:none;"><div class="a-card"><div class="a-hd"><span class="a-st">📖 午夜海洋图鉴（点卡直达 + 拿冷知识 cue 他）</span><span class="a-ss" id="a-dprog">已集齐 3/14</span></div><div class="a-dg" id="a-dgrid"></div></div></div>' +

      '<div id="ap-shop" style="display:none;">' +
        '<div class="a-card"><div class="a-hd"><span class="a-st">🦪 现撬深海珍珠蚌盲盒（6种稀有度）</span><span class="a-ss">撬完可定制饰品</span></div>' +
          '<div class="a-shg" id="a-shg"><div class="a-sh" data-sh="0"><div style="font-size:28px;">🦪</div><div style="font-size:11px;font-weight:700;margin-top:3px;">深渊老蚌</div><div style="font-size:9.5px;color:var(--mu);">沉甸甸泛金光</div></div><div class="a-sh" data-sh="1"><div style="font-size:28px;">🦪</div><div style="font-size:11px;font-weight:700;margin-top:3px;">珊瑚粉贝</div><div style="font-size:9.5px;color:var(--mu);">贝纹极细腻</div></div><div class="a-sh" data-sh="2"><div style="font-size:28px;">🦪</div><div style="font-size:11px;font-weight:700;margin-top:3px;">黑曜石蚌</div><div style="font-size:9.5px;color:var(--mu);">隐约泛冷紫</div></div></div>' +
          '<div class="a-pres" id="a-pres"></div>' +
          '<div class="a-row" id="a-mrow" style="display:none;margin-bottom:4px;"><button class="a-btn gold" data-mt="镶成素圈戒指">💍 做戒指</button><button class="a-btn gold" data-mt="做成西装袖扣">👔 做袖扣</button><button class="a-btn gold" data-mt="穿成锁骨项链">📿 穿项链</button><button class="a-btn gold" data-mt="做成手机挂绳">📱 做挂绳</button></div></div>' +
        '<div class="a-card"><div class="a-hd"><span class="a-st">🍧 海洋馆限定蓝盐小吃车</span><span class="a-ss">边逛边炫</span></div><div class="a-ag" id="a-sng"></div></div>' +
        '<div class="a-card"><div class="a-hd"><span class="a-st">🛍️ 出口海洋毛绒纪念品店（8款）</span><span class="a-ss">装进周边袋</span></div><div class="a-ag" id="a-shpg"></div></div>' +
      '</div>' +

      '<div id="ap-night" style="display:none;">' +
        '<div class="a-card"><div class="a-hd"><span class="a-st">📸 深海蓝光逆光剪影相机</span><span class="a-ss">支持自由输入构图</span></div>' +
          '<div class="a-pf"><div style="font-size:10px;color:#7dd3fc;letter-spacing:1px;margin-bottom:3px;">ABYSS MIDNIGHT FILM · 35MM</div><div style="font-size:12.4px;font-weight:700;color:#fff;margin-bottom:3px;" id="a-cps">构图：鲸鲨游过头顶的蓝光隧道剪影</div><div style="font-size:10.3px;color:#bae6fd;opacity:.88;" id="a-cfs">滤镜：🌌 幽蓝深海逆光</div></div>' +
          '<div class="a-row" id="a-cfil" style="margin-bottom:7px;"><button class="a-pill on" data-cf="幽蓝深海逆光">🌌 幽蓝逆光</button><button class="a-pill" data-cf="极光水母柔焦">🪼 水母柔焦</button><button class="a-pill" data-cf="月夜海豚银光">🌙 月夜银光</button><button class="a-pill" data-cf="深海胶片颗粒">🎞️ 黑白颗粒</button></div>' +
          '<div class="a-row" id="a-cpos" style="margin-bottom:7px;"></div>' +
          '<div class="a-irow" style="margin-top:0;margin-bottom:8px;"><input class="a-inp" id="a-ccinp" placeholder="✍️ 自由输入任意双人剪影姿势..." /><button class="a-btn" id="a-ccset" style="flex:0 0 74px;">设定姿势</button></div>' +
          '<button class="a-btn pri" id="a-snap" style="width:100%;">📸 咔嚓！定格深海剪影</button></div>' +
        '<div class="a-card"><div class="a-hd"><span class="a-st">⛺ 包场海底隧道夜宿 & 🍾 漂流瓶</span><span class="a-ss">打烊后的秘密基地</span></div>' +
          '<span class="a-lbl" style="margin-top:0;">① 挑今晚把透明星空帐篷搭在哪里：</span>' +
          '<div class="a-row" id="a-trow" style="margin-bottom:7px;"><button class="a-pill" data-tn="鲸鲨与魔鬼鱼头顶游过的海底隧道">🐋 鲸鲨隧道正下方</button><button class="a-pill" data-tn="整面荧光水母微光镜墙旁">🪼 水母荧光墙旁</button><button class="a-pill" data-tn="白鲸会贴玻璃偷看人的极地窗前">🦭 白鲸观察窗前</button><button class="a-pill" data-tn="露天月夜海豚湾岸边躺椅">🐬 月夜海豚湾边</button></div>' +
          '<span class="a-lbl">② 添点夜宿氛围配置：</span>' +
          '<div class="a-row" id="a-cex" style="margin-bottom:8px;"><button class="a-pill" data-ce="铺成双人拼合大睡袋">🛏️ 拼双人睡袋</button><button class="a-pill" data-ce="带两杯热可可窝着看鱼">☕ 捧热可可看鱼</button><button class="a-pill" data-ce="放52赫兹鲸鸣白噪音">🎶 听深海鲸鸣</button><button class="a-pill" data-ce="全馆熄灯只留生物微光">🖤 全馆熄灯独处</button></div>' +
          '<div class="a-irow" style="margin-top:0;"><input class="a-inp" id="a-binp" placeholder="🍾 写句秘密塞进漂流瓶沉海，或暗光贴耳悄悄话..." /><button class="a-btn vio" id="a-bbtn" style="flex:0 0 80px;">封瓶/低语</button></div></div>' +
      '</div>' +

      '<div class="a-mask" id="a-mask"><div class="a-tkt"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px dashed rgba(56,189,248,0.32);padding-bottom:8px;"><b style="font-size:13px;color:#bae6fd;">🌊 ABYSS 午夜海洋王国小票</b><span style="font-size:10px;color:var(--mu);">干净短小 · 反应随人设</span></div><pre class="a-tpre" id="a-tpre"></pre><div class="a-row"><button class="a-tcls" id="a-tcls">继续逛馆</button><button class="a-tcopy" id="a-tcopy">📋 复制发给' + esc(charName) + '</button></div></div></div>' +
    '</div>';

  function $(id){ return document.getElementById(id); }
  function toast(m){ var e=$("a-toast"); e.textContent=m; e.classList.add("show"); clearTimeout(e._t); e._t=setTimeout(function(){ e.classList.remove("show"); },2100); }

  var ZONES=[
    {id:"ocean",name:"🐋 深海大洋",tip:"☝️ 鲸鲨、魔鬼鱼、锤头鲨、海龟与霓虹鱼群同缸巡游！戳玻璃逗它们"},
    {id:"dolphin",name:"🐬 月夜海豚湾",tip:"🌙 戳水面或按声呐！成对海豚会跃出月光海面溅起星光水花！"},
    {id:"polar",name:"🦭 极地冰雪",tip:"🫧 戳玻璃逗白鲸吐泡泡圈，水面浮冰上还有手牵手漂着的海獭和企鹅！"},
    {id:"coral",name:"🪸 珊瑚秘境",tip:"🐠 摇曳发光海葵间藏着害羞小丑鱼、迷你海马和热带蝶鱼！"},
    {id:"jelly",name:"🪼 水母镜宫",tip:"✨ 11只多色荧光水母漂浮，轻触玻璃吸引水母群贴近"},
    {id:"abyss",name:"🔦 深渊夜潜",tip:"🔦 全缸全黑！手指当手电筒照亮深海，找喷墨章鱼、灯笼鱼与幽灵大王乌贼！"}
  ];
  var DEX=[
    {id:"whaleshark",ico:"🐋",name:"星斑鲸鲨",zone:"ocean",unlocked:true,fact:"背上缀满银河星斑的温柔巨兽，游过头顶时整条隧道都被暗蓝影子笼罩。"},
    {id:"manta",ico:"🛸",name:"魔鬼鱼(蝠鲼)",zone:"ocean",unlocked:true,fact:"贴玻璃滑翔时腹面像一张圆圆笑脸，最爱追着游客的指尖和光斑打转。"},
    {id:"shark",ico:"🦈",name:"巡游锤头鲨",zone:"ocean",unlocked:true,fact:"必须不停游动才能呼吸的冷酷霸主——像极了某些死活不肯低头的嘴硬鬼。"},
    {id:"turtle",ico:"🐢",name:"百年绿海龟",zone:"ocean",unlocked:false,fact:"平时佛系慢悠悠，但只要撒下鲜虾饵料，抢食速度比谁都快。"},
    {id:"dolphin",ico:"🐬",name:"月夜瓶鼻海豚",zone:"dolphin",unlocked:false,fact:"冷知识：海豚会给最亲密的伙伴起一个独一无二的“专属哨音名字”。"},
    {id:"beluga",ico:"🦭",name:"微笑白鲸",zone:"polar",unlocked:false,fact:"海洋馆最爱凑热闹的显眼包，心情好时会隔玻璃吐出一连串发光泡泡圈！"},
    {id:"otter",ico:"🦦",name:"牵手海獭",zone:"polar",unlocked:false,fact:"海獭睡觉怕被海浪冲散，会死死牵着伴侣的小手仰面漂在水面上。"},
    {id:"penguin",ico:"🐧",name:"极地帝企鹅",zone:"polar",unlocked:false,fact:"企鹅求婚时会翻遍海滩，挑出最圆最光滑的一颗鹅卵石送给心上人。"},
    {id:"clownfish",ico:"🐠",name:"海葵小丑鱼",zone:"coral",unlocked:false,fact:"胆小又护家，一受惊就立刻钻回会发光的海葵触手丛里只露半张脸。"},
    {id:"seahorse",ico:"🐴",name:"珊瑚迷你海马",zone:"coral",unlocked:false,fact:"冷知识：海马不仅奉行一夫一妻，每天清晨还会用尾巴勾住伴侣跳晨舞。"},
    {id:"jelly",ico:"🪼",name:"荧光海月水母",zone:"jelly",unlocked:false,fact:"95%都是水，没有心脏也没有大脑，却在全黑深海里发着最温柔的微光。"},
    {id:"octopus",ico:"🐙",name:"深海巨型章鱼",zone:"abyss",unlocked:false,fact:"拥有三颗心脏的逃脱大师，被手电筒照到受惊时会“噗”地喷出黑墨！"},
    {id:"angler",ico:"🏮",name:"深渊灯笼鱼",zone:"abyss",unlocked:false,fact:"在不见光的海底独自顶着一盏荧光小灯笼，只会被手电光在黑暗里照见。"},
    {id:"squid",ico:"🦑",name:"幽灵大王乌贼",zone:"abyss",unlocked:false,fact:"半透明泛着冰蓝霓虹的深海传说，游动时拖着长长发光触须极有压迫感。"}
  ];
  var HALL_ACTS=[
    {t:"🖐️ 掌心贴玻璃邀他重合",d:"隔着冰凉亚克力板比手掌大小",fn:"palm"},
    {t:"🦦 拿海獭牵手梗顺手牵他",d:"“怕被人群冲散，借你手牵着”"},
    {t:"🐧 假装挑鹅卵石塞他手心",d:"模仿企鹅一本正经求偶整活"},
    {t:"🐬 教他学海豚专属口哨音",d:"约定以后一吹暗号就回头"},
    {t:"🦈 模仿魔鬼鱼贴玻璃鬼脸",d:"回头挑衅看他绷不绷得住笑"},
    {t:"🎧 分一只耳机听52Hz鲸鸣",d:"在寂静包场馆里共享深海频率"},
    {t:"🔦 关灯拿手电光晃他侧脸",d:"在全黑深渊馆里突然照向他",fn:"dark"},
    {t:"🧥 喊冷钻进他大衣挡空调",d:"极地馆零下冷气是最好的借口"}
  ];
  var SNACKS=(Array.isArray(CFG.snacks)&&CFG.snacks.length)?CFG.snacks:[
    {t:"🍦 海盐芝士蓝冰激凌",d:"吃一口嘴角必沾一抹天空蓝，故意凑近让他看"},
    {t:"🥤 鲨鱼鳍蓝柑气泡水",d:"插着软糖鲨鱼鳍，共插两根吸管分着喝"},
    {t:"🧇 胖白鲸红豆鲷鱼烧",d:"刚出炉热乎乎，把鱼头掰下来塞进他嘴里"},
    {t:"🍿 深海星空海盐爆米花",d:"装在发光鲸鱼桶里，边走边顺手投喂他"}
  ];
  var SHOP_ITEMS=(Array.isArray(CFG.shopItems)&&CFG.shopItems.length)?CFG.shopItems:[
    {t:"🦈 巨型张嘴鲨鱼毛绒头套",d:"强行往他头上扣并拍罪证"},
    {t:"🦦 磁吸牵手海獭一对玩偶",d:"两只靠近就会啪嗒吸住牵手"},
    {t:"🦭 软乎乎大白鲸长条抱枕",d:"摸起来手感像糯米糍"},
    {t:"🪼 悬浮变色水母小夜灯",d:"把深海微光带回卧室床头"},
    {t:"🐧 发光企鹅呆毛发箍一对",d:"强迫高冷的人一起戴着逛"},
    {t:"🐬 蔚蓝玻璃海豚挂坠",d:"透光时会折射出细碎海浪纹"},
    {t:"🐙 双面翻脸心情章鱼玩偶",d:"一面笑脸一面生气，替自己说话"},
    {t:"🐚 刻字贝壳海浪手链",d:"附带今夜包场纪念日期"}
  ];
  var CAM_POSES=["鲸鲨游过头顶的蓝光隧道剪影","月夜海豚跃出水面瞬间的同框抓拍","和微笑白鲸隔玻璃并肩比耶","荧光水母镜墙前掌心贴合剪影","戴着张嘴鲨鱼头套的暗光搞怪照","在珊瑚海葵蓝光下凑近侧脸剪影","手举海盐蓝冰激凌碰杯自拍","坐在海底隧道地板仰头看鱼群"];

  var S={count:0,zone:"ocean",tool:"tease",diverMsg:"",fedCnt:0,bubbleCnt:0,sonarCnt:0,dolphinJumps:0,torchFound:[],hallActs:[],dexCues:[],pearlGot:"",pearlMount:"",snacks:[],shopItems:[],camPose:CAM_POSES[0],camFilter:"幽蓝深海逆光",photoSnapped:false,tentSpot:"",campExtras:[],bottleNote:""};
  function mark(){ S.count++; var b=$("a-rbg"); b.textContent=S.count; b.classList.add("show"); }
  function unlockDex(id){ var d=DEX.filter(function(x){return x.id===id;})[0]; if(d&&!d.unlocked){ d.unlocked=true; var c=DEX.filter(function(x){return x.unlocked;}).length; $("a-dtag").textContent="📖 图鉴 "+c+"/14"; $("a-dprog").textContent="已集齐 "+c+"/14"; toast("✨ 图鉴解锁：【"+d.ico+" "+d.name+"】"); renderDex(); } }

  $("a-nav").querySelectorAll(".a-nb").forEach(function(b){ b.onclick=function(){ $("a-nav").querySelectorAll(".a-nb").forEach(function(x){x.classList.remove("on");}); b.classList.add("on"); var p=b.getAttribute("data-p"); ["hall","dex","shop","night"].forEach(function(k){$("ap-"+k).style.display=(k===p)?"block":"none";}); }; });
  function setTool(tl){ S.tool=tl; $("a-tstr").querySelectorAll(".a-tt").forEach(function(x){x.classList.toggle("on",x.getAttribute("data-tl")===tl);}); $("a-tbg2").textContent={tease:"☝️ 逗生物",feed:"🍤 撒饵",bubble:"🫧 泡泡",sonar:"🎶 声呐",torch:"🔦 手电"}[tl]; }
  $("a-tstr").querySelectorAll(".a-tt").forEach(function(b){ b.onclick=function(){ setTool(b.getAttribute("data-tl")); }; });

  function switchZone(zid){
    S.zone=zid; var z=ZONES.filter(function(x){return x.id===zid;})[0]; $("a-zbg").textContent=z.name; $("a-ttip").textContent=z.tip;
    if(zid==="abyss") setTool("torch"); else if(S.tool==="torch") setTool("tease");
    if(zid==="ocean") unlockDex("turtle");
    if(zid==="dolphin"){ unlockDex("dolphin"); spawnDolphin(W*0.35); }
    if(zid==="polar"){ unlockDex("beluga"); unlockDex("penguin"); unlockDex("otter"); }
    if(zid==="coral"){ unlockDex("clownfish"); unlockDex("seahorse"); }
    if(zid==="jelly") unlockDex("jelly");
    renderZones(); mark(); toast("已步入："+z.name);
  }
  function renderZones(){ $("a-zrow").innerHTML=ZONES.map(function(z){return '<button class="a-pill '+(S.zone===z.id?"on":"")+'" data-z="'+z.id+'">'+z.name+'</button>';}).join(""); $("a-zrow").querySelectorAll("[data-z]").forEach(function(b){b.onclick=function(){switchZone(b.getAttribute("data-z"));};}); }
  renderZones();

  $("a-dpre").querySelectorAll("[data-dp]").forEach(function(b){ b.onclick=function(){ $("a-dinp").value=b.getAttribute("data-dp"); $("a-dbtn").click(); }; });
  $("a-dbtn").onclick=function(){ var v=$("a-dinp").value.trim(); if(!v)return; S.diverMsg=v; $("a-dinp").value=""; diver={x:W*0.5,y:-55,ty:H*0.46,msg:v,life:460,ph:0}; mark(); toast("🤿 潜水员正举着「"+v+"」游向玻璃后！"); };

  $("a-hacts").innerHTML=HALL_ACTS.map(function(a,i){return '<button class="a-ab" data-ha="'+i+'"><b style="font-size:11.1px;display:block;">'+a.t+'</b><span style="font-size:9.6px;color:var(--mu);">'+a.d+'</span></button>';}).join("");
  $("a-hacts").querySelectorAll("[data-ha]").forEach(function(b){ b.onclick=function(){ var a=HALL_ACTS[parseInt(b.getAttribute("data-ha"),10)]; if(a.fn==="palm"){palmGlow={x:W*0.5,y:H*0.54,a:1};ripples.push({x:W*0.5,y:H*0.54,r:10,a:0.95});} if(a.fn==="dark") switchZone("abyss"); if(a.t.indexOf("海獭")!==-1) unlockDex("otter"); if(S.hallActs.indexOf(a.t)===-1){S.hallActs.push(a.t);mark();} toast("🌊 已记入："+a.t.slice(2)); }; });

  function renderDex(){
    $("a-dgrid").innerHTML=DEX.map(function(d){return '<div class="a-dc '+(d.unlocked?"got":"")+'" data-did="'+d.id+'"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;"><b style="font-size:11.8px;">'+d.ico+' '+d.name+'</b><span style="font-size:9.5px;color:'+(d.unlocked?"#7dd3fc":"#64748b")+';">'+(d.unlocked?"已遇见":"点此召唤")+'</span></div><div style="font-size:10.1px;color:#bae6fd;line-height:1.45;">'+d.fact+'</div></div>';}).join("");
    $("a-dgrid").querySelectorAll("[data-did]").forEach(function(c){ c.onclick=function(){ var d=DEX.filter(function(x){return x.id===c.getAttribute("data-did");})[0]; if(S.zone!==d.zone) switchZone(d.zone); unlockDex(d.id); var cue="拿"+d.name+"的冷知识cue"+charName; if(S.dexCues.indexOf(cue)===-1){S.dexCues.push(cue);mark();} toast("📖 已传送至"+d.name+"展区"); }; });
  }
  renderDex();

  var PEARLS=[
    {ico:"🌌",name:"SSR · 极光幻彩紫珍珠",desc:"表面流转着蓝紫虹彩的罕见大珠，暗光下美得移不开眼！"},
    {ico:"👑",name:"UR · 南洋鎏金大珠王",desc:"万里挑一的浓金色正圆大珍珠，欧皇附体！"},
    {ico:"🌹",name:"SR · 樱花玫瑰粉珍珠",desc:"圆润通透的温柔粉光泽，细腻得像晚霞落进贝壳。"},
    {ico:"🖤",name:"SSR · 大溪地孔雀黑珍珠",desc:"冷冽泛着孔雀绿晕彩的深海黑珠，气场极绝。"},
    {ico:"🌊",name:"SR · 冰川月光蓝珍珠",desc:"泛着淡淡冷蓝晕彩的珍珠，像把今夜海光封在里面。"},
    {ico:"🤣",name:"彩蛋 · 歪瓜裂枣双黄珠",desc:"撬出两颗紧紧粘在一起的奇形怪状双胞胎小珠，丑萌又好笑！"}
  ];
  var shDone=false;
  $("a-shg").querySelectorAll("[data-sh]").forEach(function(sh){ sh.onclick=function(){ if(shDone){toast("已撬开啦！选下面定制款式吧");return;} shDone=true; sh.classList.add("op"); var p=PEARLS[Math.floor(Math.random()*PEARLS.length)]; S.pearlGot=p.name; mark(); sh.innerHTML='<div style="font-size:26px;">'+p.ico+'</div><div style="font-size:10px;font-weight:700;color:#fef08a;margin-top:3px;">已撬开！</div>'; $("a-pres").innerHTML='<b>🎉 撬蚌得珠：【'+p.name+'】</b><br>'+p.desc; $("a-pres").classList.add("show"); $("a-mrow").style.display="flex"; toast("🦪 开出了 "+p.name); }; });
  $("a-mrow").querySelectorAll("[data-mt]").forEach(function(b){ b.onclick=function(){ S.pearlMount=b.getAttribute("data-mt"); mark(); toast("✨ 定制款式："+S.pearlMount); }; });

  $("a-sng").innerHTML=SNACKS.map(function(s,i){return '<button class="a-ab" data-sn="'+i+'"><b style="font-size:11.1px;display:block;">'+esc(s.t)+'</b><span style="font-size:9.6px;color:var(--mu);">'+esc(s.d)+'</span></button>';}).join("");
  $("a-sng").querySelectorAll("[data-sn]").forEach(function(b){ b.onclick=function(){ var s=SNACKS[parseInt(b.getAttribute("data-sn"),10)]; if(S.snacks.indexOf(s.t)===-1){S.snacks.push(s.t);mark();} toast("🍧 已买好："+s.t.slice(2)); }; });
  $("a-shpg").innerHTML=SHOP_ITEMS.map(function(it,i){return '<button class="a-ab" data-si="'+i+'"><b style="font-size:11.1px;display:block;">'+esc(it.t)+'</b><span style="font-size:9.6px;color:var(--mu);">'+esc(it.d)+'</span></button>';}).join("");
  $("a-shpg").querySelectorAll("[data-si]").forEach(function(b){ b.onclick=function(){ var it=SHOP_ITEMS[parseInt(b.getAttribute("data-si"),10)]; if(S.shopItems.indexOf(it.t)===-1){S.shopItems.push(it.t);mark();} toast("🛍️ 装进周边袋："+it.t.slice(2)); }; });

  $("a-cpos").innerHTML=CAM_POSES.map(function(p,i){return '<button class="a-pill '+(i===0?"on":"")+'" data-cp="'+i+'">'+p+'</button>';}).join("");
  $("a-cpos").querySelectorAll("[data-cp]").forEach(function(b){ b.onclick=function(){ $("a-cpos").querySelectorAll("[data-cp]").forEach(function(x){x.classList.remove("on");}); b.classList.add("on"); S.camPose=CAM_POSES[parseInt(b.getAttribute("data-cp"),10)]; $("a-cps").textContent="构图："+S.camPose; }; });
  $("a-cfil").querySelectorAll("[data-cf]").forEach(function(b){ b.onclick=function(){ $("a-cfil").querySelectorAll("[data-cf]").forEach(function(x){x.classList.remove("on");}); b.classList.add("on"); S.camFilter=b.getAttribute("data-cf"); $("a-cfs").textContent="滤镜："+S.camFilter; }; });
  $("a-ccset").onclick=function(){ var v=$("a-ccinp").value.trim(); if(!v)return; S.camPose=v; $("a-cps").textContent="自定义构图："+v; $("a-ccinp").value=""; toast("📸 姿势已设定"); };
  $("a-snap").onclick=function(){ var fl=$("a-fl"); fl.classList.remove("pop"); void fl.offsetWidth; fl.classList.add("pop"); S.photoSnapped=true; mark(); toast("📸 咔嚓！深海剪影已定格"); };
  $("a-trow").querySelectorAll("[data-tn]").forEach(function(b){ b.onclick=function(){ $("a-trow").querySelectorAll("[data-tn]").forEach(function(x){x.classList.remove("on");}); b.classList.add("on"); S.tentSpot=b.getAttribute("data-tn"); mark(); toast("⛺ 帐篷已搭好"); }; });
  $("a-cex").querySelectorAll("[data-ce]").forEach(function(b){ b.onclick=function(){ var v=b.getAttribute("data-ce"),idx=S.campExtras.indexOf(v); if(idx===-1){S.campExtras.push(v);b.classList.add("on");mark();}else{S.campExtras.splice(idx,1);b.classList.remove("on");} }; });
  $("a-bbtn").onclick=function(){ var v=$("a-binp").value.trim(); if(!v)return; S.bottleNote=v; $("a-binp").value=""; mark(); toast("🍾 秘密已封进深海！"); };

  /* Canvas 6大生态渲染 */
  var box=$("a-tbox"), cv=$("a-cv"), ctx=cv.getContext("2d"), W=390, H=352, dpr=Math.min(window.devicePixelRatio||1,2);
  function resizeS(){ W=box.clientWidth||390; H=box.clientHeight||352; cv.width=W*dpr; cv.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
  resizeS(); setTimeout(resizeS,130);

  var whaleShark={x:-130,y:86,vx:0.65}, mantas=[{x:80,y:135,vx:0.95,vy:0.12,ph:0,sz:1},{x:270,y:215,vx:-0.85,vy:-0.1,ph:2.5,sz:0.8}], sharks=[{x:220,y:76,vx:-1.15,ph:0},{x:50,y:248,vx:1.05,ph:3.1}], turtle={x:160,y:190,vx:0.45,vy:0.08};
  var fishes=[]; for(var f=0;f<36;f++) fishes.push({x:Math.random()*W,y:42+Math.random()*(H-85),vx:(Math.random()<0.5?1:-1)*(0.8+Math.random()),vy:(Math.random()-0.5)*0.35,sz:2.4+Math.random()*2.1,c:["#38bdf8","#fde047","#fb7185","#34d399","#f97316"][f%5]});
  var beluga={x:190,y:185,vx:0.55,vy:0.1}, penguins=[]; for(var p=0;p<6;p++) penguins.push({x:Math.random()*W,y:95+Math.random()*190,vx:(p%2?1:-1)*(1.6+Math.random()),vy:(Math.random()-0.5)*0.55,ph:Math.random()*6});
  var clowns=[{x:95,y:245,vx:0.7,ph:0},{x:220,y:230,vx:-0.65,ph:2},{x:310,y:252,vx:-0.8,ph:4}], seahorses=[{x:75,y:150,ph:0},{x:190,y:135,ph:2.1},{x:315,y:165,ph:4.2}];
  var jellies=[]; for(var j=0;j<11;j++) jellies.push({x:28+Math.random()*(W-56),y:36+Math.random()*(H-76),vx:(Math.random()-0.5)*0.35,vy:-0.18-Math.random()*0.18,r:13+Math.random()*13,ph:Math.random()*6.28,c:["#38bdf8","#e879f9","#f472b6","#22d3ee","#a78bfa"][j%5]});
  var dolphins=[], splashes=[], stars=[]; for(var st=0;st<45;st++) stars.push({x:Math.random(),y:Math.random()*0.44,r:0.6+Math.random()*1.4,ph:Math.random()*6.28});
  var octopus={x:260,y:225,vx:-0.38,vy:0.15,ink:0}, angler={x:110,y:150,vx:0.42,vy:0.1}, squid={x:195,y:95,vx:0.5,vy:0.14};
  var inks=[], diver=null, bubbles=[], rings=[], sonars=[], ripples=[], foods=[], pointer={x:190,y:175,active:false,life:0}, palmGlow=null, t=0;
  for(var bu=0;bu<22;bu++) bubbles.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*2.3,vy:0.35+Math.random()*0.55});

  function spawnDolphin(sx){ var d=sx<W*0.5?1:-1; sx=Math.max(35,Math.min(W-35,sx)); dolphins.push({x:sx,y:H*0.56,vx:d*(2.4+Math.random()*0.9),vy:-5.4-Math.random()*1.2}); S.dolphinJumps++; if(S.dolphinJumps===1) mark(); for(var s=0;s<14;s++) splashes.push({x:sx,y:H*0.55,vx:(Math.random()-0.5)*3.4,vy:-1.5-Math.random()*2.8,a:1,r:1.5+Math.random()*2}); }
  function onTouch(px,py,dn){
    pointer.x=px; pointer.y=py; pointer.life=140; if(dn) ripples.push({x:px,y:py,r:6,a:0.95});
    if(S.zone==="dolphin"&&dn&&S.tool!=="torch"){ spawnDolphin(px); if(S.tool==="sonar") setTimeout(function(){spawnDolphin(W-px);},220); }
    if(S.tool==="feed"&&dn){ S.fedCnt++; if(S.fedCnt===1) mark(); for(var k=0;k<8;k++) foods.push({x:px+(Math.random()-0.5)*28,y:py+(Math.random()-0.5)*14,vy:0.42+Math.random()*0.35,a:1}); toast("🍤 撒下饵料！"); }
    else if(S.tool==="bubble"&&dn){ S.bubbleCnt++; if(S.bubbleCnt===1) mark(); rings.push({x:px,y:py,r:8,vy:-0.75,a:1}); if(S.zone==="polar"){rings.push({x:beluga.x+(beluga.vx>=0?36:-36),y:beluga.y-4,r:11,vy:-0.9,a:1});toast("🫧 微笑白鲸对着你吐了泡泡圈！");} }
    else if(S.tool==="sonar"&&dn){ S.sonarCnt++; if(S.sonarCnt===1) mark(); sonars.push({x:px,y:py,r:10,a:1}); if(S.zone==="dolphin"){spawnDolphin(W*0.25);setTimeout(function(){spawnDolphin(W*0.72);},240);} else if(S.zone==="polar") rings.push({x:beluga.x,y:beluga.y-8,r:15,vy:-0.8,a:1,heart:true}); toast("🎶 声呐共鸣！"); }
    else if(S.tool==="torch"&&S.zone==="abyss"){
      if(Math.hypot(px-octopus.x,py-octopus.y)<62){ unlockDex("octopus"); if(S.torchFound.indexOf("大章鱼")===-1){S.torchFound.push("大章鱼");mark();} if(octopus.ink<=0){octopus.ink=90;for(var ik=0;ik<12;ik++) inks.push({x:octopus.x,y:octopus.y,vx:(Math.random()-0.5)*2,vy:(Math.random()-0.5)*2,r:14+Math.random()*16,a:0.85});toast("🐙 大章鱼受惊喷墨溜了！");} }
      if(Math.hypot(px-angler.x,py-angler.y)<62){ unlockDex("angler"); if(S.torchFound.indexOf("灯笼鱼")===-1){S.torchFound.push("灯笼鱼");mark();} }
      if(Math.hypot(px-squid.x,py-squid.y)<62){ unlockDex("squid"); if(S.torchFound.indexOf("幽灵大王乌贼")===-1){S.torchFound.push("幽灵大王乌贼");mark();} toast("🦑 照见幽灵大王乌贼！"); }
    }
  }
  cv.addEventListener("pointerdown",function(e){ pointer.active=true; var r=cv.getBoundingClientRect(); onTouch(e.clientX-r.left,e.clientY-r.top,true); });
  cv.addEventListener("pointermove",function(e){ if(!pointer.active)return; e.preventDefault(); var r=cv.getBoundingClientRect(); onTouch(e.clientX-r.left,e.clientY-r.top,false); });
  window.addEventListener("pointerup",function(){ pointer.active=false; });

  function drawManta(m){ var d=m.vx>=0?1:-1,fl=Math.sin(t*3.2+m.ph)*9; ctx.save(); ctx.translate(m.x,m.y); ctx.scale(d*m.sz,m.sz); ctx.fillStyle="rgba(56,189,248,0.34)"; ctx.strokeStyle="rgba(186,230,253,0.75)"; ctx.lineWidth=1.3; ctx.beginPath(); ctx.moveTo(28,0); ctx.quadraticCurveTo(6,-24+fl,-16,-26+fl*1.2); ctx.quadraticCurveTo(-8,-6,-18,0); ctx.quadraticCurveTo(-8,6,-16,26-fl*1.2); ctx.quadraticCurveTo(6,24-fl,28,0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-18,0); ctx.quadraticCurveTo(-36,Math.sin(t*4+m.ph)*5,-52,0); ctx.stroke(); ctx.restore(); }
  function drawShark(s){ var d=s.vx>=0?1:-1,w=Math.sin(t*5+s.ph)*5; ctx.save(); ctx.translate(s.x,s.y); ctx.scale(d,1); ctx.fillStyle="rgba(148,163,184,0.42)"; ctx.strokeStyle="rgba(226,232,240,0.65)"; ctx.lineWidth=1.1; ctx.beginPath(); ctx.moveTo(32,0); ctx.quadraticCurveTo(10,-11,-18,-3); ctx.lineTo(-34,-13+w); ctx.lineTo(-27,0); ctx.lineTo(-33,11+w); ctx.lineTo(-18,4); ctx.quadraticCurveTo(8,10,32,0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(4,-8); ctx.lineTo(-4,-20); ctx.lineTo(-10,-6); ctx.closePath(); ctx.fill(); ctx.restore(); }
  function drawWS(ws){ ctx.save(); ctx.translate(ws.x,ws.y+Math.sin(t*1.4)*5); ctx.fillStyle="rgba(30,64,175,0.42)"; ctx.strokeStyle="rgba(125,211,252,0.55)"; ctx.lineWidth=1.3; ctx.beginPath(); ctx.moveTo(78,2); ctx.quadraticCurveTo(36,-28,-34,-10); ctx.lineTo(-76,-24+Math.sin(t*2.4)*7); ctx.lineTo(-64,0); ctx.lineTo(-74,20+Math.sin(t*2.4)*7); ctx.lineTo(-30,12); ctx.quadraticCurveTo(36,26,78,2); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle="rgba(224,242,254,0.75)"; for(var i=0;i<14;i++){ctx.beginPath();ctx.arc(-22+(i%7)*12,-10+Math.floor(i/7)*10,1.5,0,6.28);ctx.fill();} ctx.restore(); }
  function drawTr(tr){ var d=tr.vx>=0?1:-1,fl=Math.sin(t*3)*6; ctx.save(); ctx.translate(tr.x,tr.y); ctx.scale(d,1); ctx.fillStyle="rgba(16,185,129,0.65)"; ctx.beginPath(); ctx.ellipse(4,-12+fl*0.5,5,11,-0.5,0,6.28); ctx.fill(); ctx.beginPath(); ctx.ellipse(4,12-fl*0.5,5,11,0.5,0,6.28); ctx.fill(); ctx.beginPath(); ctx.ellipse(19,0,6,4.5,0,0,6.28); ctx.fill(); ctx.fillStyle="rgba(5,150,105,0.82)"; ctx.strokeStyle="#a7f3d0"; ctx.lineWidth=1.2; ctx.beginPath(); ctx.ellipse(0,0,15,11,0,0,6.28); ctx.fill(); ctx.stroke(); ctx.restore(); }
  function drawBel(b){ var d=b.vx>=0?1:-1; ctx.save(); ctx.translate(b.x,b.y+Math.sin(t*2.2)*4); ctx.scale(d,1); var g=ctx.createRadialGradient(8,-4,4,0,0,56); g.addColorStop(0,"rgba(255,255,255,0.95)"); g.addColorStop(0.7,"rgba(224,242,254,0.82)"); g.addColorStop(1,"rgba(186,230,253,0.45)"); ctx.fillStyle=g; ctx.beginPath(); ctx.moveTo(42,4); ctx.quadraticCurveTo(44,-18,18,-22); ctx.quadraticCurveTo(-18,-24,-44,-4); ctx.lineTo(-60,-16+Math.sin(t*4)*6); ctx.lineTo(-52,2); ctx.lineTo(-58,18+Math.sin(t*4)*6); ctx.lineTo(-40,8); ctx.quadraticCurveTo(0,20,42,4); ctx.closePath(); ctx.fill(); ctx.fillStyle="#0f172a"; ctx.beginPath(); ctx.arc(26,-3,2.2,0,6.28); ctx.fill(); ctx.strokeStyle="#334155"; ctx.lineWidth=1.3; ctx.beginPath(); ctx.arc(34,4,6,0.2,1.3); ctx.stroke(); ctx.restore(); }
  function drawPg(pg){ var d=pg.vx>=0?1:-1; ctx.save(); ctx.translate(pg.x,pg.y); ctx.rotate(Math.atan2(pg.vy,pg.vx)); if(d<0) ctx.scale(1,-1); ctx.fillStyle="#0f172a"; ctx.beginPath(); ctx.ellipse(0,0,14,7,0,0,6.28); ctx.fill(); ctx.fillStyle="#f8fafc"; ctx.beginPath(); ctx.ellipse(1,2.5,10,4,0,0,6.28); ctx.fill(); ctx.fillStyle="#f59e0b"; ctx.beginPath(); ctx.moveTo(13,0); ctx.lineTo(19,1.5); ctx.lineTo(13,3); ctx.closePath(); ctx.fill(); ctx.restore(); }
  function drawOtter(cx,cy){ ctx.save(); ctx.translate(cx,cy+Math.sin(t*2)*3); [-16,16].forEach(function(ox){ ctx.fillStyle="#92400e"; ctx.beginPath(); ctx.ellipse(ox,0,12,8,0,0,6.28); ctx.fill(); ctx.fillStyle="#d97706"; ctx.beginPath(); ctx.arc(ox+(ox<0?-9:9),-4,6.5,0,6.28); ctx.fill(); ctx.fillStyle="#0f172a"; ctx.beginPath(); ctx.arc(ox+(ox<0?-10:10),-5,1.3,0,6.28); ctx.fill(); }); ctx.strokeStyle="#fde68a"; ctx.lineWidth=2.4; ctx.beginPath(); ctx.moveTo(-6,0); ctx.lineTo(6,0); ctx.stroke(); ctx.fillStyle="#fb7185"; ctx.font="11px sans-serif"; ctx.textAlign="center"; ctx.fillText("♡",0,-10); ctx.restore(); }
  function drawClown(c){ var d=c.vx>=0?1:-1; ctx.save(); ctx.translate(c.x,c.y+Math.sin(t*3+c.ph)*4); ctx.scale(d,1); ctx.fillStyle="#f97316"; ctx.beginPath(); ctx.ellipse(0,0,12,7,0,0,6.28); ctx.fill(); ctx.beginPath(); ctx.moveTo(-10,0); ctx.lineTo(-17,-6); ctx.lineTo(-17,6); ctx.closePath(); ctx.fill(); ctx.fillStyle="#fff"; ctx.fillRect(-3,-6.5,3.5,13); ctx.fillRect(4,-5.5,2.5,11); ctx.fillStyle="#0f172a"; ctx.beginPath(); ctx.arc(7,-1.5,1.4,0,6.28); ctx.fill(); ctx.restore(); }
  function drawSH(sh){ ctx.save(); ctx.translate(sh.x,sh.y+Math.sin(t*2.4+sh.ph)*7); ctx.strokeStyle="#fde047"; ctx.lineWidth=4.2; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(4,-14); ctx.quadraticCurveTo(10,-6,4,4); ctx.quadraticCurveTo(-4,14,4,18); ctx.arc(2,18,4,0,Math.PI*1.3); ctx.stroke(); ctx.fillStyle="#fbbf24"; ctx.beginPath(); ctx.arc(2,-16,5.5,0,6.28); ctx.fill(); ctx.fillRect(6,-17,6,2.5); ctx.restore(); }
  function drawJel(j){ var p=Math.sin(t*2.4+j.ph),rx=j.r*(1+p*0.1),ry=j.r*0.72*(1-p*0.08),g=ctx.createRadialGradient(j.x,j.y,2,j.x,j.y,rx*2.2); g.addColorStop(0,j.c+"66"); g.addColorStop(1,"rgba(0,0,0,0)"); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(j.x,j.y,rx*2.2,0,6.28); ctx.fill(); ctx.strokeStyle=j.c+"aa"; ctx.lineWidth=1.2; for(var k=-2;k<=2;k++){ ctx.beginPath(); var sx=j.x+k*rx*0.32,sy=j.y+ry*0.2; ctx.moveTo(sx,sy); for(var seg=1;seg<=5;seg++) ctx.lineTo(sx+Math.sin(t*3+j.ph+seg*0.7+k)*(3+seg*1.3),sy+seg*j.r*0.36); ctx.stroke(); } ctx.fillStyle=j.c+"88"; ctx.strokeStyle="#ffffffaa"; ctx.lineWidth=1.1; ctx.beginPath(); ctx.arc(j.x,j.y,rx,Math.PI,0,false); ctx.quadraticCurveTo(j.x+rx*0.5,j.y+ry*0.4,j.x,j.y+ry*0.24); ctx.quadraticCurveTo(j.x-rx*0.5,j.y+ry*0.4,j.x-rx,j.y); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  function drawOct(o){ ctx.save(); ctx.translate(o.x,o.y); ctx.strokeStyle="#fb7185"; ctx.lineWidth=3.2; ctx.lineCap="round"; for(var i=-3;i<=3;i++){ ctx.beginPath(); ctx.moveTo(i*4,8); ctx.quadraticCurveTo(i*10+Math.sin(t*3+i)*8,22,i*13+Math.cos(t*3+i)*10,36); ctx.stroke(); } ctx.fillStyle="#e11d48"; ctx.beginPath(); ctx.ellipse(0,-4,17,20,0,0,6.28); ctx.fill(); ctx.fillStyle="#fef08a"; ctx.beginPath(); ctx.arc(-6,0,3,0,6.28); ctx.arc(6,0,3,0,6.28); ctx.fill(); ctx.restore(); }
  function drawAng(a){ var d=a.vx>=0?1:-1; ctx.save(); ctx.translate(a.x,a.y); ctx.scale(d,1); ctx.strokeStyle="#94a3b8"; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(6,-12); ctx.quadraticCurveTo(22,-26,28,-10); ctx.stroke(); var lg=ctx.createRadialGradient(28,-10,2,28,-10,24); lg.addColorStop(0,"#fef08a"); lg.addColorStop(0.4,"rgba(56,189,248,0.55)"); lg.addColorStop(1,"rgba(0,0,0,0)"); ctx.fillStyle=lg; ctx.beginPath(); ctx.arc(28,-10,24,0,6.28); ctx.fill(); ctx.fillStyle="#312e81"; ctx.beginPath(); ctx.ellipse(0,0,18,14,0,0,6.28); ctx.fill(); ctx.fillStyle="#38bdf8"; ctx.beginPath(); ctx.arc(8,-4,2.5,0,6.28); ctx.fill(); ctx.restore(); }
  function drawSq(sq){ var d=sq.vx>=0?1:-1; ctx.save(); ctx.translate(sq.x,sq.y); ctx.scale(d,1); var g=ctx.createRadialGradient(0,0,4,0,0,42); g.addColorStop(0,"rgba(56,189,248,0.45)"); g.addColorStop(1,"rgba(0,0,0,0)"); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(0,0,42,0,6.28); ctx.fill(); ctx.strokeStyle="rgba(165,243,252,0.85)"; ctx.lineWidth=1.8; for(var i=-2;i<=2;i++){ ctx.beginPath(); ctx.moveTo(-14,i*3); ctx.quadraticCurveTo(-30,i*6+Math.sin(t*4+i)*6,-48,i*5+Math.cos(t*4+i)*8); ctx.stroke(); } ctx.fillStyle="rgba(103,232,249,0.55)"; ctx.beginPath(); ctx.moveTo(28,0); ctx.quadraticCurveTo(10,-13,-16,-8); ctx.lineTo(-16,8); ctx.quadraticCurveTo(10,13,28,0); ctx.closePath(); ctx.fill(); ctx.fillStyle="#fef08a"; ctx.beginPath(); ctx.arc(-6,-3,2.2,0,6.28); ctx.fill(); ctx.restore(); }
  function drawDiv(d){ d.ph+=0.06; if(d.life>60) d.y+=(d.ty-d.y)*0.05; else d.y-=2.2; d.life--; var dx=d.x+Math.sin(d.ph)*8,dy=d.y+Math.cos(d.ph*1.2)*4; if(Math.random()<0.25) bubbles.push({x:dx-10,y:dy-18,r:2+Math.random()*2.5,vy:1}); ctx.save(); ctx.translate(dx,dy); ctx.fillStyle="#0f172a"; ctx.strokeStyle="#38bdf8"; ctx.lineWidth=1.4; ctx.beginPath(); ctx.arc(0,-34,9,0,6.28); ctx.fill(); ctx.stroke(); ctx.fillStyle="#38bdf8"; ctx.fillRect(-5,-37,10,5); ctx.fillStyle="#1e293b"; ctx.fillRect(-10,-24,20,26); var bw=Math.min(W-36,Math.max(150,d.msg.length*14+34)); ctx.fillStyle="rgba(255,251,235,0.96)"; ctx.strokeStyle="#fbbf24"; ctx.lineWidth=2.5; ctx.shadowColor="rgba(251,191,36,0.65)"; ctx.shadowBlur=16; ctx.fillRect(-bw/2,-10,bw,38); ctx.strokeRect(-bw/2,-10,bw,38); ctx.shadowBlur=0; ctx.fillStyle="#0f172a"; ctx.font="bold 13px sans-serif"; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.fillText(d.msg,0,9); ctx.restore(); if(d.life<=0) diver=null; }

  (function loop(){
    t+=0.025; if(pointer.life>0) pointer.life--;
    if(S.zone==="dolphin"){
      var sky=ctx.createLinearGradient(0,0,0,H*0.56); sky.addColorStop(0,"#030817"); sky.addColorStop(1,"#0c2244"); ctx.fillStyle=sky; ctx.fillRect(0,0,W,H*0.56);
      stars.forEach(function(st){ ctx.fillStyle="rgba(255,250,220,"+(0.3+0.6*(0.5+0.5*Math.sin(t*2+st.ph))).toFixed(2)+")"; ctx.beginPath(); ctx.arc(st.x*W,st.y*H,st.r,0,6.28); ctx.fill(); });
      var mx=W*0.78,my=58,mg=ctx.createRadialGradient(mx,my,4,mx,my,48); mg.addColorStop(0,"rgba(254,249,195,0.9)"); mg.addColorStop(0.4,"rgba(186,230,253,0.28)"); mg.addColorStop(1,"rgba(0,0,0,0)"); ctx.fillStyle=mg; ctx.beginPath(); ctx.arc(mx,my,48,0,6.28); ctx.fill(); ctx.fillStyle="#fef9c3"; ctx.beginPath(); ctx.arc(mx,my,16,0,6.28); ctx.fill();
      var sea=ctx.createLinearGradient(0,H*0.55,0,H); sea.addColorStop(0,"#0a2e52"); sea.addColorStop(1,"#020c1c"); ctx.fillStyle=sea; ctx.fillRect(0,H*0.55,W,H*0.45);
      ctx.fillStyle="rgba(254,249,195,0.24)"; for(var w=0;w<8;w++) ctx.fillRect(mx-28+Math.sin(t*2+w)*10,H*0.58+w*14,56-w*4,2);
      for(var di=dolphins.length-1;di>=0;di--){ var dp=dolphins[di]; dp.x+=dp.vx; dp.y+=dp.vy; dp.vy+=0.18; ctx.save(); ctx.translate(dp.x,dp.y); ctx.rotate(Math.atan2(dp.vy,dp.vx)); if(dp.vx<0) ctx.scale(1,-1); ctx.fillStyle="#7dd3fc"; ctx.strokeStyle="#e0f2fe"; ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(24,0); ctx.quadraticCurveTo(8,-11,-14,-4); ctx.lineTo(-26,-11); ctx.lineTo(-21,0); ctx.lineTo(-25,9); ctx.lineTo(-14,4); ctx.quadraticCurveTo(10,8,24,0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(2,-7); ctx.lineTo(-5,-16); ctx.lineTo(-9,-5); ctx.closePath(); ctx.fill(); ctx.restore(); if(dp.y>H*0.62&&dp.vy>0){for(var sp=0;sp<10;sp++) splashes.push({x:dp.x,y:H*0.56,vx:(Math.random()-0.5)*3,vy:-1.5-Math.random()*2.5,a:1,r:1.6+Math.random()*1.8});dolphins.splice(di,1);} }
      for(var si=splashes.length-1;si>=0;si--){ var sp=splashes[si]; sp.x+=sp.vx; sp.y+=sp.vy; sp.vy+=0.1; sp.a-=0.025; if(sp.a<=0){splashes.splice(si,1);continue;} ctx.globalAlpha=sp.a; ctx.fillStyle="#e0f2fe"; ctx.beginPath(); ctx.arc(sp.x,sp.y,sp.r,0,6.28); ctx.fill(); }
      ctx.globalAlpha=1;
    } else {
      var bg=ctx.createLinearGradient(0,0,0,H);
      if(S.zone==="polar"){bg.addColorStop(0,"#0c3b66");bg.addColorStop(0.6,"#061f3d");bg.addColorStop(1,"#031024");}
      else if(S.zone==="coral"){bg.addColorStop(0,"#063b47");bg.addColorStop(0.6,"#062436");bg.addColorStop(1,"#041021");}
      else if(S.zone==="jelly"){bg.addColorStop(0,"#1c0f3a");bg.addColorStop(0.6,"#0d0722");bg.addColorStop(1,"#04030e");}
      else if(S.zone==="abyss"){bg.addColorStop(0,"#02060f");bg.addColorStop(1,"#010308");}
      else{bg.addColorStop(0,"#062a4f");bg.addColorStop(0.6,"#031630");bg.addColorStop(1,"#020917");}
      ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);
      if(S.zone!=="abyss"){ for(var r=0;r<4;r++){ var rx=W*(0.16+r*0.23)+Math.sin(t*0.6+r)*16,rg=ctx.createLinearGradient(rx,0,rx-30,H*0.85); rg.addColorStop(0,S.zone==="jelly"?"rgba(192,132,252,0.09)":"rgba(56,189,248,0.09)"); rg.addColorStop(1,"rgba(0,0,0,0)"); ctx.fillStyle=rg; ctx.beginPath(); ctx.moveTo(rx-18,0); ctx.lineTo(rx+26,0); ctx.lineTo(rx+60,H*0.85); ctx.lineTo(rx-50,H*0.85); ctx.closePath(); ctx.fill(); } }
    }
    for(var fi=foods.length-1;fi>=0;fi--){ var fd=foods[fi]; fd.y+=fd.vy; fd.a-=0.004; if(fd.y>H||fd.a<=0){foods.splice(fi,1);continue;} ctx.globalAlpha=fd.a; ctx.fillStyle="#fde047"; ctx.beginPath(); ctx.arc(fd.x,fd.y,2.8,0,6.28); ctx.fill(); } ctx.globalAlpha=1;

    if(S.zone==="ocean"){
      whaleShark.x+=whaleShark.vx; if(whaleShark.x>W+110) whaleShark.x=-110; drawWS(whaleShark);
      sharks.forEach(function(s){s.x+=s.vx;if(s.x<-60)s.vx=Math.abs(s.vx);if(s.x>W+60)s.vx=-Math.abs(s.vx);drawShark(s);});
      mantas.forEach(function(m){m.x+=m.vx;m.y+=m.vy+Math.sin(t+m.ph)*0.25;if(m.x<-55)m.vx=Math.abs(m.vx);if(m.x>W+55)m.vx=-Math.abs(m.vx);if(m.y<55||m.y>H-55)m.vy*=-1;drawManta(m);});
      if(foods.length){var dx=foods[0].x-turtle.x,dy=foods[0].y-turtle.y,d=Math.hypot(dx,dy);if(d>6){turtle.vx=(dx/d)*1.1;turtle.vy=(dy/d)*0.8;}else foods.shift();}
      turtle.x+=turtle.vx; turtle.y+=turtle.vy; if(turtle.x<25||turtle.x>W-25)turtle.vx*=-1; if(turtle.y<60||turtle.y>H-45)turtle.vy*=-1; drawTr(turtle);
      fishes.forEach(function(f){var att=foods.length?foods[0]:(pointer.life>0&&S.tool==="tease"?pointer:null);if(att){var dx=att.x-f.x,dy=att.y-f.y,d=Math.hypot(dx,dy);if(d<155&&d>8){f.vx+=(dx/d)*0.11;f.vy+=(dy/d)*0.11;}}var sp=Math.hypot(f.vx,f.vy);if(sp>2.4){f.vx=(f.vx/sp)*2.4;f.vy=(f.vy/sp)*2.4;}f.x+=f.vx;f.y+=f.vy;if(f.x<-12)f.x=W+12;if(f.x>W+12)f.x=-12;if(f.y<26)f.vy+=0.1;if(f.y>H-26)f.vy-=0.1;ctx.save();ctx.translate(f.x,f.y);ctx.rotate(Math.atan2(f.vy,f.vx));ctx.fillStyle=f.c;ctx.beginPath();ctx.ellipse(0,0,f.sz*2,f.sz*0.85,0,0,6.28);ctx.fill();ctx.beginPath();ctx.moveTo(-f.sz*1.8,0);ctx.lineTo(-f.sz*3.3,-f.sz);ctx.lineTo(-f.sz*3.3,f.sz);ctx.closePath();ctx.fill();ctx.restore();});
    } else if(S.zone==="polar"){
      ctx.fillStyle="rgba(224,242,254,0.18)"; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(W,0); ctx.lineTo(W,46); ctx.lineTo(W*0.72,56); ctx.lineTo(W*0.35,40); ctx.lineTo(0,50); ctx.closePath(); ctx.fill();
      drawOtter(W*0.52,62);
      if(pointer.life>0){var dx=pointer.x-beluga.x,dy=pointer.y-beluga.y,d=Math.hypot(dx,dy);if(d>30){beluga.vx+=(dx/d)*0.04;beluga.vy+=(dy/d)*0.03;}}
      var bsp=Math.hypot(beluga.vx,beluga.vy); if(bsp>1.5){beluga.vx=(beluga.vx/bsp)*1.5;beluga.vy=(beluga.vy/bsp)*1.5;}
      beluga.x+=beluga.vx; beluga.y+=beluga.vy; if(beluga.x<65||beluga.x>W-65)beluga.vx*=-1; if(beluga.y<108||beluga.y>H-60)beluga.vy*=-1; drawBel(beluga);
      penguins.forEach(function(pg){pg.x+=pg.vx;pg.y+=pg.vy+Math.sin(t*3+pg.ph)*0.3;if(pg.x<-30)pg.vx=Math.abs(pg.vx);if(pg.x>W+30)pg.vx=-Math.abs(pg.vx);if(pg.y<95||pg.y>H-38)pg.vy*=-1;drawPg(pg);});
    } else if(S.zone==="coral"){
      for(var a=0;a<22;a++){ var ax=16+a*(W/22),sw=Math.sin(t*2.4+a*0.7)*10; ctx.strokeStyle=a%3===0?"#fb7185":a%3===1?"#34d399":"#c084fc"; ctx.lineWidth=4.5; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(ax,H); ctx.quadraticCurveTo(ax+sw*0.5,H-36,ax+sw,H-56-(a%4)*10); ctx.stroke(); }
      seahorses.forEach(drawSH); clowns.forEach(function(c){c.x+=c.vx;if(c.x<30||c.x>W-30)c.vx*=-1;drawClown(c);});
      fishes.slice(0,18).forEach(function(f){f.x+=f.vx;f.y+=f.vy;if(f.x<-12)f.x=W+12;if(f.x>W+12)f.x=-12;if(f.y<40||f.y>H-85)f.vy*=-1;ctx.save();ctx.translate(f.x,f.y);ctx.rotate(Math.atan2(f.vy,f.vx));ctx.fillStyle=f.c;ctx.beginPath();ctx.ellipse(0,0,f.sz*2,f.sz*0.85,0,0,6.28);ctx.fill();ctx.restore();});
    } else if(S.zone==="jelly"){
      jellies.forEach(function(j){if(pointer.life>0){var dx=pointer.x-j.x,dy=pointer.y-j.y,d=Math.hypot(dx,dy);if(d<175&&d>24){j.vx+=(dx/d)*0.03;j.vy+=(dy/d)*0.03;}}j.vx*=0.985;j.vy=j.vy*0.985-0.004;j.x+=j.vx+Math.sin(t+j.ph)*0.22;j.y+=j.vy;if(j.y<-35)j.y=H+30;if(j.y>H+35)j.y=-30;drawJel(j);});
    } else if(S.zone==="abyss"){
      if(octopus.ink>0) octopus.ink--;
      octopus.x+=octopus.vx; octopus.y+=octopus.vy+Math.sin(t*2)*0.3; if(octopus.x<45||octopus.x>W-45)octopus.vx*=-1; if(octopus.y<65||octopus.y>H-65)octopus.vy*=-1; drawOct(octopus);
      angler.x+=angler.vx; angler.y+=angler.vy+Math.cos(t*1.8)*0.25; if(angler.x<45||angler.x>W-45)angler.vx*=-1; if(angler.y<65||angler.y>H-65)angler.vy*=-1; drawAng(angler);
      squid.x+=squid.vx; squid.y+=squid.vy+Math.sin(t*1.5)*0.3; if(squid.x<50||squid.x>W-50)squid.vx*=-1; if(squid.y<55||squid.y>H-85)squid.vy*=-1; drawSq(squid);
      for(var ik=inks.length-1;ik>=0;ik--){var k=inks[ik];k.x+=k.vx;k.y+=k.vy;k.r+=0.5;k.a-=0.012;if(k.a<=0){inks.splice(ik,1);continue;}ctx.fillStyle="rgba(15,23,42,"+k.a.toFixed(2)+")";ctx.beginPath();ctx.arc(k.x,k.y,k.r,0,6.28);ctx.fill();}
    }

    if(diver) drawDiv(diver);
    for(var sn=sonars.length-1;sn>=0;sn--){var so=sonars[sn];so.r+=3.8;so.a-=0.016;if(so.a<=0){sonars.splice(sn,1);continue;}ctx.strokeStyle="rgba(253,224,71,"+so.a.toFixed(2)+")";ctx.lineWidth=2;ctx.beginPath();ctx.arc(so.x,so.y,so.r,0,6.28);ctx.stroke();}
    for(var ri=rings.length-1;ri>=0;ri--){var rn=rings[ri];rn.y+=rn.vy;rn.r+=0.45;rn.a-=0.008;if(rn.a<=0||rn.y<-20){rings.splice(ri,1);continue;}ctx.strokeStyle=rn.heart?"rgba(251,113,133,"+rn.a.toFixed(2)+")":"rgba(224,242,254,"+rn.a.toFixed(2)+")";ctx.lineWidth=2.4;ctx.beginPath();ctx.ellipse(rn.x,rn.y,rn.r,rn.r*0.52,0,0,6.28);ctx.stroke();}
    ctx.strokeStyle="rgba(224,242,254,0.36)"; ctx.lineWidth=1; bubbles.forEach(function(b){b.y-=b.vy;if(b.y<-8){b.y=H+8;b.x=Math.random()*W;}ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,6.28);ctx.stroke();});
    if(palmGlow){palmGlow.a-=0.0025;if(palmGlow.a<=0)palmGlow=null;else{ctx.globalAlpha=palmGlow.a;ctx.font="34px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("🖐️",palmGlow.x,palmGlow.y);ctx.globalAlpha=1;}}
    for(var w=ripples.length-1;w>=0;w--){var rp=ripples[w];rp.r+=2.2;rp.a-=0.022;if(rp.a<=0){ripples.splice(w,1);continue;}ctx.strokeStyle="rgba(186,230,253,"+rp.a.toFixed(2)+")";ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(rp.x,rp.y,rp.r,0,6.28);ctx.stroke();}
    if(S.zone==="abyss"||S.tool==="torch"){var mg2=ctx.createRadialGradient(pointer.x,pointer.y,26,pointer.x,pointer.y,130);mg2.addColorStop(0,"rgba(0,0,0,0)");mg2.addColorStop(0.55,"rgba(2,6,14,0.58)");mg2.addColorStop(1,"rgba(1,4,10,0.92)");ctx.fillStyle=mg2;ctx.fillRect(0,0,W,H);}
    requestAnimationFrame(loop);
  })();

  function buildTkt(){
    var z=ZONES.filter(function(x){return x.id===S.zone;})[0], got=DEX.filter(function(x){return x.unlocked;}).length;
    var L=["🌊 ABYSS 午夜海洋王国小票｜"+z.name+"｜图鉴 "+got+"/14"];
    if(S.diverMsg) L.push("• 🤿 潜水员隔玻璃举牌：「"+S.diverMsg+"」");
    var ta=[]; if(S.dolphinJumps) ta.push("月夜海豚跃水×"+S.dolphinJumps); if(S.fedCnt) ta.push("撒饵喂食"); if(S.bubbleCnt) ta.push("逗白鲸吐泡泡圈"); if(S.sonarCnt) ta.push("声呐召唤"); if(S.torchFound.length) ta.push("手电照见"+S.torchFound.join("、"));
    if(ta.length) L.push("• 🐠 玻璃互动："+ta.join(" / "));
    if(S.hallActs.length) L.push("• 🌌 馆内动作："+S.hallActs.slice(-4).join("；"));
    if(S.dexCues.length) L.push("• 📖 冷知识cue："+S.dexCues.slice(-3).join("、"));
    if(S.pearlGot) L.push("• 🦪 开珍珠蚌：【"+S.pearlGot+"】"+(S.pearlMount?("并"+S.pearlMount):""));
    if(S.snacks.length) L.push("• 🍧 限定小吃："+S.snacks.join("、"));
    if(S.shopItems.length) L.push("• 🛍️ 周边袋："+S.shopItems.join("、"));
    if(S.photoSnapped) L.push("• 📸 逆光剪影："+S.camPose+"（"+S.camFilter+"）");
    if(S.tentSpot||S.campExtras.length||S.bottleNote){ var nt=[]; if(S.tentSpot) nt.push("帐篷搭在"+S.tentSpot); if(S.campExtras.length) nt.push(S.campExtras.join("+")); if(S.bottleNote) nt.push("漂流瓶/低语「"+S.bottleNote+"」"); L.push("• ⛺ 午夜夜宿："+nt.join("｜")); }
    if(L.length===1) L.push("• 推开包场海洋王国大门，准备逐馆夜游。");
    return L.join("\n");
  }
  $("a-orec").onclick=function(){ $("a-tpre").textContent=buildTkt(); $("a-mask").classList.add("show"); };
  $("a-tcls").onclick=function(){ $("a-mask").classList.remove("show"); };
  $("a-mask").onclick=function(e){ if(e.target===this) this.classList.remove("show"); };
  $("a-tcopy").onclick=function(){
    var txt=$("a-tpre").textContent, ok=function(){ $("a-tcopy").textContent="✅ 已复制！"; setTimeout(function(){ $("a-tcopy").textContent="📋 复制发给"+charName; },1800); };
    if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok).catch(function(){var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand("copy");document.body.removeChild(ta);ok();});
    else{var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand("copy");document.body.removeChild(ta);ok();}
  };
})();
