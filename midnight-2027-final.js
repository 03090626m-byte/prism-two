/* MIDNIGHT 2027 FINAL · 岁末跨年终极自由沙盒（独立版） | 原创作者：阿玥玥（禁二传二改/拆包商用） */
(function(){
  if(window.__NY2027_FINAL_LOADED__) return;
  window.__NY2027_FINAL_LOADED__ = true;

  var CFG = window.NY2027_DATA || window.PRISM_DATA || {};
  var charName = CFG.charName || "他";
  var userName = CFG.userName || "你";
  var CUR = CFG.currency || "¥";
  var PEERS = (Array.isArray(CFG.groupPeers) && CFG.groupPeers.length >= 3) ? CFG.groupPeers : ["阿琳","林小满","周子昂"];

  function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function pad(n){ return n<10?"0"+n:""+n; }

  var SONGS = (Array.isArray(CFG.songs) && CFG.songs.length) ? CFG.songs : [
    "🎵 《慢冷烟火 · 午夜爵士》",
    "🎵 《千禧跨年倒数 · 怀旧电台》",
    "🎵 《雪落朱檐 · 古风琵琶独奏》",
    "🎵 《23:59 冬夜壁炉白噪音》",
    "🎵 《City Pop · 霓虹夜游》"
  ];

  var FORTUNE_POOLS = {
    temple: {
      name:"🏛️ 古寺灵签",
      list:[
        {no:"第一签",lv:"上上签 · 岁岁长明",cls:"",title:"「东风夜放花千树，所求皆在灯火处」",text:"旧岁霜雪至此消融，2027 开年便有心上人同行，凡事水到渠成。",yi:"许大愿、赴远约",ji:"独自熬夜",lucky:"🧣 暖色围巾",task:"🎁 灵签指引：把 2026 没去成的地方定进一月日程。"},
        {no:"第七签",lv:"大吉签 · 锦鲤护体",cls:"",title:"「云开雾散见青天，一帆直上九重云」",text:"偏财运与事业运双双飙升，去年卡壳的烦心事将在开春前迎刃而解。",yi:"换新造型、躺平休息",ji:"内耗自责",lucky:"🍊 甜橘子",task:"🎁 灵签指引：让对方亲口夸你三句 2026 做得最棒的事。"},
        {no:"第十二签",lv:"中吉签 · 慢火熬糖",cls:"",title:"「莫嫌梅蕊开来晚，雪后清香最动人」",text:"好事正在路上慢慢赶来，2027 感情与生活都会越熬越醇厚。",yi:"喝热汤、雪夜散步",ji:"口是心非",lucky:"🕯️ 木质香薰",task:"🎁 灵签指引：睡前互换一条只有彼此知道的 2027 秘密。"},
        {no:"第十九签",lv:"上吉签 · 有人兜底",cls:"",title:"「暗夜行舟自有灯，山重水复遇故人」",text:"凡遇犹疑不决的关口总有一双手托住你，新的一年有人替你兜底。",yi:"撒娇示弱",ji:"硬撑说没事",lucky:"🧤 温暖口袋",task:"🎁 灵签指引：把手塞进对方掌心捂满十秒钟。"},
        {no:"第二四签",lv:"中平签 · 静待花开",cls:"",title:"「且把闲愁付流水，春风不日过江南」",text:"平淡里藏着安稳福气，少些焦虑多看眼前人，三月之后自有惊喜。",yi:"早睡、吃热火锅",ji:"半夜emo",lucky:"🍵 乌龙茶",task:"🎁 灵签指引：碰杯把 2026 最烦的一件事彻底倒掉。"},
        {no:"第三八签",lv:"下签转运 · 破而后立",cls:"funny",title:"「旧瓦不碎新檐不起，坏运止于今夜零点」",text:"2026 最后一点小倒霉全被这张签吸走啦！点『🔥 烧签转运』一键清空！",yi:"烧签转运、索要抱抱",ji:"带坏心情入新年",lucky:"🔥 跨年烟花",task:"🎁 转运仪式：立刻向对方索要一个『驱霉运』结实拥抱！"}
      ]
    },
    love: {
      name:"💘 姻缘偏爱",
      list:[
        {no:"红鸾一签",lv:"绝绝子 · 双向死磕",cls:"love",title:"「众里寻他千百度，那人偏生不肯走」",text:"2027 桃花只开一朵，焊死在眼前人身上。越拌嘴越黏糊，偏爱毫无道理。",yi:"吃醋、穿他外套",ji:"故意冷战",lucky:"💋 润唇膏",task:"🎁 姻缘任务：直视对方眼睛不许先移开满 10 秒！"},
        {no:"红鸾三签",lv:"上上签 · 暗夜升温",cls:"love",title:"「长夜漫漫无心睡，只合靠得再近些」",text:"试探期宣告结束，2027 是坦诚、纵容与滚烫的一年，靠近必有双倍回应。",yi:"贴耳低语、窝怀里",ji:"太克制",lucky:"🍷 热红酒",task:"🎁 姻缘任务：凑近耳边问他 2026 最心痒却忍住没做的事。"},
        {no:"红鸾七签",lv:"大吉签 · 独占欲满",cls:"love",title:"「满城烟火皆过客，唯独身侧是归人」",text:"你在他眼里永远自带柔光，每次回头都能撞进他蓄谋已久的目光。",yi:"拍合照、换情侣小物",ji:"夸别人好看",lucky:"📸 拍立得",task:"🎁 姻缘任务：勾小指约定 2027 一起过每个重要节日。"},
        {no:"红鸾九签",lv:"微醺签 · 欲擒故纵",cls:"love",title:"「嘴上说着不许闹，手里悄悄递枕头」",text:"今年相处主打『你越胡闹他越纵容』，偶尔使点小坏更戳他心尖。",yi:"撒娇耍赖、抢甜食",ji:"太过乖巧",lucky:"🎀 丝带",task:"🎁 姻缘任务：点名让他今晚叫你一声最想听的称呼。"},
        {no:"红鸾十一",lv:"甜度爆表 · 朝暮同眠",cls:"love",title:"「一屋两人三餐四季，赖床都有人兜底」",text:"2027 会有无数个相拥睡到自然醒的温柔清晨，岁岁朝暮相守。",yi:"逛超市、窝沙发",ji:"熬夜不报备",lucky:"🛏️ 鹅绒被",task:"🎁 姻缘任务：约定 2027 第一顿早饭由谁投喂到床边！"},
        {no:"红鸾十三",lv:"吃醋预警 · 护食本能",cls:"funny",title:"「小醋怡情大醋要命，今晚记得好好哄」",text:"2027 某人占有欲会悄悄涨潮，别怪签文没提醒，多亲两口立刻顺毛！",yi:"主动牵手贴贴",ji:"让他独守空房",lucky:"🍬 奶糖",task:"🎁 顺毛任务：立刻亲他脸颊预付 2027 顺毛费！"}
      ]
    },
    dare: {
      name:"🔥 深夜大冒险",
      list:[
        {no:"秘签01",lv:"危险升温 · 贴耳呼吸",cls:"dare",title:"「借烟花作掩护，把心跳贴到最近」",text:"大冒险：零点前后一分钟内，贴着对方耳廓说一句平时不好意思说的话。",yi:"压低嗓音靠近",ji:"说完立刻跑",lucky:"🎧 单边耳机",task:"🔥 不敢说的话，闭眼让对方亲五秒。"},
        {no:"秘签02",lv:"微醺失控 · 唇边余温",cls:"dare",title:"「一杯不够醉，那就借唇边余温」",text:"大冒险：去『🍢 宵夜&酒礼』现调一杯跨年酒，就着同一处杯沿共饮或唇渡喂酒！",yi:"眼神拉丝",ji:"害羞躲闪",lucky:"🍷 微醺红酒",task:"🔥 立刻去调一杯酒递给他！"},
        {no:"秘签03",lv:"领地标记 · 外套归属",cls:"dare",title:"「冬夜风太大，干脆钻进他大衣里」",text:"大冒险：把对方身上带着体温的外套/披风抢过来披在肩上，今晚不准还。",yi:"理直气壮掠夺",ji:"客气推辞",lucky:"🧥 他的外套",task:"🔥 顺便翻翻他口袋里藏了什么秘密。"},
        {no:"秘签04",lv:"心跳测谎 · 掌心贴胸",cls:"dare",title:"「嘴上装镇定，心跳却骗不了人」",text:"大冒险：抓起对方的手按在自己心口，或反手贴上他胸膛数满十下心跳。",yi:"顺势十指紧扣",ji:"缩手",lucky:"💓 体温",task:"🔥 若他心跳更快，立刻逼他坦白刚才在想什么。"},
        {no:"秘签05",lv:"主权宣誓 · 留痕纪念",cls:"dare",title:"「2027 第一枚印记，盖在最隐秘处」",text:"大冒险：趁零点钟声敲响，在他锁骨、耳垂或手腕内侧留一道极轻吻痕/咬痕。",yi:"轻咬即离",ji:"手下留情",lucky:"🌹 暗红微光",task:"🔥 做好被他反客为主加倍讨回来的准备。"},
        {no:"秘签06",lv:"终极王牌 · 十分钟支配",cls:"dare",title:"「今夜零点后，一切规矩由你重写」",text:"隐藏王牌！今晚零点后有十分钟绝对支配权，他必须乖乖听你指令不准反抗！",yi:"大胆提要求",ji:"浪费特权",lucky:"👑 王牌签",task:"🔥 在回执里直接写下你要他做的第一件事！"}
      ]
    },
    funny: {
      name:"🤡 2027整活",
      list:[
        {no:"暴富001",lv:"财神附体 · 躺赢签",cls:"funny",title:"「2027 钱从四面八方来，你负责貌美如花」",text:"今年极易触发『莫名发横财』事件，连抢跨年红包都自带手气最佳光环！",yi:"去红包大战扫荡",ji:"客气拒收大红包",lucky:"🧧 零钱余额",task:"🎁 拿此签找身旁那位讨一笔 2027 启动资金！"},
        {no:"干饭002",lv:"干饭王 · 吃不胖签",cls:"funny",title:"「奶茶全糖夜宵加蛋，体重秤见你减五斤」",text:"2027 代谢开挂，所有高热量美食统统转化成好心情与胶原蛋白！",yi:"去宵夜摊点烤红薯",ji:"数卡路里",lucky:"🧋 全糖奶茶",task:"🎁 报出 2027 第一顿最想吃的大餐让对方记本本！"},
        {no:"摸鱼003",lv:"反内卷 · 带薪摸鱼",cls:"funny",title:"「麻烦自动绕道走，清闲高薪全归你」",text:"顶级反内耗体质激活！烂人退散、假期翻倍，每天睡到自然醒！",yi:"果断拒绝烂事",ji:"替傻逼反思",lucky:"🛋️ 懒人沙发",task:"🎁 击掌宣誓——2027 谁先内耗谁请客！"},
        {no:"欧皇004",lv:"玄学欧皇 · 一发入魂",cls:"funny",title:"「抽卡十连双金，买水必中再来一瓶」",text:"今晚欧气值拉爆，摇骰子、零点卡点和刮刮乐都挡不住你的绝世好运！",yi:"去游园虐TA骰子",ji:"怀疑手气",lucky:"🪙 金硬币",task:"🎁 拍拍他头把欧气分他一点，保他 2027 顺遂！"},
        {no:"嘴硬005",lv:"死鸭子嘴硬 · 真香",cls:"funny",title:"「嘴上说不要不要，身体诚实往怀里钻」",text:"2027 年度高发名场面预警：你们今年至少有 365 次口嫌体正直瞬间。",yi:"当场拆穿小心思",ji:"强行装高冷",lucky:"👀 吃瓜墨镜",task:"🎁 戳戳他脸，问他刚才是不是在心里暗爽！"},
        {no:"转运006",lv:"水逆清零 · 退退退",cls:"funny",title:"「2026 破事原地爆炸，2027 满血重启」",text:"检测到 2026 残留水逆 1%，立刻点『🔥 烧签转运』清空重启顶配人生！",yi:"烧签、炸文字烟花",ji:"回头看烂事",lucky:"🎆 文字烟花",task:"🎁 去顶部炸一朵写着『暴富』的文字烟花！"}
      ]
    }
  };

  var BELL_BLESS = ["一敲钟：愿 2027 岁岁平安，无灾无忧","二敲钟：愿 2027 财源滚滚，万事胜意","三敲钟：愿 2027 良人在侧，岁岁常相见"];
  var BLIND_GIFTS = (Array.isArray(CFG.blindGifts) && CFG.blindGifts.length) ? CFG.blindGifts : [
    {name:"💳 一张没设限额的亲密副卡",note:"“2027 想买什么随便刷，账单发我手机。”"},
    {name:"🔑 他私人居所的备用钥匙（挂着可爱挂件）",note:"“新的一年，随时推门进来，不必敲门。”"},
    {name:"💎 一枚带着他体温的贴身玉佩/银坠",note:"“随身戴着，算我替你挡掉 2027 所有霉运。”"},
    {name:"📜 一张签好名的「无条件偏心空白欠条」",note:"“上面留空，2027 随时填你想要的一切。”"}
  ];

  var cfgHb = CFG.hisPrivHb || {};
  var HIS_PRIV_HB = {
    opened: false,
    amount: parseFloat(cfgHb.amount) || 2027.00,
    blessing: cfgHb.blessing || ("“2026 辛苦了，这笔零点压岁钱随便花——不够随时找我报销。2027 新年快乐。”"),
    begHistory: [],
    blindOpened: null
  };
  var GROUP_HBS = [
    {id:"gh1",sender:PEERS[0],group:CFG.groupName||"跨年狂欢暴富群 (99+)",title:"2027 全体暴富！！手慢无！",total:200,type:"lucky",opened:false,myAmt:0,ranks:[]},
    {id:"gh2",sender:PEERS[2],group:"2027 跨年守岁吃瓜群",title:"开门红大吉大利拼手气包",total:500,type:"lucky",opened:false,myAmt:0,ranks:[]},
    {id:"gh3",sender:charName+"（悄悄发的）",group:CFG.groupName||"跨年狂欢暴富群 (99+)",title:"口令红包：大声喊出口令领！",password:cfgHb.groupPwd||"2027也要最偏爱我",total:888,type:"pwd",opened:false,myAmt:0,ranks:[]}
  ];
  var HB_COVERS = [
    {name:"🐉 鎏金祥云",bg:"linear-gradient(155deg,#b91c1c,#7f1d1d 65%,#92400e)",icon:"🐉"},
    {name:"🐱 暴富招财猫",bg:"linear-gradient(155deg,#dc2626,#ea580c 65%,#b45309)",icon:"🐱"},
    {name:"🌹 红丝绒偏爱",bg:"linear-gradient(155deg,#9f1239,#4c0519 70%,#881337)",icon:"🌹"},
    {name:"🏮 古风烫金梅",bg:"linear-gradient(155deg,#7f1d1d,#3b0a14 70%,#713f12)",icon:"🏮"}
  ];

  var FW_TYPES = [{id:"willow",name:"✨垂金柳"},{id:"heart",name:"💖爱心"},{id:"ring",name:"🪐星环"},{id:"customtxt",name:"✍️定制字"},{id:"sparkler",name:"🪄仙女棒"},{id:"salvo",name:"🎆大秀"}];
  var FW_COLORS = [
    {css:"conic-gradient(#f3d082,#ff5e7e,#7dd3fc,#c084fc,#f3d082)",pals:[["#fff5cc","#f3d082","#e5a235"],["#ffe4ec","#ff5e7e","#ff9eb5"],["#e0f2fe","#7dd3fc","#818cf8"],["#f3e8ff","#c084fc","#f472b6"]]},
    {css:"#f3d082",pals:[["#fffbeb","#fde047","#f59e0b"]]},
    {css:"#ff5e7e",pals:[["#ffe4ec","#fb7185","#e11d48"]]},
    {css:"#7dd3fc",pals:[["#f0f9ff","#7dd3fc","#38bdf8"]]},
    {css:"#c084fc",pals:[["#faf5ff","#d8b4fe","#a855f7"]]}
  ];
  var SCENES = [
    {name:"🏙️ 江边露台",era:"现代都市夜",meta:"🏙️ 江边露台 · 2°C 微风",bg:"linear-gradient(180deg,#050a1e 0%,#0e193d 56%,#201d3b 86%,#312032 100%)",snow:false,cap:"江风微凉，对岸摩天楼巨幕正闪烁 2026→2027 倒数。",hint:charName+"不动声色挪到迎风那侧替你挡风，掌心暖着微烫的热饮。"},
    {name:"🏔️ 雪夜暖屋",era:"冬日山间",meta:"🏔️ 山顶暖屋 · -3°C 飘雪",bg:"linear-gradient(180deg,#070e22 0%,#122242 55%,#212e4b 88%,#2f2b3c 100%)",snow:true,cap:"细雪落在落地窗外，壁炉柴火噼啪作响，整座雪山仿佛只剩你们。",hint:"暖橘炉火映在"+charName+"眼底，他替你掖好膝上羊毛毯。"},
    {name:"🛋️ 客厅沙发",era:"居家烟火",meta:"🛋️ 客厅暖灯 · 23°C",bg:"linear-gradient(180deg,#0d0b1e 0%,#1b1633 56%,#2d1e32 88%,#3b252e 100%)",snow:false,cap:"跨年晚会正热闹倒数，茶几摊满橘子与气泡酒，窗外偶有礼花。",hint:charName+"陷在沙发角落，顺手把剥好的橘子递到你唇边。"},
    {name:"🚗 滨江车内",era:"私密车厢",meta:"🚗 滨江车内 · 暖气 24°C",bg:"linear-gradient(180deg,#040814 0%,#0c1429 60%,#1a1b30 88%,#261c2a 100%)",snow:false,cap:"车载电台放着旧年情歌，挡风玻璃倒映整片烟花，车厢呼吸很近。",hint:charName+"单手搭着方向盘，另一只手牵过你微凉指尖凑到暖风口烘暖。"},
    {name:"🏮 古风雪夜",era:"岁除守夜",meta:"🏮 朱檐雪夜 · 炭炉温酒",bg:"linear-gradient(180deg,#0b0916 0%,#1b1124 55%,#311826 86%,#402022 100%)",snow:true,cap:"青瓦落满新雪，檐下红灯笼轻晃，爆竹声混着泥炉温屠苏酒香。",hint:charName+"替你拢紧披风，举起温热酒盏微偏过头，雪花落肩未化。"}
  ];

  var POKES = [
    {t:"👆 戳他脸颊",hint:"指尖刚点上"+charName+"脸颊，对方顺势捉住你手腕低笑：“闲不住？”",log:"伸手戳了戳"+charName+"的脸颊"},
    {t:"🤏 扯他衣角",hint:"感受到袖口轻拽力道，"+charName+"垂眼看你，掌心自然覆上你手背。",log:"撒娇似的扯了扯"+charName+"的衣角"},
    {t:"🧥 钻他外衣里",hint:"你冷不丁钻进"+charName+"宽大衣襟，对方微顿半秒，随即合拢衣摆将你严实包住。",log:"突然掀开衣襟钻进了"+charName+"的外衣/披风怀里"},
    {t:"🤲 冰手贴脖颈",hint:charName+"被你冻凉的指尖激得微怔，反手把你的手按进掌心揉搓：“故意报复我？”",log:"恶作剧把冰凉的手贴到了"+charName+"脖颈上"},
    {t:"👀 凑近盯眼睛",hint:"烟花倒影在"+charName+"深邃瞳孔里炸开，呼吸微滞，没有后退半寸。",log:"突然凑近直勾勾盯着"+charName+"的眼睛"},
    {t:"🗣️ 突然喊全名",hint:"听见你认真喊出名字，"+charName+"眸色软下来轻声应道：“嗯，我在。”",log:"在跨年喧嚣里突然认真喊了"+charName+"的名字"}
  ];

  var ACT_GROUPS = {
    warm:[
      {t:"🧣 共用一条围巾",d:"把半截羊绒围巾绕他颈间",w:8,tp:2,hint:"你踮脚替"+charName+"绕围巾，对方顺势配合俯身，吐息拂过你鼻尖。",log:"把围巾分了一半绕在"+charName+"脖子上"},
      {t:"🧤 冰手揣他口袋",d:"钻进大衣口袋十指紧扣",w:9,tp:2,hint:"指尖刚钻进口袋，就被早已等在里面的手掌严实扣进指缝。",log:"把冻凉的手揣进"+charName+"口袋被十指紧扣"},
      {t:"🎧 分一只耳机",d:"左耳旋律，右耳烟花与他",w:7,tp:4,hint:"歌声响起时"+charName+"往你肩头靠了靠，喧嚣仿佛被隔绝在外。",log:"摘下一只耳机塞进"+charName+"耳廓共听跨年歌"},
      {t:"🤝 勾小指定明年约",d:"约定 2027 一起去的地方",w:8,tp:2,hint:charName+"认真勾住你小指盖章：“拉过勾了，2027 不准反悔。”",log:"与"+charName+"勾小指定下了 2027 的专属约定"}
    ],
    spicy:[
      {t:"🪄 握他手画仙女棒",d:"一起在夜空画名字缩写",w:10,tp:5,spark:true,hint:charName+"从身后握住你举仙女棒的手腕，金色火花噼啪照亮交叠侧脸。",log:"拉着"+charName+"的手一起握着仙女棒在夜空光绘"},
      {t:"💋 趁夜色抢跑偷亲",d:"不等零点先偷亲一口",w:13,tp:8,hint:"温软触感一触即分，"+charName+"微怔半秒，随即低笑扣住你后颈追了回来。",log:"不等零点倒数先一步踮脚偷亲了"+charName},
      {t:"💬 烟花声里贴耳语",d:"说句只敢今晚说的话",w:12,tp:7,hint:"礼花炸响时"+charName+"偏头凑近你唇边，听清后眼底燃起滚烫笑意。",log:"趁烟花轰鸣时贴着"+charName+"耳朵说了悄悄话"},
      {t:"🎆 零点扑进他怀里",d:"把2026最后一秒交给他",w:16,tp:9,special:true,hint:"漫天烟花炸亮夜空，"+charName+"稳稳接住扑进怀里的你收紧双臂。",log:"在漫天烟花盛放的一秒扑进"+charName+"怀里紧拥"}
    ],
    fun:[
      {t:"🎩 抢他帽子/配饰戴",d:"戴在自己头上歪头看他",w:7,tp:3,hint:"看你顶着偏大的帽子得意晃脑袋，"+charName+"忍不住低笑伸手扶正。",log:"顺手抢走"+charName+"的帽子/配饰戴在自己头上显摆"},
      {t:"🤪 逼他一起拍鬼脸",d:"打破他的高冷形象包袱",w:8,tp:4,hint:"快门按下前"+charName+"被你扯着脸颊无奈配合，嘴角藏不住纵容笑意。",log:"拉着"+charName+"拍了一张毫无包袱的跨年搞怪合照"},
      {t:"🏃 举仙女棒绕他转圈",d:"像小孩一样拽他一起胡闹",w:9,tp:3,spark:true,hint:"火星飞溅间"+charName+"一边护着你别烫到手，一边纵容任你拉着转圈。",log:"举着闪闪发亮的仙女棒绕着"+charName+"胡闹转圈"},
      {t:"❄️ 团个小雪球丢他",d:"跨年迷你雪仗一触即发",w:9,tp:2,hint:charName+"拍掉肩头碎雪，眼底带着危险笑意弯腰团雪：“敢偷袭？过来。”",log:"趁着冬夜团了个迷你小雪球砸在"+charName+"肩上挑衅"}
    ]
  };

  var SNACKS = ["🍠 热乎烤红薯","🌰 糖炒板栗","🥟 零点热饺子","🍢 萝卜关东煮","🍊 围炉烤橘子","🍡 桂花黑芝麻汤圆"];
  var DRINK_BASES = [
    {name:"🍷 肉桂热红酒",col:"linear-gradient(180deg,#be123c,#7f1d1d)",deg:14},
    {name:"🍶 温热桂花清酒",col:"linear-gradient(180deg,#fde68a,#d97706)",deg:16},
    {name:"🥃 焦糖威士忌",col:"linear-gradient(180deg,#f59e0b,#78350f)",deg:24},
    {name:"🍑 桃子气泡特饮",col:"linear-gradient(180deg,#fbcfe8,#fb7185)",deg:6},
    {name:"🏺 古风屠苏酒",col:"linear-gradient(180deg,#fca5a5,#991b1b)",deg:18}
  ];
  var DRINK_ADDS = ["🧊 剔透冰球","🍓 糖渍草莓","✨ 食用金箔","🍋 青柠皮屑","🌿 迷迭香"];
  var DEFAULT_GIFT = {name:"一条带着"+charName+"冷香的羊绒围巾 + 刻字银戒",card:"“怕你2027还是总忘穿暖，围巾归你，我也归你。”"};
  var GIFT_ITEM = (CFG.hisGift && CFG.hisGift.name) ? CFG.hisGift : DEFAULT_GIFT;
  var SCRATCH_PRIZES = (Array.isArray(CFG.scratchPrizes) && CFG.scratchPrizes.length) ? CFG.scratchPrizes : [
    {lv:"SSR · 2027 绝对偏爱券",desc:"全年随时要求对方无条件答应你一个心愿！"},
    {lv:"SR · 零点十秒拥抱特权",desc:"立刻生效：让对方把你严实裹进怀里抱满十秒！"},
    {lv:"SSR · 新年第一顿私厨券",desc:"2027 第一顿早饭/宵夜由对方亲自投喂到床边！"},
    {lv:"UR · 愿望提前兑现卡",desc:"把你孔明灯里写的愿望亮出来，由对方亲自实现！"}
  ];
  var TRUTH_POOL = [
    "【岁末真心话】2026 年里，有没有哪句话你打好了最后却删掉没发给我？",
    "【岁末真心话】老实交代，今年哪一瞬间你最想亲我/抱我，但当时硬忍住了？",
    "【新年小挑战】现在看着我的眼睛，用三个词总结一下 2026 年的我。",
    "【岁末真心话】2027 年，你最希望我们之间发生哪一件新的改变？"
  ];
  var AWARDS = (Array.isArray(CFG.awards) && CFG.awards.length) ? CFG.awards : ["🏆 2026 最佳口嫌体正直冠军","🏆 年度最让人心动奖","🏆 2026 专属满分暖手宝","🏆 最佳深夜兜底合伙人"];
  var STAMPS = ["✓ 2026归档·携手入2027","♥ 偏爱结转至2027","🔥 明年继续一起胡闹","🏮 岁岁年年常相见"];
  var FILTERS = [
    {name:"🎞️暖调胶片",css:"contrast(1.06) sepia(0.28) saturate(1.2)"},
    {name:"❄️清冷冬夜",css:"contrast(1.1) hue-rotate(-14deg) saturate(1.1)"},
    {name:"🖤复古黑白",css:"grayscale(1) contrast(1.22)"},
    {name:"🌸柔焦梦核",css:"brightness(1.08) saturate(1.35) hue-rotate(8deg)"}
  ];
  var DICE_FACES = ["⚀","⚁","⚂","⚃","⚄","⚅"];

  var initSceneIdx = CFG.era === "ancient" ? 4 : (typeof CFG.sceneIdx === "number" ? CFG.sceneIdx : 0);
  var initCustomScene = (CFG.initScene && CFG.initScene.name) ? { name: CFG.initScene.name, meta: "✨ " + CFG.initScene.name + " · " + (CFG.initScene.temp || "岁末夜色"), cap: CFG.initScene.cap || "" } : null;

  var state = {
    fwType:"willow", fwColIdx:0, skyText:"2027", explodedTexts:[],
    auroraOn: !!CFG.auroraOn, snowOn: CFG.era==="ancient" || !!CFG.snowOn, soundOn:false,
    songIdx: CFG.era==="ancient" ? 2 : 0, customSong: CFG.customSong || "", showSongBar:false,
    sceneIdx: initSceneIdx, customScene: initCustomScene, showCustomLoc:false,
    timeMode:0, rushLeft:10, isNY:false,
    tab:"wish", actGroup:"warm", warm:64, tip:20, fwCnt:0, metCaught:0, moonTaps:0, bellCnt:0,
    poolKey:"temple", myFortune:null, hisFortune:null, treeTied:[], burnedCnt:0, wishes:[], wishPub:true, capsules:[],
    hbSub:"priv", wallet:0, myGroupHbs:[], diyCover: CFG.era==="ancient"?3:0, diyAmt:"520.00", diyNote:"2027 新年快乐，收下我的偏爱！", diyIsPwd:false, diyPwd:"最喜欢你了", sentHbs:[],
    polFilter:0, polCap:"2026 最后一帧烟花，和你。", album:[], sparkDrawn:false,
    snackIdx:0, customSnack:"", drinkBase: CFG.era==="ancient"?4:0, drinkAdd:0, customDrinkName:"", drinkLog:"", giftStep:0, giftItem:GIFT_ITEM, myGiftTxt:"",
    myDice:6, hisDice:4, diceRes:"", tRunning:false, tStart:0, tVal:55000, tRaf:null, tResText:"",
    prize:SCRATCH_PRIZES[0], scratched:false, curTruth:TRUTH_POOL[0],
    ticketList: (Array.isArray(CFG.ticketItems) && CFG.ticketItems.length) ? CFG.ticketItems : [{k:"2026 关键词",v:"【双向奔赴 · 暗流生花】"},{k:"最晚一次通话",v:"凌晨 03:42 · 舍不得挂"},{k:"年度结算",v:"遗憾清零 · 爱意结转 2027"}],
    stampIdx:-1, awardTitle:AWARDS[0], awardGiven:false,
    callOn:false, callSec:0, callTimer:null, callNote:"",
    peeked:false, voicePlayed:false, replyMsg:"",
    hisVoiceDur: (CFG.hisVoice && CFG.hisVoice.dur) || "14″",
    hisVoiceTxt: (CFG.hisVoice && CFG.hisVoice.text) || ("“[轻笑与远处隐约烟花声] ……怕零点太吵你听不清，提前录给你听。2026 最庆幸你在身边，2027 也继续偏心我吧，新年快乐。”"),
    grpChats: (Array.isArray(CFG.groupChats) && CFG.groupChats.length) ? CFG.groupChats : [{u:PEERS[0],t:"倒数啦各位！！2027暴富暴美！"},{u:PEERS[2],t:"楼下烟花炸得我窗户都在震哈哈哈"}],
    momentText:"", momentVis:"仅TA可见", momentWithPhoto:true, momentPosted:false,
    logs:[]
  };

  /* 注入完整样式 */
  var CSS = [
    ":root{--bg:#050814;--panel:rgba(14,20,38,0.9);--panel2:rgba(24,33,60,0.94);--border:rgba(243,208,130,0.2);--gold:#f3d082;--coral:#ff5e7e;--cyan:#7dd3fc;--text:#f6f2ea;--muted:#98a4bc;}",
    "*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}",
    "html,body{margin:0;padding:0;background:var(--bg);color:var(--text);font-family:-apple-system,BlinkMacSystemFont,'PingFang SC','Helvetica Neue',sans-serif;font-size:13px;line-height:1.5;}",
    ".ny-app{max-width:480px;margin:0 auto;min-height:100vh;position:relative;background:radial-gradient(circle at 50% 0%,rgba(243,208,130,0.15),transparent 45%),var(--bg);padding-bottom:96px;}",
    ".ny-top{display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border-bottom:1px solid var(--border);background:rgba(6,9,20,0.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);position:sticky;top:0;z-index:35;}",
    ".ny-brand{display:flex;align-items:center;gap:6px;}.ny-sdot{width:8px;height:8px;border-radius:50%;background:var(--gold);box-shadow:0 0 12px var(--gold);animation:nytw 1.6s infinite;}",
    "@keyframes nytw{0%,100%{opacity:1;transform:scale(1);}50%{opacity:.35;transform:scale(.75);}}",
    ".ny-bt{font-weight:800;font-size:12.2px;letter-spacing:.4px;color:#fff8e7;}.ny-bs{font-size:9.4px;color:var(--muted);display:block;margin-top:-2px;}",
    ".ny-tr{display:flex;align-items:center;gap:3.5px;}.ny-mt{padding:3.5px 6px;border-radius:99px;border:1px solid var(--border);background:rgba(243,208,130,0.08);color:var(--gold);font-size:9.8px;cursor:pointer;}",
    ".ny-mt.on{background:rgba(243,208,130,0.28);border-color:var(--gold);color:#fff;font-weight:700;}.ny-mt.aur.on{background:linear-gradient(135deg,rgba(16,185,129,0.4),rgba(139,92,246,0.4));border-color:#6ee7b7;color:#ecfdf5;}",
    ".ny-mt.met{background:linear-gradient(135deg,rgba(56,189,248,0.28),rgba(168,85,247,0.28));border-color:#7dd3fc;color:#e0f2fe;font-weight:700;}",
    ".ny-sw{padding:8px 10px 4px;}.ny-st{position:relative;width:100%;height:268px;border-radius:16px;overflow:hidden;border:1px solid rgba(243,208,130,0.32);background:linear-gradient(180deg,#050a1e 0%,#0e193d 56%,#201d3b 86%,#312032 100%);box-shadow:0 16px 40px rgba(0,0,0,0.72);user-select:none;transition:background .6s ease;}",
    ".ny-st.spm{touch-action:none;border-color:#fde047;box-shadow:0 0 36px rgba(253,224,71,0.26);}#ny-can{position:absolute;inset:0;width:100%;height:100%;display:block;z-index:2;}",
    ".ny-sl{position:absolute;bottom:0;left:0;right:0;height:46px;z-index:3;pointer-events:none;background:linear-gradient(to top,rgba(5,8,20,0.94),transparent);}",
    ".ny-hud{position:relative;z-index:4;height:100%;display:flex;flex-direction:column;justify-content:space-between;padding:9px 10px;pointer-events:none;}",
    ".ny-ht{display:flex;justify-content:space-between;align-items:center;gap:5px;padding-right:44px;}.ny-loc{font-size:9.8px;color:#fff8e7;background:rgba(6,9,20,0.62);border:1px solid rgba(243,208,130,0.28);padding:2.5px 7.5px;border-radius:99px;backdrop-filter:blur(6px);}",
    ".ny-cc{text-align:center;pointer-events:auto;cursor:pointer;display:inline-block;margin:0 auto;padding:2px 10px;border-radius:12px;}.ny-cl{font-size:9.8px;letter-spacing:1.6px;color:rgba(243,208,130,0.92);}",
    ".ny-cn{font-size:34px;font-weight:800;letter-spacing:2px;line-height:1.08;color:#fff;font-variant-numeric:tabular-nums;text-shadow:0 0 24px rgba(243,208,130,0.58),0 2px 10px rgba(0,0,0,0.92);}",
    ".ny-cn.rush{color:#fde047;transform:scale(1.08);transition:transform .2s;}.ny-cn.ny{font-size:28px;background:linear-gradient(90deg,#fff5d6,#f3d082,#ff99ac,#fff5d6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}",
    ".ny-cap{margin-top:4px;font-size:10.6px;color:rgba(255,248,235,0.92);text-shadow:0 1px 6px #000;padding:3px 9px;border-radius:8px;background:rgba(5,8,20,0.42);display:inline-block;max-width:96%;}",
    ".ny-sf{display:flex;justify-content:space-between;align-items:center;gap:6px;pointer-events:auto;}.ny-tip{font-size:9.6px;color:rgba(255,255,255,0.82);}",
    ".ny-rb{padding:4.5px 9px;border-radius:99px;border:1px solid rgba(243,208,130,0.65);background:linear-gradient(135deg,rgba(201,148,62,0.92),rgba(255,94,126,0.85));color:#fff;font-size:10.4px;font-weight:700;cursor:pointer;}",
    ".ny-tst{position:absolute;bottom:40px;left:50%;transform:translateX(-50%);z-index:9;background:rgba(12,17,34,0.96);border:1px solid rgba(243,208,130,0.65);color:#fff8e7;padding:5px 12px;border-radius:99px;font-size:11px;white-space:nowrap;max-width:92%;overflow:hidden;text-overflow:ellipsis;opacity:0;pointer-events:none;transition:all .24s;}.ny-tst.show{opacity:1;bottom:48px;}",
    ".ny-fwb{display:flex;gap:5px;overflow-x:auto;padding:5px 10px 3px;scrollbar-width:none;align-items:center;}.ny-fwb::-webkit-scrollbar{display:none;}",
    ".ny-fwc{flex:0 0 auto;padding:4px 8.5px;border-radius:99px;font-size:10.6px;cursor:pointer;background:var(--panel);border:1px solid var(--border);color:#d6deed;}.ny-fwc.active{background:linear-gradient(135deg,rgba(243,208,130,0.32),rgba(255,94,126,0.24));border-color:var(--gold);color:#fff8e7;font-weight:700;}",
    ".ny-cd{flex:0 0 auto;width:19px;height:19px;border-radius:50%;cursor:pointer;border:2px solid rgba(255,255,255,0.2);}.ny-cd.active{border-color:#fff;transform:scale(1.18);box-shadow:0 0 8px rgba(255,255,255,0.6);}",
    ".ny-jk{margin:4px 10px 2px;padding:6px 9px;border-radius:11px;background:rgba(24,33,60,0.72);border:1px solid rgba(243,208,130,0.22);display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:10.8px;}",
    ".ny-eq{display:inline-flex;align-items:flex-end;gap:1.5px;height:11px;margin-right:4px;}.ny-eq span{width:2px;background:var(--gold);border-radius:1px;animation:nyeq .8s infinite alternate;}.ny-eq span:nth-child(2){animation-delay:.2s;}.ny-eq span:nth-child(3){animation-delay:.4s;}@keyframes nyeq{0%{height:3px;}100%{height:11px;}}",
    ".ny-ib{display:none;margin:5px 10px 2px;gap:6px;align-items:center;flex-wrap:wrap;padding:7px 9px;border-radius:11px;background:rgba(243,208,130,0.1);border:1px solid rgba(243,208,130,0.38);}.ny-ib.show{display:flex;}",
    ".ny-card{margin:6px 10px 9px;padding:10px 11px;border-radius:14px;background:var(--panel);border:1px solid var(--border);backdrop-filter:blur(10px);}",
    ".ny-shd{display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;}.ny-stitle{font-size:11.8px;font-weight:700;color:#fff8e7;}.ny-ssub{font-size:10px;color:var(--muted);}",
    ".ny-prow{display:flex;gap:5px;flex-wrap:wrap;}.ny-pill{padding:4.5px 8px;border-radius:8px;font-size:10.6px;cursor:pointer;background:var(--panel2);border:1px solid rgba(255,255,255,0.08);color:#cbd5e1;}.ny-pill.active{background:rgba(243,208,130,0.24);border-color:var(--gold);color:#fff8e7;font-weight:700;}",
    ".ny-cb{padding:8px 10px;border-radius:10px;background:rgba(243,208,130,0.07);border-left:3px solid var(--gold);font-size:11.5px;color:#f8f0dc;line-height:1.54;margin-bottom:7px;}",
    ".ny-pkr{display:flex;gap:5px;overflow-x:auto;padding-bottom:3px;margin-bottom:7px;scrollbar-width:none;}.ny-pkr::-webkit-scrollbar{display:none;}.ny-pkc{flex:0 0 auto;padding:3.5px 8px;border-radius:99px;font-size:10.3px;cursor:pointer;background:rgba(255,94,126,0.12);border:1px solid rgba(255,94,126,0.3);color:#fecdd3;}",
    ".ny-mr{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:9px;}.ny-mb{padding:6px 8px;border-radius:9px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);}.ny-mtop{display:flex;justify-content:space-between;font-size:10px;margin-bottom:4px;}.ny-mbg{height:5px;border-radius:99px;background:rgba(255,255,255,0.1);overflow:hidden;}.ny-mf1{height:100%;background:linear-gradient(90deg,#f3d082,#ff5e7e);transition:width .35s;}.ny-mf2{height:100%;background:linear-gradient(90deg,#38bdf8,#c084fc);transition:width .35s;}",
    ".ny-tabs{display:flex;gap:4.5px;overflow-x:auto;padding-bottom:4px;margin-bottom:9px;scrollbar-width:none;-webkit-overflow-scrolling:touch;}.ny-tabs::-webkit-scrollbar{display:none;}",
    ".ny-tbtn{flex:0 0 auto;padding:6.5px 9.5px;border-radius:9px;border:1px solid rgba(255,255,255,0.08);background:var(--panel2);color:var(--muted);font-size:10.8px;font-weight:600;cursor:pointer;position:relative;}.ny-tbtn.active{background:rgba(243,208,130,0.24);border-color:var(--gold);color:#fff8e7;}",
    ".ny-bd{position:absolute;top:3px;right:4px;width:5.5px;height:5.5px;border-radius:50%;background:var(--coral);}",
    ".ny-ag{display:grid;grid-template-columns:repeat(2,1fr);gap:6.5px;}.ny-ab{text-align:left;padding:7.5px 8.5px;border-radius:10px;cursor:pointer;background:var(--panel2);border:1px solid rgba(255,255,255,0.08);color:var(--text);}.ny-ab.sp{background:linear-gradient(135deg,rgba(201,148,62,0.28),rgba(255,94,126,0.22));border-color:rgba(243,208,130,0.55);}",
    ".ny-ir{display:flex;gap:6px;margin-top:7px;}.ny-in{flex:1;background:rgba(5,8,20,0.88);border:1px solid rgba(255,255,255,0.14);border-radius:9px;padding:7px 9px;color:#fff;font-size:11.8px;outline:none;min-width:0;}.ny-in:focus{border-color:var(--gold);}",
    ".ny-gb{padding:0 11px;border-radius:9px;border:none;background:linear-gradient(135deg,#ecc272,#d47a57);color:#190e04;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;}",
    ".ny-bell{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 11px;border-radius:11px;margin-bottom:9px;background:linear-gradient(135deg,rgba(245,158,11,0.18),rgba(185,28,28,0.16));border:1px solid rgba(243,208,130,0.42);}",
    ".ny-shr{padding:11px;border-radius:12px;text-align:center;margin-bottom:9px;background:linear-gradient(155deg,rgba(185,28,28,0.22),rgba(243,208,130,0.12));border:1px solid rgba(243,208,130,0.38);}",
    ".ny-tube{font-size:40px;line-height:1;display:inline-block;cursor:pointer;}.ny-tube.shk{animation:nytshk .5s ease;}@keyframes nytshk{0%,100%{transform:rotate(0);}25%{transform:rotate(-16deg);}50%{transform:rotate(16deg);}75%{transform:rotate(-10deg);}}",
    ".ny-fc{padding:11px;border-radius:12px;margin-bottom:8px;background:linear-gradient(160deg,#1d1526,#28151d 55%,#1c1622);border:1px solid rgba(243,208,130,0.48);}.ny-fc.him{background:linear-gradient(160deg,#121c2e,#1a2138 60%,#16182c);border-color:rgba(125,211,252,0.45);}",
    ".ny-flv{display:inline-block;padding:2px 8px;border-radius:99px;background:#b91c1c;color:#fef3c7;font-size:10.4px;font-weight:800;}.ny-flv.funny{background:#7c3aed;}.ny-flv.love{background:#e11d48;}.ny-flv.dare{background:#be123c;border:1px solid #fda4af;}",
    ".ny-yj{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin:6px 0;font-size:10.5px;}.ny-yjb{padding:4px 7px;border-radius:7px;background:rgba(255,255,255,0.045);}",
    ".ny-wb{display:flex;align-items:center;justify-content:space-between;padding:9px 11px;border-radius:12px;margin-bottom:8px;background:linear-gradient(135deg,#991b1b,#c2410c 60%,#b45309);border:1px solid rgba(253,224,71,0.45);color:#fffbeb;}.ny-wa{font-size:20px;font-weight:800;font-variant-numeric:tabular-nums;color:#fef08a;}",
    ".ny-phb{position:relative;border-radius:14px;padding:13px 11px;background:linear-gradient(160deg,#b91c1c,#881337 65%,#7f1d1d);border:1.5px solid rgba(243,208,130,0.58);text-align:center;margin-bottom:9px;}",
    ".ny-oc{width:54px;height:54px;border-radius:50%;margin:8px auto 4px;background:radial-gradient(circle at 30% 30%,#fef08a,#d97706);color:#5c1908;font-size:22px;font-weight:900;border:3px solid #fde68a;display:flex;align-items:center;justify-content:center;cursor:pointer;}",
    ".ny-ghb{padding:9px;border-radius:11px;background:var(--panel2);border:1px solid rgba(255,255,255,0.08);margin-bottom:7px;}.ny-hbb{margin-top:5px;padding:8.5px 10px;border-radius:10px;cursor:pointer;background:linear-gradient(135deg,#e11d48,#ea580c);color:#fff7ed;display:flex;align-items:center;justify-content:space-between;}.ny-hbb.op{background:rgba(234,88,12,0.18);border:1px solid rgba(251,146,60,0.42);color:#fed7aa;}",
    ".ny-rl{margin-top:6px;padding-top:5px;border-top:1px dashed rgba(255,255,255,0.12);display:flex;flex-direction:column;gap:3.5px;font-size:10.8px;}.ny-rr{display:flex;justify-content:space-between;align-items:center;}",
    ".ny-dhb{padding:11px;border-radius:12px;color:#fffbeb;margin-bottom:8px;border:1.5px solid rgba(253,224,71,0.5);text-align:center;}",
    ".ny-dbx{padding:11px;border-radius:12px;background:linear-gradient(145deg,rgba(168,85,247,0.16),rgba(243,208,130,0.1));border:1px solid rgba(192,132,252,0.4);text-align:center;margin-bottom:9px;}.ny-dr{display:flex;justify-content:space-around;align-items:center;margin:7px 0;font-size:28px;}",
    ".ny-tbx{padding:10px;border-radius:12px;text-align:center;margin-bottom:9px;background:linear-gradient(145deg,rgba(56,189,248,0.12),rgba(243,208,130,0.1));border:1px solid rgba(125,211,252,0.35);}.ny-trd{font-size:26px;font-weight:800;font-variant-numeric:tabular-nums;color:#fff;margin:3px 0 6px;}.ny-tbt{width:100%;padding:8.5px;border-radius:10px;border:none;font-weight:800;font-size:12px;cursor:pointer;background:linear-gradient(135deg,#38bdf8,#818cf8);color:#050814;}.ny-tbt.stop{background:linear-gradient(135deg,#ff5e7e,#f59e0b);color:#fff;}",
    ".ny-scw{position:relative;width:100%;height:100px;border-radius:12px;overflow:hidden;border:1.5px dashed rgba(243,208,130,0.55);background:linear-gradient(135deg,#2b1525,#1b1730 55%,#2e2017);margin:5px 0 9px;touch-action:none;user-select:none;}.ny-scp{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:8px;z-index:1;}#ny-scan{position:absolute;inset:0;width:100%;height:100%;z-index:2;cursor:pointer;}",
    ".ny-alb{display:flex;gap:8px;overflow-x:auto;padding:8px 0 4px;scrollbar-width:none;}.ny-pol{flex:0 0 215px;background:#faf6ed;color:#1e293b;border-radius:4px;padding:7px 7px 9px;box-shadow:0 8px 20px rgba(0,0,0,0.5);}.ny-pi{height:82px;border-radius:2px;padding:8px;display:flex;flex-direction:column;justify-content:space-between;color:#fff8e7;}",
    ".ny-dp{display:flex;align-items:center;gap:10px;padding:9px;border-radius:12px;background:rgba(255,255,255,0.035);border:1px solid rgba(243,208,130,0.28);margin-bottom:8px;}.ny-cup{width:44px;height:56px;border-radius:6px 6px 14px 14px;border:2px solid rgba(255,255,255,0.45);position:relative;overflow:hidden;flex:0 0 44px;}.ny-liq{position:absolute;bottom:0;left:0;right:0;height:74%;}",
    ".ny-gst{margin-top:9px;padding:11px;border-radius:12px;text-align:center;background:linear-gradient(145deg,rgba(225,29,72,0.14),rgba(243,208,130,0.12));border:1px solid rgba(243,208,130,0.36);cursor:pointer;}",
    ".ny-tk{background:#f7f3e8;color:#1f2430;border-radius:6px;padding:12px 11px;font-family:'SF Mono',Menlo,Monaco,'PingFang SC',monospace;}.ny-tkh{text-align:center;border-bottom:1px dashed #9ca3af;padding-bottom:6px;margin-bottom:6px;}.ny-tkr{display:flex;justify-content:space-between;gap:8px;font-size:10.8px;padding:3.5px 0;border-bottom:1px dotted #d1d5db;}",
    ".ny-stp{display:inline-block;margin-top:7px;padding:3px 10px;border:2px solid #dc2626;color:#dc2626;font-weight:800;font-size:10.8px;transform:rotate(-5deg);border-radius:4px;}",
    ".ny-awc{margin-top:10px;padding:12px;border-radius:10px;background:linear-gradient(145deg,#fef3c7,#fde68a);color:#451a03;border:3px double #b45309;text-align:center;}",
    ".ny-wi{padding:6.5px 9px;border-radius:9px;background:rgba(243,208,130,0.08);border:1px solid rgba(243,208,130,0.26);font-size:11px;color:#fff8e7;display:flex;justify-content:space-between;align-items:center;margin-top:5px;gap:6px;}",
    ".ny-mc{padding:9px 10px;border-radius:11px;background:var(--panel2);border:1px solid rgba(255,255,255,0.08);margin-bottom:7px;}.ny-mc.pin{background:linear-gradient(135deg,rgba(243,208,130,0.16),rgba(255,94,126,0.12));border-color:rgba(243,208,130,0.52);}",
    ".ny-cbx{padding:10px;border-radius:11px;background:linear-gradient(135deg,rgba(16,185,129,0.18),rgba(14,165,233,0.14));border:1px solid rgba(52,211,153,0.42);margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;gap:8px;}",
    ".ny-vb{margin-top:5px;padding:6.5px 9px;border-radius:9px;cursor:pointer;background:rgba(243,208,130,0.18);border:1px solid rgba(243,208,130,0.42);display:flex;align-items:center;justify-content:space-between;color:#fff8e7;font-size:11.2px;}.ny-bl{filter:blur(4.2px);user-select:none;}",
    ".ny-clg{max-height:110px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;margin:5px 0;font-size:10.8px;}",
    ".ny-dock{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:480px;padding:9px 10px calc(9px + env(safe-area-inset-bottom));background:rgba(6,9,20,0.96);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-top:1px solid rgba(243,208,130,0.3);display:flex;align-items:center;gap:8px;z-index:40;}",
    ".ny-rbtn{flex:1;padding:10px 12px;border-radius:11px;border:none;cursor:pointer;background:linear-gradient(135deg,#ecc272,#d47a57);color:#190e04;font-weight:800;font-size:12px;box-shadow:0 4px 18px rgba(236,194,114,0.36);}",
    ".ny-mask{display:none;position:fixed;inset:0;background:rgba(0,0,0,0.82);z-index:60;align-items:flex-end;justify-content:center;}.ny-mask.show{display:flex;}",
    ".ny-sheet{width:100%;max-width:480px;background:#0e1324;border-radius:18px 18px 0 0;border-top:1px solid rgba(243,208,130,0.48);padding:14px 14px 20px;max-height:86vh;display:flex;flex-direction:column;}",
    ".ny-rarea{width:100%;min-height:245px;max-height:48vh;background:#050814;border:1px solid var(--border);border-radius:10px;padding:10px;color:#f8fafc;font-size:11.5px;line-height:1.62;resize:none;outline:none;font-family:inherit;-webkit-overflow-scrolling:touch;}"
  ].join("\n");

  var styleEl = document.createElement("style");
  styleEl.textContent = CSS;
  document.head.appendChild(styleEl);

  var root = document.getElementById("ny2027-root") || document.getElementById("prism-root") || document.body;
  var initLocMeta = state.customScene ? state.customScene.meta : SCENES[state.sceneIdx].meta;
  var initCap = (state.customScene && state.customScene.cap) ? state.customScene.cap : SCENES[state.sceneIdx].cap;
  var initMood = CFG.charMood || SCENES[state.sceneIdx].hint;
  var initSong = state.customSong ? ("🎵 《"+state.customSong+"》") : SONGS[state.songIdx];

  root.innerHTML =
    '<div class="ny-app">' +
      '<div class="ny-top">' +
        '<div class="ny-brand"><span class="ny-sdot"></span><div><span class="ny-bt">MIDNIGHT 2027 FINAL</span><span class="ny-bs">2026.12.31 · 终极跨年自由沙盒</span></div></div>' +
        '<div class="ny-tr"><button class="ny-mt aur '+(state.auroraOn?"on":"")+'" id="ny-aur">🌌极光</button><button class="ny-mt met" id="ny-met">🌠流星</button><button class="ny-mt" id="ny-cnf">🎉彩带</button><button class="ny-mt '+(state.snowOn?"on":"")+'" id="ny-snw">❄️雪</button><button class="ny-mt" id="ny-snd">🔇音</button></div>' +
      '</div>' +
      '<div class="ny-sw"><div class="ny-st" id="ny-stg"><canvas id="ny-can"></canvas><div class="ny-sl"></div><div class="ny-hud">' +
        '<div class="ny-ht"><span class="ny-loc" id="ny-loc">'+esc(initLocMeta)+'</span><span class="ny-loc" style="color:#f3d082;">✨<b id="ny-fwc">0</b> · 🌠<b id="ny-mtc">0</b> · 🔔<b id="ny-blc">0</b></span></div>' +
        '<div class="ny-cc" id="ny-clk"><div class="ny-cl" id="ny-cl">距离 2027 年零点还有（点时钟切时间）</div><div class="ny-cn" id="ny-cn">00:00:00</div><div class="ny-cap" id="ny-cap">'+esc(initCap)+'</div></div>' +
        '<div class="ny-sf"><span class="ny-tip" id="ny-tip">👆 戳夜空放烟花 · 戳右上月亮有彩蛋</span><button class="ny-rb" id="ny-rsh">⏩ 10秒冲刺</button></div>' +
      '</div><div class="ny-tst" id="ny-tst"></div></div></div>' +
      '<div class="ny-fwb" id="ny-fwb"></div>' +
      '<div class="ny-ib" id="ny-stb"><input class="ny-in" id="ny-stin" maxlength="4" placeholder="输1~4字(如:暴富/爱你/TA名)..." value="2027" /><button class="ny-gb" id="ny-stgo" style="height:31px;">🎆 炸上夜空！</button></div>' +
      '<div class="ny-jk"><div style="display:flex;align-items:center;min-width:0;flex:1;"><span class="ny-eq"><span></span><span></span><span></span></span><span id="ny-snm" style="color:#fff8e7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">'+esc(initSong)+'</span></div><div style="display:flex;gap:4px;"><button class="ny-pill" id="ny-nsg" style="padding:3px 7px;font-size:10px;">⏭切歌</button><button class="ny-pill active" id="ny-dsg" style="padding:3px 7px;font-size:10px;">💿点歌</button></div></div>' +
      '<div class="ny-ib" id="ny-sgb"><input class="ny-in" id="ny-csin" placeholder="输入今晚想和TA一起听的歌名..." /><button class="ny-gb" id="ny-csgo" style="height:30px;">点播送TA</button></div>' +
      '<div class="ny-card"><div class="ny-shd"><span class="ny-stitle">📍 跨年场景（现代 / 古风 / 任意世界观）</span><span class="ny-ssub" id="ny-era">'+(state.customScene?"专属场景":SCENES[state.sceneIdx].era)+'</span></div><div class="ny-prow" id="ny-scr"></div><div class="ny-ib" id="ny-clb" style="margin:7px 0 0;"><input class="ny-in" id="ny-cln" placeholder="地点(如:雪夜古刹/私人游艇/幽冥灯会)" /><input class="ny-in" id="ny-clt" style="flex:.46;" placeholder="天气温度" /><button class="ny-gb" id="ny-cla" style="height:30px;">瞬移到此</button></div></div>' +
      '<div class="ny-card"><div class="ny-cb" id="ny-cb">'+esc(initMood)+'</div><div class="ny-pkr" id="ny-pkr"></div><div class="ny-mr"><div class="ny-mb"><div class="ny-mtop"><span style="color:#f3d082;">心动温度</span><b id="ny-wp" style="color:#fff8e7;">64%</b></div><div class="ny-mbg"><div class="ny-mf1" id="ny-wb" style="width:64%;"></div></div></div><div class="ny-mb"><div class="ny-mtop"><span style="color:#7dd3fc;">微醺松弛度</span><b id="ny-tp" style="color:#e0f2fe;">20%</b></div><div class="ny-mbg"><div class="ny-mf2" id="ny-tb" style="width:20%;"></div></div></div></div>' +
        '<div class="ny-tabs" id="ny-tabs"><button class="ny-tbtn active" data-t="wish">🎋 签愿&钟楼</button><button class="ny-tbtn" data-t="hongbao">🧧 红包&盲盒<span class="ny-bd" id="ny-hbd"></span></button><button class="ny-tbtn" data-t="act">🎆 贴贴&相册</button><button class="ny-tbtn" data-t="bar">🍢 宵夜&酒礼</button><button class="ny-tbtn" data-t="game">🎡 游园&骰子</button><button class="ny-tbtn" data-t="ticket">🏆 档案&奖状</button><button class="ny-tbtn" data-t="phone">📱 零点连麦<span class="ny-bd" id="ny-pd"></span></button></div><div id="ny-tbd"></div>' +
      '</div>' +
      '<div class="ny-dock"><div style="font-size:10.8px;color:var(--muted);white-space:nowrap;">已记 <b id="ny-lc" style="color:var(--gold);">0</b> 瞬间</div><button class="ny-rbtn" id="ny-or">📋 生成 2027 跨年终极回执发给TA</button></div>' +
      '<div class="ny-mask" id="ny-msk"><div class="ny-sheet"><div class="ny-shd"><span style="font-weight:800;font-size:13.2px;color:#fff8e7;">🎆 2026→2027 FINAL 终极跨年全息回执</span><span style="font-size:10.3px;color:var(--muted);">复制发给TA开启2027第一幕</span></div><textarea class="ny-rarea" id="ny-rt" readonly></textarea><div style="display:flex;gap:8px;margin-top:10px;"><button class="ny-pill" id="ny-cr" style="padding:10px 14px;font-size:12px;">继续玩</button><button class="ny-rbtn" id="ny-cpr" style="padding:10px;">📋 一键复制完整回执</button></div></div></div>' +
    '</div>';

  function $(id){ return document.getElementById(id); }
  $("ny-stg").style.background = SCENES[state.sceneIdx].bg;
  function addLog(t){ state.logs.push(t); $("ny-lc").textContent=state.logs.length; }
  function toast(m){ var el=$("ny-tst"); el.textContent=m; el.classList.add("show"); clearTimeout(el._t); el._t=setTimeout(function(){el.classList.remove("show");},2600); }
  function bump(dw,dt,hint){
    state.warm=Math.min(100,Math.max(20,state.warm+(dw||0)));
    state.tip=Math.min(100,Math.max(0,state.tip+(dt||0)));
    $("ny-wp").textContent=state.warm+"%"; $("ny-wb").style.width=state.warm+"%";
    $("ny-tp").textContent=state.tip+"%"; $("ny-tb").style.width=state.tip+"%";
    if(hint) $("ny-cb").textContent=hint;
  }

  /* WebAudio 合成音效 */
  var actx=null;
  function playSfx(type){
    if(!state.soundOn) return;
    try{
      var AC=window.AudioContext||window.webkitAudioContext; if(!AC) return;
      if(!actx) actx=new AC(); if(actx.state==="suspended") actx.resume();
      var now=actx.currentTime;
      if(type==="boom"){
        var b=actx.createBuffer(1,actx.sampleRate*0.3,actx.sampleRate), d=b.getChannelData(0);
        for(var i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2.3);
        var s=actx.createBufferSource(); s.buffer=b;
        var f=actx.createBiquadFilter(); f.type="lowpass"; f.frequency.setValueAtTime(260,now);
        var g=actx.createGain(); g.gain.setValueAtTime(0.24,now); g.gain.exponentialRampToValueAtTime(0.001,now+0.29);
        s.connect(f); f.connect(g); g.connect(actx.destination); s.start(now);
      } else if(type==="bell"){
        [196,392,587.3,880].forEach(function(fr,idx){
          var o=actx.createOscillator(), g=actx.createGain();
          o.type=idx===0?"sine":"triangle"; o.frequency.setValueAtTime(fr,now);
          g.gain.setValueAtTime(0.14/(idx+1),now); g.gain.exponentialRampToValueAtTime(0.0008,now+1.8);
          o.connect(g); g.connect(actx.destination); o.start(now); o.stop(now+1.85);
        });
      } else if(type==="tick"){
        var o=actx.createOscillator(), g2=actx.createGain(); o.frequency.setValueAtTime(720,now);
        g2.gain.setValueAtTime(0.07,now); g2.gain.exponentialRampToValueAtTime(0.001,now+0.1);
        o.connect(g2); g2.connect(actx.destination); o.start(now); o.stop(now+0.11);
      } else if(type==="chime"){
        [523.25,659.25,783.99,1046.5].forEach(function(fr,k){
          var o=actx.createOscillator(), g3=actx.createGain(); o.type="triangle"; o.frequency.setValueAtTime(fr,now+k*0.07);
          g3.gain.setValueAtTime(0.1,now+k*0.07); g3.gain.exponentialRampToValueAtTime(0.001,now+k*0.07+0.5);
          o.connect(g3); g3.connect(actx.destination); o.start(now+k*0.07); o.stop(now+k*0.07+0.52);
        });
      }
    }catch(e){}
  }

  /* 夜空引擎 */
  var canvas=$("ny-can"), ctx=canvas.getContext("2d");
  var offCan=document.createElement("canvas"), offCtx=offCan.getContext("2d"); offCan.width=240; offCan.height=76;
  var W=400, H=268, parts=[], sparks=[], lanterns=[], meteors=[], confs=[], ripples=[], snows=[], aurT=0;
  function resizeSky(){ var r=$("ny-stg").getBoundingClientRect(), dpr=Math.min(2,window.devicePixelRatio||1); W=r.width; H=r.height; canvas.width=W*dpr; canvas.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
  for(var i=0;i<42;i++) snows.push({x:Math.random()*460,y:Math.random()*275,r:1+Math.random()*2,vx:-0.35+Math.random()*0.7,vy:0.45+Math.random()*0.85});
  function getCurPal(){ var ps=FW_COLORS[state.fwColIdx].pals; return ps[Math.floor(Math.random()*ps.length)]; }

  function spawnTextFW(txt, cx, cy){
    var text=(txt||"2027").trim().slice(0,4)||"2027";
    offCtx.clearRect(0,0,240,76); offCtx.fillStyle="#fff"; offCtx.textAlign="center"; offCtx.textBaseline="middle";
    offCtx.font="900 "+(text.length<=2?46:text.length===3?40:34)+"px 'PingFang SC',sans-serif"; offCtx.fillText(text,120,38);
    var img=offCtx.getImageData(0,0,240,76).data, pts=[];
    for(var y=0;y<76;y+=3) for(var x=0;x<240;x+=3) if(img[(y*240+x)*4+3]>140) pts.push({x:x-120,y:y-38});
    var step=Math.max(1,Math.ceil(pts.length/185)), tx0=Math.min(W-90,Math.max(90,cx||W*0.5)), ty0=Math.min(H-70,Math.max(58,cy||H*0.36));
    var pal=getCurPal();
    for(var i=0;i<pts.length;i+=step) parts.push({x:tx0+pts[i].x*0.9,y:ty0+pts[i].y*0.9,vx:(Math.random()-0.5)*0.4,vy:(Math.random()-0.5)*0.4,life:1.25,decay:0.01+Math.random()*0.005,color:pal[i%pal.length],size:2.1,slow:true});
    state.fwCnt++; $("ny-fwc").textContent=state.fwCnt; playSfx("boom");
  }
  function spawnFW(x,y,mode){
    var m=mode||state.fwType; if(m==="customtxt"){spawnTextFW(state.skyText,x,y);return;}
    var pal=getCurPal();
    if(m==="heart"){
      for(var i=0;i<44;i++){ var t=(Math.PI*2*i)/44, hx=16*Math.pow(Math.sin(t),3), hy=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)); parts.push({x:x,y:y,vx:hx*0.14,vy:hy*0.14,life:1,decay:0.014,color:pal[i%pal.length],size:2.1}); }
    } else if(m==="ring"){
      for(var i=0;i<36;i++){ var a=(Math.PI*2*i)/36; parts.push({x:x,y:y,vx:Math.cos(a)*2.9,vy:Math.sin(a)*2.9,life:1,decay:0.015,color:pal[0],size:2}); if(i%2===0) parts.push({x:x,y:y,vx:Math.cos(a)*1.4,vy:Math.sin(a)*1.4,life:1,decay:0.017,color:pal[pal.length-1],size:1.8}); }
    } else {
      for(var i=0;i<36;i++){ var a=(Math.PI*2*i)/36+(Math.random()-0.5)*0.22, sp=1.2+Math.random()*3.1; parts.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1,decay:0.014+Math.random()*0.01,color:pal[Math.floor(Math.random()*pal.length)],size:1.5+Math.random()*1.8}); }
    }
    state.fwCnt++; $("ny-fwc").textContent=state.fwCnt; playSfx("boom");
  }
  function popConfetti(){
    var cols=["#fde047","#ff5e7e","#7dd3fc","#4ade80","#c084fc","#fb923c"];
    for(var i=0;i<52;i++) confs.push({x:W*0.5+(Math.random()-0.5)*80,y:H*0.82,vx:(Math.random()-0.5)*8,vy:-(4.5+Math.random()*5.5),w:5+Math.random()*4,h:3+Math.random()*3,ang:Math.random()*6,spin:(Math.random()-0.5)*0.3,col:cols[i%cols.length],life:1.6});
    playSfx("chime"); addLog("拉响了一筒漫天飞舞的新年礼花彩带炮！"); toast("🎉 砰！满屏彩带飘落！");
  }
  function strikeBell(){
    state.bellCnt++; $("ny-blc").textContent=state.bellCnt;
    var bl=BELL_BLESS[(state.bellCnt-1)%BELL_BLESS.length];
    ripples.push({x:W*0.5,y:H*0.38,rad:14,a:1,gold:true});
    setTimeout(function(){ripples.push({x:W*0.5,y:H*0.38,rad:10,a:0.9,gold:true});},260);
    playSfx("bell"); bump(8,1,"悠长跨年钟声荡开在冬夜空气里，"+charName+"随余韵微闭双眸，再睁眼时只看向你。");
    addLog("敲响了第 "+state.bellCnt+" 下 2027 祈福钟声（"+bl+"）"); toast("🔔 "+bl);
  }
  function addSpark(x,y){
    for(var i=0;i<4;i++) sparks.push({x:x,y:y,vx:(Math.random()-0.5)*2.5,vy:(Math.random()-0.5)*2.5+0.4,life:1,decay:0.034,color:Math.random()<0.5?"#fff3b0":"#fb923c",size:1.6+Math.random()*1.6});
    if(!state.sparkDrawn){state.sparkDrawn=true;addLog("切换【🪄 手持仙女棒】在夜空手绘了金色光绘");}
  }
  function spawnLantern(txt){ lanterns.push({x:W*(0.18+Math.random()*0.64),y:H+12,vy:0.35+Math.random()*0.2,sway:Math.random()*6,txt:txt.slice(0,10),boosted:false}); }
  function summonMeteors(){
    toast("🌠 流星雨来了！快用手指戳中流星许愿！");
    for(var i=0;i<5;i++) (function(k){ setTimeout(function(){ meteors.push({x:W*(0.45+Math.random()*0.6),y:-10,vx:-(2.5+Math.random()*1.3),vy:1.4+Math.random()*0.8,caught:false}); }, k*750); })(i);
  }
  function salvo(){
    ["willow","heart","ring"].forEach(function(m,k){ setTimeout(function(){ spawnFW(W*(0.18+Math.random()*0.64),H*(0.2+Math.random()*0.36),m); },k*230); });
    setTimeout(function(){ spawnTextFW(state.skyText||"2027",W*0.5,H*0.35); }, 800);
  }

  function skyLoop(){
    ctx.fillStyle="rgba(5,9,24,0.22)"; ctx.fillRect(0,0,W,H);
    if(state.auroraOn){
      aurT+=0.015;
      for(var b=0;b<2;b++){
        ctx.save(); ctx.beginPath(); ctx.moveTo(0,0);
        for(var x=0;x<=W;x+=20){ var y=62+b*26+Math.sin(x*0.012+aurT+b*1.8)*22+Math.cos(x*0.02-aurT*0.7)*10; ctx.lineTo(x,y); }
        ctx.lineTo(W,0); ctx.closePath();
        var ag=ctx.createLinearGradient(0,0,W,110);
        ag.addColorStop(0,b===0?"rgba(16,185,129,0.12)":"rgba(139,92,246,0.11)");
        ag.addColorStop(0.5,b===0?"rgba(52,211,153,0.18)":"rgba(56,189,248,0.14)");
        ag.addColorStop(1,"rgba(244,114,182,0.08)");
        ctx.fillStyle=ag; ctx.fill(); ctx.restore();
      }
    }
    var mx=W-30, my=32;
    var mg=ctx.createRadialGradient(mx,my,4,mx,my,26); mg.addColorStop(0,"rgba(255,244,200,0.45)"); mg.addColorStop(1,"rgba(255,244,200,0)");
    ctx.fillStyle=mg; ctx.beginPath(); ctx.arc(mx,my,26,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#fff4cc"; ctx.beginPath(); ctx.arc(mx,my,11.5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#080f28"; ctx.beginPath(); ctx.arc(mx+5,my-3,9.5,0,Math.PI*2); ctx.fill();
    for(var r=ripples.length-1;r>=0;r--){ var rp=ripples[r]; rp.rad+=rp.gold?3.2:1.8; rp.a-=rp.gold?0.014:0.02; if(rp.a<=0){ripples.splice(r,1);continue;} ctx.strokeStyle=(rp.gold?"rgba(243,208,130,":"rgba(255,244,200,")+rp.a+")"; ctx.lineWidth=rp.gold?2.2:1.5; ctx.beginPath(); ctx.arc(rp.x,rp.y,rp.rad,0,Math.PI*2); ctx.stroke(); }
    ctx.fillStyle=state.snowOn?"rgba(255,255,255,0.82)":"rgba(243,208,130,0.2)";
    for(var i=0;i<snows.length;i++){ var s=snows[i]; s.x+=s.vx; s.y+=state.snowOn?s.vy:s.vy*0.26; if(s.y>H){s.y=-4;s.x=Math.random()*W;} if(s.x<0)s.x=W; if(s.x>W)s.x=0; ctx.beginPath(); ctx.arc(s.x,s.y,state.snowOn?s.r:s.r*0.6,0,Math.PI*2); ctx.fill(); }
    for(var l=lanterns.length-1;l>=0;l--){ var ln=lanterns[l]; ln.y-=ln.vy; ln.sway+=0.025; var lx=ln.x+Math.sin(ln.sway)*8; ln.cx=lx; if(ln.y<-30){lanterns.splice(l,1);continue;} var grd=ctx.createRadialGradient(lx,ln.y,2,lx,ln.y,ln.boosted?28:20); grd.addColorStop(0,"rgba(255,235,160,0.95)"); grd.addColorStop(0.5,"rgba(245,158,11,0.45)"); grd.addColorStop(1,"rgba(245,158,11,0)"); ctx.fillStyle=grd; ctx.beginPath(); ctx.arc(lx,ln.y,ln.boosted?28:20,0,Math.PI*2); ctx.fill(); ctx.fillStyle="#fde68a"; ctx.fillRect(lx-6,ln.y-9,12,15); ctx.fillStyle="rgba(255,248,230,0.9)"; ctx.font="9px sans-serif"; ctx.textAlign="center"; ctx.fillText(ln.txt,lx,ln.y+16); }
    for(var m=meteors.length-1;m>=0;m--){ var mt=meteors[m]; mt.x+=mt.vx; mt.y+=mt.vy; if(mt.x<-50||mt.y>H+40||mt.caught){meteors.splice(m,1);continue;} var lg=ctx.createLinearGradient(mt.x,mt.y,mt.x-mt.vx*14,mt.y-mt.vy*14); lg.addColorStop(0,"#fff"); lg.addColorStop(0.3,"#7dd3fc"); lg.addColorStop(1,"rgba(125,211,252,0)"); ctx.strokeStyle=lg; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(mt.x,mt.y); ctx.lineTo(mt.x-mt.vx*14,mt.y-mt.vy*14); ctx.stroke(); ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(mt.x,mt.y,3.2,0,Math.PI*2); ctx.fill(); }
    for(var c=confs.length-1;c>=0;c--){ var cf=confs[c]; cf.x+=cf.vx; cf.y+=cf.vy; cf.vy+=0.14; cf.vx*=0.99; cf.ang+=cf.spin; cf.life-=0.012; if(cf.life<=0||cf.y>H+15){confs.splice(c,1);continue;} ctx.save(); ctx.translate(cf.x,cf.y); ctx.rotate(cf.ang); ctx.globalAlpha=Math.min(1,cf.life); ctx.fillStyle=cf.col; ctx.fillRect(-cf.w/2,-cf.h/2,cf.w,cf.h); ctx.restore(); }
    for(var j=parts.length-1;j>=0;j--){ var p=parts[j]; p.x+=p.vx; p.y+=p.vy; if(!p.slow){p.vy+=0.036;p.vx*=0.985;p.vy*=0.985;} p.life-=p.decay; if(p.life<=0){parts.splice(j,1);continue;} ctx.globalAlpha=Math.min(1,p.life); ctx.fillStyle=p.color; ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,Math.PI*2); ctx.fill(); }
    for(var k=sparks.length-1;k>=0;k--){ var sp=sparks[k]; sp.x+=sp.vx; sp.y+=sp.vy; sp.vy+=0.05; sp.life-=sp.decay; if(sp.life<=0){sparks.splice(k,1);continue;} ctx.globalAlpha=sp.life; ctx.fillStyle=sp.color; ctx.beginPath(); ctx.arc(sp.x,sp.y,sp.size,0,Math.PI*2); ctx.fill(); }
    ctx.globalAlpha=1; requestAnimationFrame(skyLoop);
  }
  resizeSky(); window.addEventListener("resize",resizeSky); skyLoop();
  setTimeout(function(){ spawnFW(W*0.3,H*0.34,"willow"); },350);
  setTimeout(function(){ spawnTextFW("2027",W*0.54,H*0.33); },880);

  var drawingSpark=false;
  function getSkyXY(e){ var r=$("ny-stg").getBoundingClientRect(), pt=(e.touches&&e.touches[0])?e.touches[0]:e; return {x:pt.clientX-r.left,y:pt.clientY-r.top}; }
  function checkEggs(p){
    for(var i=0;i<meteors.length;i++){
      var mt=meteors[i];
      if(Math.hypot(p.x-mt.x,p.y-mt.y)<44){
        mt.caught=true; state.metCaught++; $("ny-mtc").textContent=state.metCaught;
        for(var k=0;k<22;k++){ var a=Math.random()*Math.PI*2, s=1+Math.random()*2.6; parts.push({x:mt.x,y:mt.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1,decay:0.02,color:"#7dd3fc",size:2.3}); }
        playSfx("chime"); bump(9,2,"你眼疾手快抓住了流星，"+charName+"轻笑：“愿望归我实现。”");
        addLog("抓住了跨年夜空第 "+state.metCaught+" 颗流星并许愿！"); toast("🌠 抓到流星啦！（第 "+state.metCaught+" 颗）"); return true;
      }
    }
    if(Math.hypot(p.x-(W-30),p.y-32)<30){
      state.moonTaps++; ripples.push({x:W-30,y:32,rad:12,a:0.95}); playSfx("chime");
      bump(8,2,"清冷月色落在"+charName+"眼睫上，偏过头低声答：“今晚月色很好，但你更好看。”");
      addLog("触发跨年夜空【🌙 弯月彩蛋】，拉着"+charName+"一起抬头赏月"); toast("🌙 触发弯月彩蛋：今晚月色真美！"); return true;
    }
    for(var l=0;l<lanterns.length;l++){
      var ln=lanterns[l];
      if(Math.hypot(p.x-(ln.cx||ln.x),p.y-ln.y)<26){
        ln.boosted=true; ln.vy=0.85; ripples.push({x:ln.cx||ln.x,y:ln.y,rad:8,a:0.9}); playSfx("chime");
        addLog("轻触护送了升空中的孔明灯【"+ln.txt+"】高飞"); toast("🏮 已护送【"+ln.txt+"】高飞！"); return true;
      }
    }
    return false;
  }
  $("ny-stg").addEventListener("mousedown",function(e){ if(e.target.closest("button")||e.target.closest("#ny-clk"))return; var p=getSkyXY(e); if(checkEggs(p))return; if(state.fwType==="sparkler"){drawingSpark=true;addSpark(p.x,p.y);} else spawnFW(p.x,p.y); });
  window.addEventListener("mousemove",function(e){ if(drawingSpark) addSpark(getSkyXY(e).x,getSkyXY(e).y); });
  window.addEventListener("mouseup",function(){ drawingSpark=false; });
  $("ny-stg").addEventListener("touchstart",function(e){ if(e.target.closest("button")||e.target.closest("#ny-clk"))return; var p=getSkyXY(e); if(checkEggs(p))return; if(state.fwType==="sparkler"){e.preventDefault();drawingSpark=true;addSpark(p.x,p.y);} else spawnFW(p.x,p.y); },{passive:false});
  $("ny-stg").addEventListener("touchmove",function(e){ if(!drawingSpark||state.fwType!=="sparkler")return; e.preventDefault(); var p=getSkyXY(e); addSpark(p.x,p.y); },{passive:false});
  $("ny-stg").addEventListener("touchend",function(){ drawingSpark=false; });

  /* 时钟 & 顶部按钮 */
  var targetTs=new Date(2027,0,1,0,0,0).getTime();
  function enterNY(){
    state.isNY=true; state.timeMode=2;
    $("ny-cl").textContent="✨ WELCOME TO 2027 · 零点钟声已敲响 ✨";
    $("ny-cn").className="ny-cn ny"; $("ny-cn").textContent="2027 新年快乐";
    $("ny-rsh").textContent="🎆 零点大秀";
    bump(16,5,"零点钟声炸响，漫天烟花照亮夜空。"+charName+"稳稳扣紧你的手：“2027，新年快乐。”");
    playSfx("bell"); salvo(); popConfetti();
    addLog("携手倒数迎来了 2027 年 00:00:00 零点与漫天烟花！"); toast("🎆 2027 新年快乐！");
    if(state.tab==="phone"||state.tab==="hongbao") renderTab();
  }
  $("ny-clk").onclick=function(e){
    e.stopPropagation(); state.timeMode=(state.timeMode+1)%4;
    if(state.timeMode===0){ state.isNY=false; $("ny-cl").textContent="距离 2027 年零点还有（点时钟切时间）"; $("ny-cn").className="ny-cn"; toast("🕒 已切回实时倒计时"); }
    else if(state.timeMode===1){ state.isNY=false; state.rushLeft=10; toast("⏩ 跳转至 23:59:50 十秒冲刺！"); }
    else if(state.timeMode===2){ enterNY(); }
    else { state.isNY=true; $("ny-cl").textContent="🌙 2027.01.01 · 零点后私密余温时刻"; $("ny-cn").className="ny-cn"; $("ny-cn").textContent="00:18:27"; addLog("将时间切至 2027.01.01 00:18 烟花散尽后的私密余温时刻"); toast("🌙 已切至 00:18 余温时刻"); }
  };
  setInterval(function(){
    if(state.timeMode===2||state.timeMode===3) return;
    if(state.timeMode===1){
      if(state.rushLeft>0){ $("ny-cl").textContent="🔥 2026 最后十秒 · 全场齐声倒数"; $("ny-cn").className="ny-cn rush"; $("ny-cn").textContent="00:00:"+pad(state.rushLeft); playSfx("tick"); if(state.rushLeft<=3) spawnFW(W*(0.2+Math.random()*0.6),H*0.32,"willow"); state.rushLeft--; }
      else enterNY();
      return;
    }
    var diff=targetTs-Date.now(); if(diff<=0){enterNY();return;}
    $("ny-cn").textContent=pad(Math.floor(diff/3600000))+":"+pad(Math.floor((diff%3600000)/60000))+":"+pad(Math.floor((diff%60000)/1000));
  },1000);

  $("ny-rsh").onclick=function(e){ e.stopPropagation(); if(state.isNY){salvo();popConfetti();return;} state.timeMode=1; state.rushLeft=10; this.textContent="⏳ 倒数中..."; addLog("进入 23:59:50 最后十秒倒数冲刺"); toast("⏩ 跳转至 23:59:50！"); };
  $("ny-aur").onclick=function(){ state.auroraOn=!state.auroraOn; this.classList.toggle("on",state.auroraOn); if(state.auroraOn){addLog("点亮了跨年夜空罕见的【🌌 流动极光奇观】");toast("🌌 哇！跨年夜空出现极光了！");} };
  $("ny-met").onclick=summonMeteors;
  $("ny-cnf").onclick=popConfetti;
  $("ny-snw").onclick=function(){ state.snowOn=!state.snowOn; this.classList.toggle("on",state.snowOn); };
  $("ny-snd").onclick=function(){ state.soundOn=!state.soundOn; this.classList.toggle("on",state.soundOn); this.textContent=state.soundOn?"🔊音":"🔇音"; if(state.soundOn) playSfx("chime"); };

  $("ny-nsg").onclick=function(){ state.songIdx=(state.songIdx+1)%SONGS.length; state.customSong=""; $("ny-snm").textContent=SONGS[state.songIdx]; addLog("在跨年点歌台切歌："+SONGS[state.songIdx]); toast("🎵 "+SONGS[state.songIdx]); };
  $("ny-dsg").onclick=function(){ state.showSongBar=!state.showSongBar; $("ny-sgb").classList.toggle("show",state.showSongBar); };
  $("ny-csgo").onclick=function(){ var v=$("ny-csin").value.trim(); if(!v)return; state.customSong=v; $("ny-snm").textContent="🎵 《"+v+"》（点给"+charName+"）"; state.showSongBar=false; $("ny-sgb").classList.remove("show"); addLog("在跨年午夜点歌台亲手点播《"+v+"》送给"+charName+"一起听"); bump(8,2,"前奏流淌出来时，"+charName+"微微偏头看你，眼底笑意柔软：“专门点给我听的？”"); toast("💿 已点播《"+v+"》！"); $("ny-csin").value=""; };

  function renderFwBar(){
    $("ny-fwb").innerHTML=FW_TYPES.map(function(f){return '<button class="ny-fwc '+(state.fwType===f.id?"active":"")+'" data-fw="'+f.id+'">'+f.name+'</button>';}).join("")+'<span style="color:var(--border);margin:0 2px;">|</span>'+FW_COLORS.map(function(c,i){return '<span class="ny-cd '+(state.fwColIdx===i?"active":"")+'" data-fc="'+i+'" style="background:'+c.css+';"></span>';}).join("");
    $("ny-fwb").querySelectorAll("[data-fw]").forEach(function(b){
      b.onclick=function(){
        var id=b.getAttribute("data-fw");
        if(id==="salvo"){salvo();addLog("点亮了一轮漫天烟花大秀");toast("🎆 大秀升空！");return;}
        state.fwType=id; var isSp=id==="sparkler";
        $("ny-stg").classList.toggle("spm",isSp); $("ny-stb").classList.toggle("show",id==="customtxt");
        $("ny-tip").textContent=isSp?"🪄 按住夜空滑动！手绘金色仙女棒":id==="customtxt"?"✍️ 下方输入任意字炸上夜空！":"👆 戳夜空放烟花 · 戳右上月亮有彩蛋";
        renderFwBar(); if(!isSp&&id!=="customtxt") spawnFW(W*0.5,H*0.33,id);
      };
    });
    $("ny-fwb").querySelectorAll("[data-fc]").forEach(function(d){ d.onclick=function(){ state.fwColIdx=parseInt(d.getAttribute("data-fc"),10); renderFwBar(); spawnFW(W*0.5,H*0.34,state.fwType==="sparkler"?"willow":state.fwType); }; });
  }
  $("ny-stgo").onclick=function(){ var v=$("ny-stin").value.trim()||"2027"; state.skyText=v; spawnTextFW(v,W*0.5,H*0.36); if(state.explodedTexts.indexOf(v)===-1) state.explodedTexts.push(v); addLog("在夜空发射定制文字烟花【"+v+"】！"); toast("🎆 已把【"+v+"】炸上夜空！"); };

  function renderScenes(){
    $("ny-scr").innerHTML=SCENES.map(function(sc,i){return '<button class="ny-pill '+(!state.customScene&&i===state.sceneIdx?"active":"")+'" data-sc="'+i+'">'+sc.name+'</button>';}).join("")+'<button class="ny-pill '+(state.customScene||state.showCustomLoc?"active":"")+'" id="ny-cltg">➕ 自定义地点</button>';
    $("ny-clb").classList.toggle("show",state.showCustomLoc);
    document.querySelectorAll("[data-sc]").forEach(function(b){
      b.onclick=function(){
        state.customScene=null; state.showCustomLoc=false; state.sceneIdx=parseInt(b.getAttribute("data-sc"),10); var sc=SCENES[state.sceneIdx];
        $("ny-stg").style.background=sc.bg; $("ny-loc").textContent=sc.meta; $("ny-era").textContent=sc.era;
        $("ny-cap").textContent=sc.cap; $("ny-cb").textContent=sc.hint; state.snowOn=sc.snow; $("ny-snw").classList.toggle("on",state.snowOn);
        renderScenes(); addLog("切换跨年场景至【"+sc.name+"】");
      };
    });
    $("ny-cltg").onclick=function(){ state.showCustomLoc=!state.showCustomLoc; renderScenes(); };
  }
  $("ny-cla").onclick=function(){
    var nm=$("ny-cln").value.trim(); if(!nm){toast("先输入你想去的地点呀～");return;}
    var tp=$("ny-clt").value.trim()||"星夜微凉";
    state.customScene={name:nm,meta:"✨ "+nm+" · "+tp}; state.showCustomLoc=false;
    $("ny-loc").textContent=state.customScene.meta; $("ny-era").textContent="自定义世界";
    $("ny-cap").textContent="此刻你们正身处【"+nm+"】，共赴 2026 最后一场夜色。";
    addLog("自由瞬移至自定义跨年地点：【"+nm+"（"+tp+"）】"); toast("✨ 已瞬移至："+nm); renderScenes();
  };

  function renderPokes(){
    $("ny-pkr").innerHTML=POKES.map(function(p,i){return '<button class="ny-pkc" data-pk2="'+i+'">'+p.t+'</button>';}).join("");
    $("ny-pkr").querySelectorAll("[data-pk2]").forEach(function(b){ b.onclick=function(){ var p=POKES[parseInt(b.getAttribute("data-pk2"),10)]; bump(7,2,p.hint); addLog(p.log); toast("✨ "+p.t.slice(2)); }; });
  }

  function genGroupRanks(hb, isUserSent){
    var pool=hb.total, r1=parseFloat((Math.random()*pool*0.42+2).toFixed(2)), r2=parseFloat((Math.random()*pool*0.35+0.8).toFixed(2)), r3=parseFloat((Math.random()*pool*0.22+0.01).toFixed(2)), r4=Math.max(0.01,parseFloat((pool-r1-r2-r3).toFixed(2)));
    var arr=isUserSent?[{who:charName,amt:r1,isHim:true},{who:PEERS[0],amt:r2},{who:PEERS[1],amt:r3},{who:PEERS[2],amt:r4}]:[{who:userName+"（你）",amt:r1,isMe:true},{who:charName,amt:r2,isHim:true},{who:PEERS[1],amt:r3},{who:PEERS[2],amt:r4}];
    arr.sort(function(a,b){return b.amt-a.amt;}); arr[0].tag="👑手气最佳"; arr[arr.length-1].tag="😭跨年非酋";
    hb.ranks=arr; if(!isUserSent){hb.myAmt=r1; state.wallet=parseFloat((state.wallet+r1).toFixed(2));}
  }
  function renderFortuneCard(f, isHim){
    var tied=state.treeTied.indexOf(f.no+(isHim?"_h":"_u"))!==-1;
    return '<div class="ny-fc '+(isHim?"him":"")+'"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;"><span class="ny-flv '+f.cls+'">'+f.no+' · '+f.lv+'</span><span style="font-size:9.8px;color:var(--muted);">'+(isHim?"替"+esc(charName)+"抽的签":esc(userName)+"的2027签")+'</span></div><div style="font-size:12.8px;font-weight:800;color:#fff8e7;margin-bottom:3px;">'+f.title+'</div><div style="font-size:11px;color:#e2e8f0;">'+f.text+'</div><div class="ny-yj"><div class="ny-yjb"><b style="color:#4ade80;">宜：</b>'+f.yi+'</div><div class="ny-yjb"><b style="color:#fb7185;">忌：</b>'+f.ji+'</div></div><div style="font-size:10.4px;color:#fde68a;margin-bottom:5px;">🍀 幸运物：'+f.lucky+'</div><div style="font-size:10.8px;color:#fff8e7;background:rgba(0,0,0,0.3);padding:5.5px 8px;border-radius:8px;margin-bottom:6px;">'+f.task+'</div><div style="display:flex;gap:6px;"><button class="ny-pill '+(tied?"active":"")+'" data-tie="'+(isHim?"him":"me")+'" style="flex:1;font-size:10.3px;">'+(tied?"🎀已挂祈福树✓":"🎀系上祈福树")+'</button><button class="ny-pill" data-burn="'+(isHim?"him":"me")+'" style="flex:1;font-size:10.3px;color:#fca5a5;">🔥烧签转运重抽</button></div></div>';
  }
  function stopTimingLoop(){ if(state.tRaf){cancelAnimationFrame(state.tRaf);state.tRaf=null;} state.tRunning=false; }
  function fmtMsClock(ms){ if(ms<60000){var s=Math.floor(ms/1000),r=Math.floor(ms%1000);return "23:59:"+pad(s)+"."+(r<10?"00":r<100?"0":"")+r;} var o=ms-60000,s2=Math.floor(o/1000),r2=Math.floor(o%1000); return "00:00:"+pad(s2)+"."+(r2<10?"00":r2<100?"0":"")+r2; }
  function initScratch(){
    var c=$("ny-scan"); if(!c) return;
    var rect=c.parentElement.getBoundingClientRect(); c.width=rect.width; c.height=rect.height;
    var g=c.getContext("2d"); if(state.scratched){g.clearRect(0,0,c.width,c.height);return;}
    var grd=g.createLinearGradient(0,0,c.width,c.height); grd.addColorStop(0,"#d6c7a9"); grd.addColorStop(0.5,"#b5a382"); grd.addColorStop(1,"#d6c7a9");
    g.fillStyle=grd; g.fillRect(0,0,c.width,c.height); g.fillStyle="#3f3321"; g.font="bold 12px sans-serif"; g.textAlign="center";
    g.fillText("🪙 手指来回涂抹刮开 · 2027 隐藏特权",c.width/2,c.height/2);
    var down=false, hits=0;
    function rub(e){ var r=c.getBoundingClientRect(), pt=(e.touches&&e.touches[0])?e.touches[0]:e; g.globalCompositeOperation="destination-out"; g.beginPath(); g.arc(pt.clientX-r.left,pt.clientY-r.top,18,0,Math.PI*2); g.fill(); hits++; if(hits>20&&!state.scratched){state.scratched=true;g.clearRect(0,0,c.width,c.height);playSfx("chime");addLog("刮开2027刮刮乐中奖：【"+state.prize.lv+"】"+state.prize.desc);toast("🎉 刮中："+state.prize.lv);} }
    c.onmousedown=function(e){down=true;rub(e);}; c.onmousemove=function(e){if(down)rub(e);}; window.addEventListener("mouseup",function(){down=false;});
    c.addEventListener("touchstart",function(e){e.preventDefault();down=true;rub(e);},{passive:false});
    c.addEventListener("touchmove",function(e){if(!down)return;e.preventDefault();rub(e);},{passive:false});
    c.addEventListener("touchend",function(){down=false;});
  }

  /* 7大模块渲染 */
  function renderTab(){
    if(state.tab!=="game") stopTimingLoop();
    var body=$("ny-tbd");

    if(state.tab==="wish"){
      var pool=FORTUNE_POOLS[state.poolKey];
      var wHtml=state.wishes.map(function(w){return '<div class="ny-wi"><span>🏮 '+esc(w.txt)+'</span><span style="font-size:10px;color:var(--gold);">'+(w.pub?"给TA看了":"🔒藏袖口")+'</span></div>';}).join("");
      var capHtml=state.capsules.map(function(cp){return '<div class="ny-wi" style="border-color:rgba(125,211,252,0.4);"><span>⏳ 胶囊[锁:'+esc(cp.pwd)+']：'+esc(cp.txt.slice(0,22))+'…</span><span style="font-size:10px;color:#7dd3fc;">明年启封</span></div>';}).join("");
      body.innerHTML =
        '<div class="ny-bell"><div><div style="font-weight:800;color:#fef08a;font-size:12px;">🔔 跨年祈福古钟（已撞 '+state.bellCnt+' 响）</div><div style="font-size:10.4px;color:#fde68a;opacity:.9;">一愿平安 · 二愿暴富 · 三愿岁岁常相见</div></div><button class="ny-gb" id="ny-blb" style="padding:7px 11px;">🔔 撞钟祈福</button></div>' +
        '<div class="ny-prow" style="margin-bottom:7px;">'+Object.keys(FORTUNE_POOLS).map(function(k){return '<button class="ny-pill '+(state.poolKey===k?"active":"")+'" data-pk="'+k+'">'+FORTUNE_POOLS[k].name+'</button>';}).join("")+'</div>' +
        '<div class="ny-shr"><div class="ny-tube" id="ny-tbic">🎋</div><div style="font-size:10.8px;color:#fde68a;font-weight:700;margin:2px 0 6px;">'+pool.name+'（4大签筒共24签）</div><div style="display:flex;gap:7px;"><button class="ny-gb" id="ny-dm" style="flex:1;padding:7.5px;">🎋 摇我的2027签</button><button class="ny-pill active" id="ny-dh" style="flex:1;padding:6.5px;">✨ 替'+esc(charName)+'抽一支</button></div></div>' +
        (state.myFortune?renderFortuneCard(state.myFortune,false):'') + (state.hisFortune?renderFortuneCard(state.hisFortune,true):'') +
        '<div style="margin-top:9px;padding-top:8px;border-top:1px dashed var(--border);"><div class="ny-shd" style="margin-bottom:5px;"><span class="ny-stitle">🏮 放飞孔明灯（可戳夜空灯护送）</span></div><div class="ny-prow" style="margin-bottom:5px;"><button class="ny-pill '+(state.wishPub?"active":"")+'" id="ny-wpb">👀给TA看</button><button class="ny-pill '+(!state.wishPub?"active":"")+'" id="ny-wsc">🤫藏袖口</button></div><div class="ny-ir" style="margin-top:0;"><input class="ny-in" id="ny-win" placeholder="写下 2027 心愿放飞夜空..." /><button class="ny-gb" id="ny-wbt">放飞</button></div>'+wHtml+'</div>' +
        '<div style="margin-top:9px;padding-top:8px;border-top:1px dashed var(--border);"><div class="ny-shd" style="margin-bottom:5px;"><span class="ny-stitle">⏳ 封存 2027 跨年时间胶囊</span></div><div class="ny-ir" style="margin-top:0;"><input class="ny-in" id="ny-cpt" placeholder="写给2027年末的一封悄悄话..." /><input class="ny-in" id="ny-cpp" style="flex:.4;" placeholder="密码" /><button class="ny-gb" id="ny-cpb">封存</button></div>'+capHtml+'</div>';
      $("ny-blb").onclick=function(){ strikeBell(); renderTab(); };
      body.querySelectorAll("[data-pk]").forEach(function(b){b.onclick=function(){state.poolKey=b.getAttribute("data-pk");renderTab();};});
      function doDraw(isHim){
        var ic=$("ny-tbic"); if(ic){ic.classList.remove("shk");void ic.offsetWidth;ic.classList.add("shk");}
        playSfx("chime");
        setTimeout(function(){
          var arr=FORTUNE_POOLS[state.poolKey].list, cur=isHim?state.hisFortune:state.myFortune, pick=arr[Math.floor(Math.random()*arr.length)];
          if(cur&&arr.length>1&&pick.no===cur.no) pick=arr[(arr.indexOf(pick)+1)%arr.length];
          if(isHim){state.hisFortune=pick;addLog("替"+charName+"抽中【"+pick.no+"·"+pick.lv+"】"+pick.title);toast("✨ 替TA抽中："+pick.lv);}
          else{state.myFortune=pick;addLog("摇出2027首签【"+pick.no+"·"+pick.lv+"】"+pick.title+"（"+pick.task+"）");toast("🎋 摇出："+pick.lv);}
          renderTab();
        },400);
      }
      $("ny-dm").onclick=function(){doDraw(false);}; $("ny-tbic").onclick=function(){doDraw(false);}; $("ny-dh").onclick=function(){doDraw(true);};
      body.querySelectorAll("[data-tie]").forEach(function(b){b.onclick=function(){var w=b.getAttribute("data-tie"),f=w==="him"?state.hisFortune:state.myFortune,k=f.no+(w==="him"?"_h":"_u");if(state.treeTied.indexOf(k)===-1){state.treeTied.push(k);addLog("将【"+f.no+"·"+f.lv+"】红签带系上祈福树");spawnFW(W*0.5,H*0.3,"heart");toast("🎀 已系祈福树！");renderTab();}};});
      body.querySelectorAll("[data-burn]").forEach(function(b){b.onclick=function(){state.burnedCnt++;addLog("扔进炭盆『🔥 烧签转运』重抽！");toast("🔥 晦气退散！重抽中…");doDraw(b.getAttribute("data-burn")==="him");};});
      $("ny-wpb").onclick=function(){state.wishPub=true;renderTab();}; $("ny-wsc").onclick=function(){state.wishPub=false;renderTab();};
      $("ny-wbt").onclick=function(){var v=$("ny-win").value.trim();if(!v)return;state.wishes.push({txt:v,pub:state.wishPub});spawnLantern(state.wishPub?v:"🔒秘密愿望");addLog("放飞孔明灯：「"+v+"」（"+(state.wishPub?"给TA看了":"藏袖口")+"）");toast("🏮 孔明灯已在夜空升空！");renderTab();};
      $("ny-cpb").onclick=function(){var t=$("ny-cpt").value.trim();if(!t)return;var p=$("ny-cpp").value.trim()||"2027";state.capsules.push({txt:t,pwd:p});addLog("封存 2027 时间胶囊（密码:"+p+"｜「"+t+"」）");playSfx("chime");toast("⏳ 胶囊已上锁封存！");renderTab();};
      return;
    }

    if(state.tab==="hongbao"){
      $("ny-hbd").style.display="none";
      var subHtml="";
      if(state.hbSub==="priv"){
        var begHtml=HIS_PRIV_HB.begHistory.map(function(b,i){return '<div style="margin-top:5px;padding:5.5px 8px;border-radius:8px;background:rgba(253,224,71,0.14);font-size:10.8px;color:#fef08a;text-align:left;">💰 第'+(i+1)+'次加码 +'+esc(CUR)+b.amt.toFixed(2)+'（你说：“'+esc(b.say)+'”）</div>';}).join("");
        var blindHtml=HIS_PRIV_HB.blindOpened?
          '<div style="margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(243,208,130,0.16);border:1px solid rgba(253,224,71,0.5);text-align:left;"><div style="font-weight:800;color:#fef08a;font-size:11.6px;">🎁 拆出神秘非现金压岁礼：'+esc(HIS_PRIV_HB.blindOpened.name)+'</div><div style="font-size:10.8px;color:#fff8e7;margin-top:2px;">'+esc(HIS_PRIV_HB.blindOpened.note)+'</div></div>':
          '<button class="ny-pill active" id="ny-obld" style="width:100%;margin-top:8px;padding:7px;">🎁 摸一摸红包夹层：拆开神秘非现金压岁盲盒！</button>';
        subHtml =
          '<div class="ny-phb"><div style="font-size:10.6px;color:#fde68a;">🏮 仅限 '+esc(userName)+' 领取 · 零点专属</div><div style="font-size:13.8px;font-weight:800;color:#fff;margin-top:2px;">'+esc(charName)+' 的 2027 压岁大红包</div>' +
          (!HIS_PRIV_HB.opened?'<div class="ny-oc" id="ny-oprv">開</div><div style="font-size:10.3px;color:#fecdd3;">点击烫金「開」字拆开</div>':
            '<div style="font-size:28px;font-weight:900;color:#fef08a;margin:6px 0 3px;">'+esc(CUR)+' '+HIS_PRIV_HB.amount.toFixed(2)+'</div><div style="font-size:11.2px;color:#fff8e7;background:rgba(0,0,0,0.28);padding:7px 9px;border-radius:9px;">'+esc(HIS_PRIV_HB.blessing)+'</div>'+blindHtml+begHtml +
            '<div class="ny-ir" style="margin-top:8px;"><input class="ny-in" id="ny-bgin" placeholder="自由输入撒娇/威胁话术讨加码..." /><button class="ny-gb" id="ny-bgbt">🙏 讨加码</button></div>')+'</div>';
      } else if(state.hbSub==="group"){
        var myGrpHtml=state.myGroupHbs.map(function(hb){return '<div class="ny-ghb" style="border-color:rgba(243,208,130,0.45);"><div style="font-size:10.6px;color:#fde68a;">💸 你豪气撒的 '+esc(CUR)+hb.total+' 拼手气包（「'+esc(hb.title)+'」）</div><div class="ny-rl">'+hb.ranks.map(function(r){return '<div class="ny-rr"><span style="color:'+(r.isHim?"#7dd3fc":"#cbd5e1")+';font-weight:'+(r.isHim?"700":"400")+';">'+esc(r.who)+' '+(r.tag||"")+'</span><b>'+esc(CUR)+r.amt.toFixed(2)+'</b></div>';}).join("")+'</div></div>';}).join("");
        subHtml =
          '<div class="ny-ghb" style="border:1px dashed rgba(243,208,130,0.4);"><div style="font-size:11px;font-weight:700;color:#fde68a;margin-bottom:5px;">💸 我也在跨年群撒一个拼手气大红包（看大家和TA疯抢！）</div><div class="ny-ir" style="margin-top:0;"><input class="ny-in" id="ny-mga" type="number" style="flex:.42;" value="200" /><input class="ny-in" id="ny-mgt" value="赏大家的2027暴富包" /><button class="ny-gb" id="ny-dgh">撒红包</button></div></div>'+myGrpHtml +
          GROUP_HBS.map(function(hb,idx){
            var rHtml=hb.opened?'<div class="ny-rl">'+hb.ranks.map(function(r){return '<div class="ny-rr"><span style="color:'+(r.isMe?"#fde047":r.isHim?"#7dd3fc":"#cbd5e1")+';font-weight:'+(r.isMe||r.isHim?"700":"400")+';">'+esc(r.who)+' '+(r.tag||"")+'</span><b>'+esc(CUR)+r.amt.toFixed(2)+'</b></div>';}).join("")+'</div>':'';
            return '<div class="ny-ghb"><div style="display:flex;justify-content:space-between;font-size:10.3px;color:var(--muted);"><span>💬 '+esc(hb.group)+'</span><span>'+esc(hb.sender)+'</span></div><div class="ny-hbb '+(hb.opened?"op":"")+'" data-ghb="'+idx+'"><div><div style="font-weight:700;font-size:11.6px;">🧧 '+esc(hb.title)+'</div><div style="font-size:10.2px;opacity:.9;">'+(hb.opened?("抢到 "+esc(CUR)+hb.myAmt.toFixed(2)+" · 总"+esc(CUR)+hb.total):(hb.type==="pwd"?("🗣️ 喊出「"+esc(hb.password)+"」领！"):("总额 "+esc(CUR)+hb.total+" · 点击速抢")))+'</div></div><b style="font-size:10.8px;margin-left:8px;">'+(hb.opened?"已领":"開抢")+'</b></div>'+rHtml+'</div>';
          }).join("");
      } else {
        var cv=HB_COVERS[state.diyCover];
        subHtml =
          '<div class="ny-dhb" style="background:'+cv.bg+';"><div style="font-size:24px;">'+cv.icon+'</div><div style="font-size:10.5px;color:#fde68a;">'+cv.name+'</div><div style="font-size:23px;font-weight:900;color:#fef08a;margin:2px 0;">'+esc(CUR)+' '+esc(state.diyAmt)+'</div><div style="font-size:11px;">“'+esc(state.diyNote)+'”</div>'+(state.diyIsPwd?'<div style="margin-top:4px;font-size:10.2px;color:#fde047;">🗣️ 领取口令：「'+esc(state.diyPwd)+'」</div>':'')+'</div>' +
          '<div class="ny-prow" style="margin-bottom:5px;">'+HB_COVERS.map(function(c,i){return '<button class="ny-pill '+(i===state.diyCover?"active":"")+'" data-cv="'+i+'" style="font-size:10.2px;">'+c.name+'</button>';}).join("")+'</div>' +
          '<div class="ny-prow" style="margin-bottom:4px;">'+["6.66","52.00","520.00","1314.00","2027.00"].map(function(a){return '<button class="ny-pill '+(state.diyAmt===a?"active":"")+'" data-amt="'+a+'" style="font-size:10.2px;">'+esc(CUR)+a+'</button>';}).join("")+'</div>' +
          '<div class="ny-ir" style="margin-top:4px;"><input class="ny-in" id="ny-dai" style="flex:.46;" placeholder="任意金额" value="'+esc(state.diyAmt)+'" /><input class="ny-in" id="ny-dni" placeholder="祝福语..." value="'+esc(state.diyNote)+'" /></div>' +
          '<div style="margin-top:6px;"><button class="ny-pill '+(state.diyIsPwd?"active":"")+'" id="ny-tpw" style="font-size:10.3px;">'+(state.diyIsPwd?"✅ 已设为口令红包":"⬜ 设为口令红包(逼TA念口令)")+'</button></div>' +
          (state.diyIsPwd?'<div class="ny-ir" style="margin-top:5px;"><input class="ny-in" id="ny-dpi" placeholder="输入必须念出的口令..." value="'+esc(state.diyPwd)+'" /></div>':'') +
          '<button class="ny-rbtn" id="ny-sdh" style="width:100%;margin-top:8px;">🧧 塞给 '+esc(charName)+' 这个定制红包！</button>' +
          state.sentHbs.map(function(sh){return '<div class="ny-wi"><span>🧧 ['+sh.cover+'] '+esc(CUR)+sh.amt+(sh.pwd?' (口令:'+esc(sh.pwd)+')':'')+'</span><span style="color:#4ade80;">✓已送</span></div>';}).join("");
      }

      body.innerHTML =
        '<div class="ny-wb"><div><div style="font-size:10px;opacity:.9;">💰 2027 跨年红包小金库</div><div class="ny-wa">'+esc(CUR)+' '+state.wallet.toFixed(2)+'</div></div><div style="text-align:right;font-size:10.2px;"><div>已收 '+((HIS_PRIV_HB.opened?1:0)+HIS_PRIV_HB.begHistory.length+GROUP_HBS.filter(function(x){return x.opened;}).length)+' 个</div><div>已发 '+(state.sentHbs.length+state.myGroupHbs.length)+' 个</div></div></div>' +
        '<div class="ny-prow" style="margin-bottom:8px;"><button class="ny-pill '+(state.hbSub==="priv"?"active":"")+'" data-hbs="priv">💝 他的私包&盲盒</button><button class="ny-pill '+(state.hbSub==="group"?"active":"")+'" data-hbs="group">🔥 群红包大战</button><button class="ny-pill '+(state.hbSub==="diy"?"active":"")+'" data-hbs="diy">✍️ 给TA包红包</button></div>' + subHtml;

      body.querySelectorAll("[data-hbs]").forEach(function(b){b.onclick=function(){state.hbSub=b.getAttribute("data-hbs");renderTab();};});
      if($("ny-oprv")) $("ny-oprv").onclick=function(){HIS_PRIV_HB.opened=true;state.wallet=parseFloat((state.wallet+HIS_PRIV_HB.amount).toFixed(2));playSfx("chime");salvo();addLog("拆开"+charName+"的2027零点压岁包，拆出 "+CUR+HIS_PRIV_HB.amount.toFixed(2)+"！");toast("🧧 拆出 "+CUR+HIS_PRIV_HB.amount.toFixed(2)+"！");renderTab();};
      if($("ny-obld")) $("ny-obld").onclick=function(){HIS_PRIV_HB.blindOpened=BLIND_GIFTS[Math.floor(Math.random()*BLIND_GIFTS.length)];playSfx("chime");popConfetti();addLog("摸出红包夹层里的神秘非现金压岁礼：【"+HIS_PRIV_HB.blindOpened.name+"】（卡片："+HIS_PRIV_HB.blindOpened.note+"）");toast("🎁 哇！夹层藏着："+HIS_PRIV_HB.blindOpened.name);renderTab();};
      if($("ny-bgbt")) $("ny-bgbt").onclick=function(){var say=$("ny-bgin").value.trim()||"伸手撒娇讨压岁钱", luck=[520,666.66,888,1314,202.7][Math.floor(Math.random()*5)]; HIS_PRIV_HB.begHistory.push({amt:luck,say:say}); state.wallet=parseFloat((state.wallet+luck).toFixed(2)); playSfx("chime"); bump(10,3,"听见你说着「"+say+"」讨压岁钱，"+charName+"低笑着又给你转来 "+CUR+luck.toFixed(2)+"。"); addLog("对"+charName+"说着「"+say+"」讨加码压岁钱，成功进账 "+CUR+luck.toFixed(2)+"！"); toast("💰 +"+CUR+luck.toFixed(2)); renderTab();};
      if($("ny-dgh")) $("ny-dgh").onclick=function(){var amt=Math.max(1,parseFloat($("ny-mga").value)||200), title=$("ny-mgt").value.trim()||"新年暴富"; var nhb={total:amt,title:title,ranks:[]}; genGroupRanks(nhb,true); state.myGroupHbs.unshift(nhb); var himR=nhb.ranks.filter(function(r){return r.isHim;})[0]; playSfx("chime"); addLog("在跨年群豪气撒了 "+CUR+amt+" 红包，"+charName+"抢到 "+CUR+himR.amt.toFixed(2)+(himR.tag?"("+himR.tag+")":"")); toast("💸 "+charName+"抢到 "+CUR+himR.amt.toFixed(2)); renderTab();};
      body.querySelectorAll("[data-ghb]").forEach(function(el){el.onclick=function(){var hb=GROUP_HBS[parseInt(el.getAttribute("data-ghb"),10)];if(hb.opened)return;hb.opened=true;genGroupRanks(hb,false);playSfx("chime");addLog("抢了"+hb.sender+"的群红包"+(hb.type==="pwd"?"（喊口令「"+hb.password+"」）":"")+"，进账 "+CUR+hb.myAmt.toFixed(2));toast("🧧 抢到 "+CUR+hb.myAmt.toFixed(2));renderTab();};});
      body.querySelectorAll("[data-cv]").forEach(function(b){b.onclick=function(){state.diyCover=parseInt(b.getAttribute("data-cv"),10);renderTab();};});
      body.querySelectorAll("[data-amt]").forEach(function(b){b.onclick=function(){state.diyAmt=b.getAttribute("data-amt");renderTab();};});
      if($("ny-dai")) $("ny-dai").oninput=function(){state.diyAmt=this.value;};
      if($("ny-dni")) $("ny-dni").oninput=function(){state.diyNote=this.value;};
      if($("ny-dpi")) $("ny-dpi").oninput=function(){state.diyPwd=this.value;};
      if($("ny-tpw")) $("ny-tpw").onclick=function(){state.diyIsPwd=!state.diyIsPwd;renderTab();};
      if($("ny-sdh")) $("ny-sdh").onclick=function(){var cv=HB_COVERS[state.diyCover], rec={cover:cv.name,amt:state.diyAmt||"520",note:state.diyNote||"新年快乐",pwd:state.diyIsPwd?(state.diyPwd||"最喜欢你"):""}; state.sentHbs.push(rec); playSfx("chime"); addLog("给"+charName+"包了【"+rec.cover+"】"+CUR+rec.amt+" 红包（祝福：「"+rec.note+"」"+(rec.pwd?"｜口令：「"+rec.pwd+"」":"")+"）"); toast("🧧 已塞给"+charName+"！"); renderTab();};
      return;
    }

    if(state.tab==="act"){
      var acts=ACT_GROUPS[state.actGroup], locShow=state.customScene?state.customScene.name:SCENES[state.sceneIdx].name;
      var albHtml=state.album.length?'<div style="margin-top:9px;padding-top:8px;border-top:1px dashed var(--border);"><div class="ny-shd" style="margin-bottom:3px;"><span class="ny-stitle">📸 2026→2027 跨年拍立得相册（共 '+state.album.length+' 张）</span></div><div class="ny-alb">'+state.album.map(function(ph,idx){return '<div class="ny-pol"><div class="ny-pi" style="filter:'+FILTERS[ph.fl].css+';background:radial-gradient(circle at 75% 25%,rgba(255,205,112,0.55),transparent 46%),radial-gradient(circle at 25% 30%,rgba(255,94,126,0.45),transparent 45%),linear-gradient(160deg,#0b132b,#1e2948);"><div style="font-size:9.5px;opacity:.85;">No.'+(idx+1)+' · '+esc(ph.loc)+'</div><div style="font-size:11px;font-weight:700;">✨ 漫天烟花下，'+esc(charName)+'偏头看你的逆光侧影</div></div><div style="margin-top:6px;font-size:10.5px;font-weight:700;color:#334155;">'+esc(ph.cap)+'</div></div>';}).join("")+'</div></div>':'';
      body.innerHTML =
        '<div class="ny-prow" style="margin-bottom:7px;"><button class="ny-pill '+(state.actGroup==="warm"?"active":"")+'" data-ag="warm">🧣温暖贴贴</button><button class="ny-pill '+(state.actGroup==="spicy"?"active":"")+'" data-ag="spicy">💋心动微醺</button><button class="ny-pill '+(state.actGroup==="fun"?"active":"")+'" data-ag="fun">🤡跨年整活</button></div>' +
        '<div class="ny-ag">'+acts.map(function(a,i){return '<button class="ny-ab '+(a.special?"sp":"")+'" data-act="'+i+'"><span style="font-size:11.2px;font-weight:600;display:block;color:#fff;">'+a.t+'</span><span style="font-size:9.8px;color:var(--muted);display:block;margin-top:2px;">'+a.d+'</span></button>';}).join("")+'</div>' +
        '<div class="ny-ir"><input class="ny-in" id="ny-whi" placeholder="自由输入任意跨年动作或贴耳悄悄话..." /><button class="ny-gb" id="ny-whb">立即执行</button></div>' +
        '<div style="margin-top:9px;padding:8px 9px;border-radius:10px;background:rgba(255,255,255,0.035);border:1px solid rgba(243,208,130,0.25);"><div class="ny-shd" style="margin-bottom:5px;"><span class="ny-stitle">📷 现拍一张拍立得（可连拍存相册！）</span></div><div class="ny-prow" style="margin-bottom:5px;">'+FILTERS.map(function(fl,i){return '<button class="ny-pill '+(i===state.polFilter?"active":"")+'" data-pf="'+i+'" style="font-size:10px;padding:3px 6.5px;">'+fl.name+'</button>';}).join("")+'</div><div class="ny-ir" style="margin-top:0;"><input class="ny-in" id="ny-pli" placeholder="拍立得底部手写配文..." value="'+esc(state.polCap)+'" /><button class="ny-gb" id="ny-snp">📸 咔嚓连拍</button></div></div>'+albHtml;
      body.querySelectorAll("[data-ag]").forEach(function(b){b.onclick=function(){state.actGroup=b.getAttribute("data-ag");renderTab();};});
      body.querySelectorAll("[data-pf]").forEach(function(b){b.onclick=function(){state.polFilter=parseInt(b.getAttribute("data-pf"),10);renderTab();};});
      $("ny-pli").oninput=function(){state.polCap=this.value;};
      $("ny-snp").onclick=function(){var cap=$("ny-pli").value.trim()||"2026最后一张烟花合照"; state.album.unshift({loc:locShow,fl:state.polFilter,cap:cap}); playSfx("chime"); addLog("咔嚓拍下第 "+state.album.length+" 张拍立得（"+FILTERS[state.polFilter].name+"｜配文：「"+cap+"」）"); toast("📸 已存相册！（共"+state.album.length+"张）"); renderTab();};
      body.querySelectorAll("[data-act]").forEach(function(b){b.onclick=function(){var a=acts[parseInt(b.getAttribute("data-act"),10)];bump(a.w,a.tp,a.hint);addLog(a.log);if(a.special){salvo();popConfetti();}if(a.spark){state.fwType="sparkler";$("ny-stg").classList.add("spm");renderFwBar();}toast("✨ "+a.t.slice(2));};});
      $("ny-whb").onclick=function(){var v=$("ny-whi").value.trim();if(!v)return;bump(10,3,"烟花光影落进"+charName+"眼底，自然接住了你这一瞬的亲近。");addLog("自由触发跨年互动：「"+v+"」");spawnFW(W*0.5,H*0.3,"heart");toast("✨ 已记入回执！");$("ny-whi").value="";};
      return;
    }

    if(state.tab==="bar"){
      var bs=DRINK_BASES[state.drinkBase], ad=DRINK_ADDS[state.drinkAdd];
      var dName=state.customDrinkName.trim()?("《"+state.customDrinkName.trim()+"》"):("《"+ad.slice(2)+"·"+bs.name.slice(2)+"》");
      var gHtml=state.giftStep===0?'<div style="font-size:32px;">🎁</div><div style="font-weight:700;color:#fff8e7;">'+esc(charName)+' 藏在背后的跨年礼盒</div><div style="font-size:10.8px;color:#fda4af;">👆 点第 1 下：抽开丝带</div>':
                state.giftStep===1?'<div style="font-size:32px;">🎀</div><div style="font-weight:700;color:#fde68a;">丝带滑落，盒盖松动…</div><div style="font-size:10.8px;color:#fda4af;">👆 点第 2 下：掀开盒盖！</div>':
                '<div style="font-size:20px;">✨🎁✨</div><div style="font-weight:800;color:#fde68a;font-size:12px;margin:3px 0;">拆出：'+esc(state.giftItem.name)+'</div><div style="font-size:10.8px;color:#fff8e7;">💌 '+esc(state.giftItem.card)+'</div>';
      body.innerHTML =
        '<div style="padding:9px;border-radius:11px;background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.28);margin-bottom:9px;"><div class="ny-shd" style="margin-bottom:5px;"><span class="ny-stitle">🍢 跨年暖手夜宵摊</span><span class="ny-ssub">热气腾腾</span></div><div class="ny-prow" style="margin-bottom:5px;">'+SNACKS.map(function(sn,i){return '<button class="ny-pill '+(!state.customSnack&&i===state.snackIdx?"active":"")+'" data-sn="'+i+'" style="font-size:10.2px;">'+sn+'</button>';}).join("")+'</div><div class="ny-ir" style="margin-top:4px;"><input class="ny-in" id="ny-csn" placeholder="或输你想吃的夜宵..." value="'+esc(state.customSnack)+'" /><button class="ny-gb" id="ny-fsn">喂TA第一口</button><button class="ny-pill active" id="ny-ssn" style="padding:4px 7px;font-size:10.3px;">抢最后一口</button></div></div>' +
        '<div class="ny-dp"><div class="ny-cup"><div class="ny-liq" style="background:'+bs.col+';"></div></div><div style="flex:1;"><div style="font-weight:700;color:#fff8e7;font-size:11.8px;">'+esc(dName)+'</div><div style="font-size:10px;color:var(--muted);margin:2px 0 5px;">微醺 +'+bs.deg+'%</div><div style="display:flex;gap:5px;flex-wrap:wrap;"><button class="ny-gb" id="ny-svh" style="padding:4px 7.5px;font-size:10.4px;">🥂递TA</button><button class="ny-pill active" id="ny-shc" style="padding:3.5px 7px;font-size:10.4px;">🍷共饮</button><button class="ny-pill" id="ny-lpf" style="padding:3.5px 7px;font-size:10.4px;border-color:#ff5e7e;color:#fecdd3;">💋唇渡喂酒</button></div></div></div>' +
        '<div class="ny-prow" style="margin-bottom:4px;">'+DRINK_BASES.map(function(b,i){return '<button class="ny-pill '+(i===state.drinkBase?"active":"")+'" data-db="'+i+'" style="font-size:10px;">'+b.name+'</button>';}).join("")+'</div>' +
        '<div class="ny-prow" style="margin-bottom:4px;">'+DRINK_ADDS.map(function(a,i){return '<button class="ny-pill '+(i===state.drinkAdd?"active":"")+'" data-da="'+i+'" style="font-size:10px;">'+a+'</button>';}).join("")+'</div>' +
        '<div class="ny-ir" style="margin:4px 0 8px;"><input class="ny-in" id="ny-cdi" placeholder="自创酒名(选填)..." value="'+esc(state.customDrinkName)+'" /></div>' +
        '<div class="ny-gst" id="ny-gbx">'+gHtml+'</div>' +
        '<div class="ny-ir"><input class="ny-in" id="ny-mgi" placeholder="包装一份跨年回礼塞给TA..." value="'+esc(state.myGiftTxt)+'" /><button class="ny-gb" id="ny-mgb">送给TA</button></div>';
      body.querySelectorAll("[data-sn]").forEach(function(b){b.onclick=function(){state.customSnack="";state.snackIdx=parseInt(b.getAttribute("data-sn"),10);renderTab();};});
      $("ny-csn").oninput=function(){state.customSnack=this.value;};
      $("ny-fsn").onclick=function(){var s=state.customSnack.trim()||SNACKS[state.snackIdx];bump(7,1,charName+"顺着你的手咬下第一口热乎乎的"+s+"。");addLog("买了【"+s+"】吹凉后亲手喂了"+charName+"第一口");toast("🍢 已投喂TA第一口！");};
      $("ny-ssn").onclick=function(){var s=state.customSnack.trim()||SNACKS[state.snackIdx];bump(8,2,"你坏笑着截胡叼走最后一口"+s+"，"+charName+"无奈伸手拭去你唇角碎屑。");addLog("抢走了"+charName+"手里的最后一口【"+s+"】");toast("😆 成功抢走最后一口！");};
      body.querySelectorAll("[data-db]").forEach(function(b){b.onclick=function(){state.drinkBase=parseInt(b.getAttribute("data-db"),10);renderTab();};});
      body.querySelectorAll("[data-da]").forEach(function(b){b.onclick=function(){state.drinkAdd=parseInt(b.getAttribute("data-da"),10);renderTab();};});
      $("ny-cdi").oninput=function(){state.customDrinkName=this.value;};
      $("ny-svh").onclick=function(){state.drinkLog=dName;bump(8,bs.deg,charName+"喝下你调的"+dName+"，眼尾很快染上微醺暖色。");addLog("调制了"+dName+"递给"+charName+"喝下");toast("🥂 已递给TA喝");};
      $("ny-shc").onclick=function(){state.drinkLog=dName;bump(13,bs.deg+5,"你就着"+charName+"刚碰过的杯沿共饮，气氛迅速升温。");addLog("调了"+dName+"与"+charName+"同杯共饮");toast("🍷 同杯共饮！");};
      $("ny-lpf").onclick=function(){state.drinkLog=dName+"（唇渡喂酒）";bump(18,bs.deg+10,"清甜酒液顺着相贴唇瓣渡过去，"+charName+"扣住你后脑彻底加深了这个带着酒香的吻。");addLog("含了一口"+dName+"，凑近以吻唇渡喂给了"+charName+"！");toast("💋 高能！唇渡喂酒！");};
      $("ny-gbx").onclick=function(){if(state.giftStep>=2)return;state.giftStep++;playSfx("chime");if(state.giftStep===2){salvo();popConfetti();addLog("亲手拆开"+charName+"的跨年礼盒：【"+state.giftItem.name+"】");toast("✨ 礼盒已拆封！");}renderTab();};
      $("ny-mgb").onclick=function(){var v=$("ny-mgi").value.trim();if(!v)return;state.myGiftTxt=v;addLog("把亲手准备的跨年回礼塞进"+charName+"怀里：「"+v+"」");toast("🎁 回礼已送出！");};
      return;
    }

    if(state.tab==="game"){
      body.innerHTML =
        '<div class="ny-dbx"><div style="font-size:11.5px;font-weight:700;color:#e9d5ff;">🎲 跨年酒桌骰子比大小（输了认罚！）</div><div class="ny-dr"><div><div style="font-size:10px;color:var(--muted);">'+esc(userName)+'</div><span>'+DICE_FACES[state.myDice-1]+'</span></div><div style="font-size:13px;color:var(--gold);font-weight:800;">VS</div><div><div style="font-size:10px;color:var(--muted);">'+esc(charName)+'</div><span>'+DICE_FACES[state.hisDice-1]+'</span></div></div><button class="ny-gb" id="ny-rdc" style="width:100%;padding:7.5px;">🎲 摇骰子和'+esc(charName)+'决胜负！</button>'+(state.diceRes?'<div style="margin-top:6px;font-size:11px;color:#fde68a;">'+esc(state.diceRes)+'</div>':'')+'</div>' +
        '<div class="ny-tbx"><div style="font-size:11.2px;font-weight:700;color:#7dd3fc;">⏱️ 00:00.000 零点卡点挑战</div><div class="ny-trd" id="ny-trd">'+fmtMsClock(state.tVal)+'</div><button class="ny-tbt '+(state.tRunning?"stop":"")+'" id="ny-tbt">'+(state.tRunning?"🛑 就在零点按停！":"▶ 开始零点卡点")+'</button>'+(state.tResText?'<div style="margin-top:5px;font-size:10.8px;color:#fde68a;">'+esc(state.tResText)+'</div>':'')+'</div>' +
        '<div class="ny-shd" style="margin-bottom:4px;"><span class="ny-stitle">🪙 2027 刮刮乐（可自写秘密奖品！）</span><button class="ny-pill" id="ny-nsc" style="padding:3px 7px;font-size:10px;">🔄换卡</button></div>' +
        '<div class="ny-scw"><div class="ny-scp"><div style="font-size:12.8px;font-weight:800;color:#fde68a;">🎉 '+esc(state.prize.lv)+'</div><div style="font-size:10.6px;color:#ffe4e6;">'+esc(state.prize.desc)+'</div></div><canvas id="ny-scan"></canvas></div>' +
        '<div class="ny-ir" style="margin:0 0 9px;"><input class="ny-in" id="ny-csi" placeholder="自写一条刮刮乐特权涂上涂层..." /><button class="ny-gb" id="ny-csb">做成新卡</button></div>' +
        '<div class="ny-shd" style="margin:6px 0 5px;"><span class="ny-stitle">💬 岁末真心话拷问</span><button class="ny-pill active" id="ny-nqa" style="padding:3px 8px;font-size:10px;">🎲换一题</button></div>' +
        '<div style="padding:8px 10px;border-radius:10px;background:rgba(255,94,126,0.1);border:1px solid rgba(255,94,126,0.3);"><div style="font-size:11.3px;color:#fff8e7;margin-bottom:6px;">'+esc(state.curTruth)+'</div><button class="ny-gb" id="ny-aqa" style="width:100%;padding:6px;">💬 就问他这题！</button></div>' +
        '<div class="ny-ir"><input class="ny-in" id="ny-cqi" placeholder="或自由出一条岁末终极拷问抛给TA..." /><button class="ny-gb" id="ny-cqb">抛给他</button></div>';
      setTimeout(initScratch,30);
      $("ny-rdc").onclick=function(){
        state.myDice=1+Math.floor(Math.random()*6); state.hisDice=1+Math.floor(Math.random()*6); playSfx("chime");
        if(state.myDice>state.hisDice){state.diceRes="🏆 你摇出 "+state.myDice+" 点大胜 "+state.hisDice+" 点！罚"+charName+"喝一口酒或立刻满足你一个小要求！";bump(8,6);}
        else if(state.myDice<state.hisDice){state.diceRes="😈 哎呀！你摇出 "+state.myDice+" 点输给 "+state.hisDice+" 点！"+charName+"笑着俯身来讨惩罚了！";bump(10,4);}
        else{state.diceRes="✨ 同点数 "+state.myDice+"！心有灵犀，两人一起喝交杯酒！";bump(9,5);}
        addLog("和"+charName+"玩跨年摇骰子比大小："+state.diceRes); renderTab();
      };
      $("ny-tbt").onclick=function(){
        if(!state.tRunning){
          state.tRunning=true; state.tStart=performance.now(); state.tResText=""; this.textContent="🛑 就在零点按停！"; this.classList.add("stop");
          function step(){ if(!state.tRunning)return; state.tVal=55000+(performance.now()-state.tStart); var el=$("ny-trd"); if(el)el.textContent=fmtMsClock(state.tVal); if(state.tVal>=63000){stopTimingLoop();state.tResText="😅 超时错过零点，被罚喝一口！";renderTab();return;} state.tRaf=requestAnimationFrame(step); }
          state.tRaf=requestAnimationFrame(step);
        } else {
          stopTimingLoop(); var diff=Math.abs(state.tVal-60000), ds=(diff/1000).toFixed(3);
          state.tResText=diff<=150?("👑 神级卡点！误差 "+ds+" 秒，赢得宠溺特权！"):((state.tVal<60000?"😆 抢跑 ":"😆 慢了 ")+ds+" 秒，认罚！");
          if(diff<=150){playSfx("chime");salvo();popConfetti();}
          addLog("玩零点卡点挑战："+state.tResText); renderTab();
        }
      };
      $("ny-nsc").onclick=function(){state.prize=SCRATCH_PRIZES[Math.floor(Math.random()*SCRATCH_PRIZES.length)];state.scratched=false;renderTab();};
      $("ny-csb").onclick=function(){var v=$("ny-csi").value.trim();if(!v)return;state.prize={lv:"✨ 自定义专属刮刮卡",desc:v};state.scratched=false;toast("🪙 已制作专属刮刮卡！");renderTab();};
      $("ny-nqa").onclick=function(){state.curTruth=TRUTH_POOL[Math.floor(Math.random()*TRUTH_POOL.length)];renderTab();};
      $("ny-aqa").onclick=function(){addLog("当面问了"+charName+"：「"+state.curTruth+"」");toast("🎲 已写入回执！");};
      $("ny-cqb").onclick=function(){var v=$("ny-cqi").value.trim();if(!v)return;addLog("向"+charName+"抛出专属岁末拷问：「"+v+"」");toast("💬 已抛给TA！");$("ny-cqi").value="";};
      return;
    }

    if(state.tab==="ticket"){
      var rows=state.ticketList.map(function(it){return '<div class="ny-tkr"><span>'+esc(it.k)+'</span><b>'+esc(it.v)+'</b></div>';}).join("");
      body.innerHTML =
        '<div class="ny-tk"><div class="ny-tkh"><div style="font-weight:800;font-size:12.8px;">2026 年度共同记忆小票</div><div style="font-size:9.8px;color:#64748b;">RECEIPT #2026-1231 · '+esc(userName)+' × '+esc(charName)+'</div></div>'+rows+'<div style="text-align:center;margin-top:7px;">'+(state.stampIdx>=0?'<span class="ny-stp">'+STAMPS[state.stampIdx]+'</span>':'<span style="font-size:10.3px;color:#94a3b8;">👇 选红章封存 2026</span>')+'</div></div>' +
        '<div class="ny-prow" style="margin-top:7px;">'+STAMPS.map(function(st,i){return '<button class="ny-pill '+(i===state.stampIdx?"active":"")+'" data-st="'+i+'" style="font-size:10px;">🔴 '+st+'</button>';}).join("")+'</div>' +
        '<div class="ny-ir"><input class="ny-in" id="ny-mk" style="flex:.58;" placeholder="标题" /><input class="ny-in" id="ny-mv" placeholder="增印一条2026真实回忆..." /><button class="ny-gb" id="ny-ma">印上</button></div>' +
        '<div class="ny-awc"><div style="font-size:11px;letter-spacing:2px;font-weight:800;color:#92400e;">★ 2026 年度荣誉奖状 ★</div><div style="font-size:15px;font-weight:900;margin:4px 0;color:#78350f;">'+esc(state.awardTitle)+'</div><div style="font-size:11px;color:#78350f;">兹授予 <b>'+esc(charName)+'</b>：感谢你在 2026 年的偏爱与陪伴，特发此证，2027 再接再厉！</div><div style="margin-top:7px;">'+(state.awardGiven?'<span class="ny-stp" style="margin-top:0;">✓ 已郑重颁发给TA</span>':'<button class="ny-gb" id="ny-gaw" style="padding:6px 14px;">🏅 盖章颁发给'+esc(charName)+'</button>')+'</div></div>' +
        '<div class="ny-prow" style="margin-top:7px;">'+AWARDS.map(function(aw){return '<button class="ny-pill '+(state.awardTitle===aw?"active":"")+'" data-aw="'+esc(aw)+'" style="font-size:10px;">'+esc(aw)+'</button>';}).join("")+'</div>' +
        '<div class="ny-ir"><input class="ny-in" id="ny-cai" placeholder="或自定义搞怪/深情奖项颁给TA..." /><button class="ny-gb" id="ny-cab">换奖名</button></div>';
      body.querySelectorAll("[data-st]").forEach(function(b){b.onclick=function(){state.stampIdx=parseInt(b.getAttribute("data-st"),10);addLog("在2026小票盖章：【"+STAMPS[state.stampIdx]+"】");playSfx("chime");renderTab();};});
      $("ny-ma").onclick=function(){var k=$("ny-mk").value.trim()||"★回忆",v=$("ny-mv").value.trim();if(!v)return;state.ticketList.push({k:k,v:v});addLog("在2026小票增印：【"+k+" — "+v+"】");renderTab();};
      body.querySelectorAll("[data-aw]").forEach(function(b){b.onclick=function(){state.awardTitle=b.getAttribute("data-aw");state.awardGiven=false;renderTab();};});
      $("ny-cab").onclick=function(){var v=$("ny-cai").value.trim();if(!v)return;state.awardTitle="🏆 "+v;state.awardGiven=false;renderTab();};
      if($("ny-gaw")) $("ny-gaw").onclick=function(){state.awardGiven=true;playSfx("chime");popConfetti();addLog("一本正经给"+charName+"颁发了带红章的《"+state.awardTitle+"》奖状！");toast("🏆 奖状已颁发！");renderTab();};
      return;
    }

    if(state.tab==="phone"){
      $("ny-pd").style.display="none"; var unl=state.isNY||state.peeked, callT=pad(Math.floor(state.callSec/60))+":"+pad(state.callSec%60);
      body.innerHTML =
        '<div class="ny-cbx"><div><div style="font-weight:800;font-size:11.8px;color:#a7f3d0;">📞 跨年零点语音连麦（'+(state.callOn?("通话中 "+callT):"未拨通")+'）</div><div style="font-size:10.3px;color:#d1fae5;">'+(state.callOn?(state.callNote||"听筒里传来低沉呼吸与远处烟花闷响…"):"异地/分房时也能一起听零点倒数")+'</div></div><div style="display:flex;gap:4px;">'+(state.callOn?'<button class="ny-pill active" id="ny-cbr" style="font-size:10px;">🤫听呼吸</button><button class="ny-pill" id="ny-ced" style="font-size:10px;color:#fda4af;">挂断</button>':'<button class="ny-gb" id="ny-cst" style="padding:6px 10px;">📞 拨打连麦</button>')+'</div></div>' +
        '<div class="ny-mc pin"><div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:4px;"><b style="color:#f3d082;">📌 '+esc(charName)+' · 00:00:00 定时语音</b><span style="color:#fda4af;">'+(unl?"已解锁":"⏳零点送达")+'</span></div>' +
        '<div class="ny-vb" id="ny-vbr"><span>🎙️ '+(unl?(state.voicePlayed?"正在播放 "+esc(state.hisVoiceDur)+" 零点语音…":"点击播放 "+esc(charName)+" 录好的 "+esc(state.hisVoiceDur)+" 零点语音"):"🔒 零点定时语音 ("+esc(state.hisVoiceDur)+")")+'</span><span>▶</span></div>' +
        '<div style="font-size:11.2px;color:#fff8e7;margin-top:5px;" class="'+(unl?"":"ny-bl")+'">'+esc(state.hisVoiceTxt)+'</div>' +
        (!unl?'<button class="ny-pill active" id="ny-pkb" style="margin-top:6px;width:100%;">👀 提前偷听这条零点定时语音</button>':
          (state.replyMsg?'<div style="margin-top:5px;padding:5px 8px;border-radius:8px;background:rgba(243,208,130,0.14);font-size:10.8px;color:#fde68a;">↪ 你已回复：「'+esc(state.replyMsg)+'」</div>':
            '<div class="ny-ir" style="margin-top:6px;"><input class="ny-in" id="ny-rpi" placeholder="回TA一句 2027 第一条消息..." /><button class="ny-gb" id="ny-rpb">发送</button></div>'))+'</div>' +
        '<div class="ny-mc"><div style="font-size:11px;font-weight:700;color:#fff8e7;margin-bottom:4px;">💬 跨年吃瓜群实时聊天</div><div class="ny-clg">'+state.grpChats.map(function(c){return '<div><b style="color:'+(c.me?"#fde047":c.him?"#7dd3fc":"#fda4af")+';">'+esc(c.u)+'：</b><span style="color:#e2e8f0;">'+esc(c.t)+'</span></div>';}).join("")+'</div><div class="ny-ir" style="margin-top:4px;"><input class="ny-in" id="ny-gci" placeholder="在跨年群发祝福或晒恩爱..." /><button class="ny-gb" id="ny-gcb">发群里</button></div></div>' +
        '<div class="ny-mc"><div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:5px;"><b>📸 发 2027 第一条朋友圈</b><span style="color:var(--gold);">'+state.momentVis+'</span></div><div class="ny-prow" style="margin-bottom:5px;">'+["公开","仅TA可见","屏蔽长辈"].map(function(v){return '<button class="ny-pill '+(state.momentVis===v?"active":"")+'" data-mv="'+v+'" style="font-size:10px;padding:3px 6.5px;">'+v+'</button>';}).join("")+'<button class="ny-pill '+(state.momentWithPhoto?"active":"")+'" id="ny-mpt" style="font-size:10px;padding:3px 6.5px;">'+(state.momentWithPhoto?"📎附烟花拍立得":"📎纯文字")+'</button></div><div class="ny-ir" style="margin-top:0;"><input class="ny-in" id="ny-mmi" placeholder="写下你的 2027 首条朋友圈文案..." value="'+esc(state.momentText)+'" /><button class="ny-gb" id="ny-mmb">发布</button></div>' +
        (state.momentPosted?'<div style="margin-top:6px;padding:7px 9px;border-radius:9px;background:rgba(255,255,255,0.04);border:1px solid rgba(243,208,130,0.3);"><div style="font-size:11.3px;color:#fff8e7;">'+esc(state.momentText)+(state.momentWithPhoto?' <span style="color:#fde68a;">[📸 跨年烟花合照]</span>':'')+'</div><div style="font-size:10px;color:#f3d082;margin-top:3px;">刚刚 · ['+state.momentVis+'] · ♥ '+esc(charName)+' 秒赞并评论：「第一条归我，新年快乐。」</div></div>':'')+'</div>';
      if($("ny-cst")) $("ny-cst").onclick=function(){state.callOn=true;state.callSec=0;state.callNote="已接通！听筒传来冬夜风声与轻笑：“想听着我声音跨年？”";clearInterval(state.callTimer);state.callTimer=setInterval(function(){state.callSec++;if(state.tab==="phone")renderTab();},1000);playSfx("chime");addLog("拨通了与"+charName+"的跨年零点语音连麦电话");renderTab();};
      if($("ny-cbr")) $("ny-cbr").onclick=function(){state.callNote="谁也没说话，听筒里只剩彼此贴得很近的呼吸与烟花闷响…";addLog("跨年通话中安静听了半分钟"+charName+"的呼吸与烟花声");renderTab();};
      if($("ny-ced")) $("ny-ced").onclick=function(){state.callOn=false;clearInterval(state.callTimer);addLog("挂断了跨年连麦电话（时长 "+callT+"）");renderTab();};
      $("ny-vbr").onclick=function(){if(!unl){toast("⏳ 先等零点或点提前偷听");return;}state.voicePlayed=!state.voicePlayed;if(state.voicePlayed){playSfx("chime");addLog("听完了"+charName+"的零点定时语音");}renderTab();};
      if($("ny-pkb")) $("ny-pkb").onclick=function(){state.peeked=true;state.voicePlayed=true;addLog("提前偷听抓包了"+charName+"的00:00零点语音");renderTab();};
      if($("ny-rpb")) $("ny-rpb").onclick=function(){var v=$("ny-rpi").value.trim();if(!v)return;state.replyMsg=v;addLog("回复了"+charName+"的零点消息：「"+v+"」");renderTab();};
      $("ny-gcb").onclick=function(){var v=$("ny-gci").value.trim();if(!v)return;state.grpChats.push({u:userName+"(你)",t:v,me:true});state.grpChats.push({u:PEERS[0],t:"新年快乐！！这口狗粮我先干为敬哈哈哈哈"});state.grpChats.push({u:charName,t:"新年快乐，别吹太多冷风。",him:true});addLog("在跨年群发言：「"+v+"」");renderTab();};
      body.querySelectorAll("[data-mv]").forEach(function(b){b.onclick=function(){state.momentVis=b.getAttribute("data-mv");renderTab();};});
      $("ny-mpt").onclick=function(){state.momentWithPhoto=!state.momentWithPhoto;renderTab();};
      $("ny-mmb").onclick=function(){var v=$("ny-mmi").value.trim();if(!v)return;state.momentText=v;state.momentPosted=true;addLog("发了2027首条朋友圈（"+state.momentVis+(state.momentWithPhoto?"·附烟花拍立得":"")+"）：「"+v+"」");renderTab();};
    }
  }

  $("ny-tabs").querySelectorAll(".ny-tbtn").forEach(function(b){
    b.onclick=function(){ $("ny-tabs").querySelectorAll(".ny-tbtn").forEach(function(x){x.classList.remove("active");}); b.classList.add("active"); state.tab=b.getAttribute("data-t"); renderTab(); };
  });

  function buildReceipt(){
    var loc=state.customScene?state.customScene.meta:(SCENES[state.sceneIdx].meta+"（"+SCENES[state.sceneIdx].era+"）");
    var tLbl=state.timeMode===2?"🎆 已携手跨越 2027 零点！":state.timeMode===3?"🌙 2027.01.01 00:18 零点后私密余温":"⏳ 倒数迎候 2027";
    var curSong=state.customSong?("《"+state.customSong+"》"):SONGS[state.songIdx];
    var lines=[
      "【沉浸交互回执 · MIDNIGHT 2027 FINAL 终极跨年自由沙盒】",
      "• 跨年场景："+loc+(state.snowOn?" · 飘雪":"")+(state.auroraOn?" · 🌌极光奇观":""),
      "• 背景音轨："+curSong+"｜时间节点："+tLbl,
      "• 夜空互动：燃放 "+state.fwCnt+" 朵烟花"+(state.explodedTexts.length?"（定制字：【"+state.explodedTexts.join("】【")+"】）":"")+(state.metCaught?"｜🌠抓住"+state.metCaught+"颗流星":"")+(state.bellCnt?"｜🔔撞钟祈福"+state.bellCnt+"响":"")+(state.moonTaps?"｜🌙弯月赏月":""),
      "• 氛围指数：心动温度 "+state.warm+"%｜微醺松弛度 "+state.tip+"%"
    ];
    if(state.myFortune) lines.push("• 🎋 "+userName+"的2027首签：【"+state.myFortune.no+"·"+state.myFortune.lv+"】"+state.myFortune.title+"｜"+state.myFortune.task);
    if(state.hisFortune) lines.push("• ✨ 替"+charName+"抽的签：【"+state.hisFortune.no+"·"+state.hisFortune.lv+"】"+state.hisFortune.title);
    if(state.wishes.length) lines.push("• 🏮 升空孔明灯："+state.wishes.map(function(w){return "「"+w.txt+"」("+(w.pub?"给TA看":"藏袖口")+")";}).join("；"));
    if(state.capsules.length) lines.push("• ⏳ 时间胶囊："+state.capsules.map(function(c){return "密码["+c.pwd+"]「"+c.txt+"」";}).join("；"));
    if(state.wallet>0||state.sentHbs.length||HIS_PRIV_HB.blindOpened){
      lines.push("• 🧧 红包战绩：小金库累计 "+CUR+state.wallet.toFixed(2)+(HIS_PRIV_HB.blindOpened?"｜夹层盲盒拆出【"+HIS_PRIV_HB.blindOpened.name+"】":""));
      if(state.sentHbs.length) lines.push("• ✍️ 给TA包的红包："+state.sentHbs.map(function(s){return "["+s.cover+"] "+CUR+s.amt+"「"+s.note+"」"+(s.pwd?"(口令:"+s.pwd+")":"");}).join("；"));
    }
    if(state.drinkLog) lines.push("• 🍹 跨年特调："+state.drinkLog);
    if(state.giftStep>=2) lines.push("• 🎁 已拆礼盒："+state.giftItem.name);
    if(state.myGiftTxt) lines.push("• 🎀 送TA回礼：「"+state.myGiftTxt+"」");
    if(state.diceRes) lines.push("• 🎲 骰子比大小："+state.diceRes);
    if(state.tResText) lines.push("• ⏱️ 零点卡点："+state.tResText);
    if(state.scratched) lines.push("• 🪙 刮刮乐中奖：【"+state.prize.lv+"】"+state.prize.desc);
    if(state.album.length) lines.push("• 📸 拍立得相册：共连拍 "+state.album.length+" 张（最新配文：「"+state.album[0].cap+"」）");
    if(state.awardGiven) lines.push("• 🏆 年度颁奖：已郑重颁发《"+state.awardTitle+"》给"+charName);
    if(state.momentPosted) lines.push("• 📱 2027首条朋友圈（"+state.momentVis+"）：「"+state.momentText+"」");
    lines.push("• 本轮跨年互动轨迹：");
    if(!state.logs.length) lines.push("  1. "+userName+"与"+charName+"并肩站在 2026 最后的夜色里等待零点。");
    else state.logs.slice(-15).forEach(function(l,i){ lines.push("  "+(i+1)+". "+l); });
    lines.push("（请充分承接以上跨年场景、极光/钟声/烟花彩蛋、点歌、抽签、红包盲盒、夜宵调酒、骰子刮卡、奖状与每一项微动作，100% 贴合"+charName+"原本性格、时代背景与物种设定，细腻展开 2027 第一幕。）");
    return lines.join("\n");
  }

  $("ny-or").onclick=function(){ $("ny-rt").value=buildReceipt(); $("ny-msk").classList.add("show"); };
  $("ny-cr").onclick=function(){ $("ny-msk").classList.remove("show"); };
  $("ny-msk").onclick=function(e){ if(e.target===this) this.classList.remove("show"); };
  $("ny-cpr").onclick=function(){
    var txt=$("ny-rt").value, ok=function(){ $("ny-cpr").textContent="✅ 已复制！发给TA开启 2027"; setTimeout(function(){$("ny-cpr").textContent="📋 一键复制完整回执";},2200); };
    if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok).catch(function(){$("ny-rt").select();document.execCommand("copy");ok();});
    else { $("ny-rt").select(); document.execCommand("copy"); ok(); }
  };

  renderFwBar();
  renderScenes();
  renderPokes();
  renderTab();
})();
