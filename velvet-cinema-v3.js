/* VELVET ROOM v3.0 · 午夜双人私映室（独立旗舰版） | 原创作者：阿玥玥（禁二传二改/拆包商用） */
(function(){
  if(window.__VELVET_V3_LOADED__) return;
  window.__VELVET_V3_LOADED__ = true;

  var CFG = window.VELVET_DATA || window.PRISM_DATA || {};
  var charName = CFG.charName || "他";
  var userName = CFG.userName || "你";
  var roomTitle = CFG.roomTitle || "深夜卧室 · 窗帘拉紧 23:50";

  function esc(s){
    return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }
  function parseSec(v, fallback){
    if(typeof v === "number" && !isNaN(v)) return Math.max(0, Math.floor(v));
    if(typeof v === "string"){
      var m = v.match(/(\d+):(\d+)/);
      if(m) return parseInt(m[1],10)*60 + parseInt(m[2],10);
      var n = parseInt(v, 10);
      if(!isNaN(n)) return n;
    }
    return fallback || 0;
  }
  function fmt(sec){
    sec = Math.max(0, Math.floor(sec || 0));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  var GLOWS = [
    "radial-gradient(circle at 22% 28%, rgba(225,29,72,0.48), transparent 55%), radial-gradient(circle at 80% 70%, rgba(124,58,237,0.3), transparent 55%), linear-gradient(160deg,#1c0a16,#08060d)",
    "radial-gradient(circle at 30% 20%, rgba(244,63,94,0.44), transparent 52%), radial-gradient(circle at 75% 78%, rgba(245,158,11,0.3), transparent 55%), linear-gradient(160deg,#200b13,#09070d)",
    "radial-gradient(circle at 50% 25%, rgba(168,85,247,0.4), transparent 55%), radial-gradient(circle at 25% 75%, rgba(225,29,72,0.38), transparent 52%), linear-gradient(160deg,#180c21,#07050c)",
    "radial-gradient(circle at 75% 25%, rgba(56,189,248,0.28), transparent 50%), radial-gradient(circle at 25% 70%, rgba(225,29,72,0.44), transparent 54%), linear-gradient(160deg,#110f1d,#08060d)",
    "radial-gradient(circle at 60% 25%, rgba(234,179,8,0.34), transparent 52%), radial-gradient(circle at 22% 78%, rgba(225,29,72,0.4), transparent 54%), linear-gradient(160deg,#1e140e,#09070b)",
    "radial-gradient(circle at 50% 35%, rgba(190,18,60,0.5), transparent 58%), linear-gradient(160deg,#180812,#07050b)"
  ];

  // 内置高精度兜底片库（仅当未注入自定义片单时启用；实战中由 AI 按剧情动态生成 6~10 部）
  var DEMO_FILMS = [
    {
      id:"f1", code:"VLV-092", title:"《雨夜车窗与红丝绒》", durSec:2460, heat:"🌶️🌶️🌶️🌶️🌶️", cat:"pick", style:"密闭空间",
      tags:["#暴雨后座","#西装半解","#雾窗指痕","#慢镜头拉扯"],
      desc:"暴雨困在山顶观景台的黑色轿车后座，玻璃迅速蒙满潮热白雾，克制的领带被微凉指尖一寸寸扯松。",
      hotspots:[
        {t:190,label:"03:10 车灯熄灭",intensity:2,camera:"近景 · 仪表盘红光",visual:"引擎熄火后车厢陷入昏暗，雨点密集砸在玻璃上，女主指尖沿着他紧绷的下颌滑向滚动的喉结。",audio:"车外闷雷、雨滴敲击车顶与极轻的衣料摩擦声",sub:"“……暖风已经关了，怎么你脖子还是这么烫？”",reaction:"他的视线短暂从银幕移开，瞥了你一眼，喉结轻轻滚了一下。"},
        {t:520,label:"08:40 扯松领带",intensity:3,camera:"特写 · 领口与指尖",visual:"深色真丝领带被绕在掌心慢慢拉近，两人的呼吸撞在一起，衬衫最上面两颗纽扣在拉扯间散开。",audio:"纽扣崩开的轻响与明显加重的鼻息声",sub:"“别用这种眼神挑衅我，车门已经落锁了。”",reaction:"他搭在遥控器上的指节微微收紧，呼吸节奏已经慢半拍。"},
        {t:960,label:"16:00 放倒后座",intensity:4,camera:"俯拍 · 逼仄真皮座椅",visual:"座椅缓缓放平的机械低鸣里，暗红丝绒裙摆皱在腰窝，修长手掌稳稳托住她发烫的腰线压进真皮靠背。",audio:"真皮挤压声、短促抽气与低哑的哄笑",sub:"“刚才不是挺大胆的？现在怎么往后缩了……”",reaction:"你明显感觉到他靠在你身侧的体温升高了一截。"},
        {t:1410,label:"23:30 雾窗指痕",intensity:5,camera:"微距慢放 · 湿热车窗",visual:"车窗彻底被热气模糊，一只泛红的掌心无力按在冰凉玻璃上，随着节奏失控缓缓滑出五道湿漉漉的指痕。",audio:"雨声彻底盖不住密闭车厢内急促交缠的湿热喘息",sub:"“[超高密近场喘息 · 压抑又克制不住的细碎轻哼]”",reaction:"他盯着那一帧雾窗特写没说话，眼底暗色却沉得吓人。"},
        {t:1850,label:"30:50 扣腕失控",intensity:5,camera:"手部特写 · 领带束腕",visual:"扯下的领带松松缠住她泛红的双腕按过头顶，每一记俯身落下的吻都带着近乎惩罚的占有欲，眼尾潮红失焦。",audio:"布料摩挲、失控的泣音与贴耳沙哑的低哄",sub:"“叫我的名字……别躲，看着我。”",reaction:"他几乎不再看屏幕，余光像钩子一样死死锁在你发红的耳垂上。"},
        {t:2240,label:"37:20 事后余温",intensity:3,camera:"暖光柔焦 · 披衣相拥",visual:"雨势渐小，男人半敞着湿透的白衬衫替她拢好滑落肩带，指腹怜惜地擦去眼角水雾，在耳垂落下滚烫咬痕。",audio:"渐轻的雨声与平稳下来的重叠心跳声",sub:"“缓过来了吗……车里太冷，带你回家。”",reaction:"他长长呼出一口压抑已久的浊气，手掌顺势往你腰侧挪近了半寸。"}
      ]
    },
    {
      id:"f2", code:"MIR-404", title:"《单面镜后的私人授课》", durSec:2640, heat:"🌶️🌶️🌶️🌶️🌶️", cat:"pick", style:"西装禁欲",
      tags:["#落地镜前","#金丝眼镜","#强制对视","#斯文败类"],
      desc:"整面冷调落地镜前，金丝眼镜还未摘下，斯文克制的表象寸寸碎裂，掌控者逼镜中人直视失控的每一秒。",
      hotspots:[
        {t:210,label:"03:30 反锁拉帘",intensity:2,camera:"中景 · 落地镜构图",visual:"房门反锁的清脆咔哒声落定，他从身后缓步贴近，修长指节轻抬起下巴，让镜中两道视线避无可避。",audio:"锁芯转动声、高跟鞋轻叩地板与极低磁性的嗓音",sub:"“躲什么？今天这堂课，要全程看着镜子。”",reaction:"他嘴角极淡地勾了一下，似乎对这种掌控感格外受用。"},
        {t:610,label:"10:10 冰镜贴合",intensity:3,camera:"侧面特写 · 温差战栗",visual:"背脊骤然贴上微凉玻璃镜面，激起一阵细腻战栗，滚烫胸膛随即严丝合缝压上来将她彻底困在镜前。",audio:"短促的惊呼与衣料贴合的沙沙声",sub:"“凉吗？很快就不凉了。”",reaction:"他微微侧头看你泛红的颈侧，喉结又滚了一记。"},
        {t:1080,label:"18:00 慢解衣扣",intensity:4,camera:"镜中倒影 · 细节拉近",visual:"隔着镜面能看清他骨节分明的手指一颗颗慢条斯理挑开衬衫纽扣，眼神却始终隔着镜片死死锁住她微颤的睫毛。",audio:"金属袖扣磕碰镜面的脆响与紊乱呼吸",sub:"“不准闭眼，我要你记住自己现在的样子。”",reaction:"他呼吸明显沉了下去，连指尖都开始微微发烫。"},
        {t:1560,label:"26:00 眼镜滑落",intensity:5,camera:"晃动特写 · 失控边缘",visual:"克制的金丝眼镜终于在剧烈起伏中歪斜滑落在地毯上，素来冷静的掌控者眼尾染上薄红，咬着肩骨闷哼失神。",audio:"镜框落地的轻响、骤然失控的喘息与低哑诱哄",sub:"“再看镜子……看你是不是早就软在我怀里了。”",reaction:"屏幕暖光映在他深邃的眼底，克制防线肉眼可见地在崩裂。"},
        {t:2010,label:"33:30 镜面起雾",intensity:5,camera:"高能全景 · 白雾朦胧",visual:"滚烫呼吸在落地镜上晕开大片模糊白雾，倒影支离破碎地摇晃，连压抑的哭腔都被彻底揉碎在急促节奏里。",audio:"近场收音彻底拉满，水声、喘息与低哑呼唤交错",sub:"“别求饶……这才刚刚到你刚才挑衅我的程度。”",reaction:"他干脆偏过头盯着你的唇瓣，仿佛下一秒就要把遥控器扔掉。"},
        {t:2410,label:"40:10 温巾擦拭",intensity:3,camera:"柔和慢镜 · 事后安抚",visual:"温热湿毛巾细细擦过泛红锁骨与颤抖指尖，镜子映出两人赤裸肩背相贴的剪影，他低头吻掉她睫毛上的泪珠。",audio:"轻柔的水流声与落在发顶的绵长亲吻",sub:"“乖，刚才吓到了？今晚我哄你睡。”",reaction:"他眼神柔下来些许，指腹下意识摩挲着你的手背。"}
      ]
    },
    {
      id:"f3", code:"SLK-219", title:"《黑丝带、冰块与感官游戏》", durSec:2340, heat:"🌶️🌶️🌶️🌶️🌶️", cat:"pick", style:"感官蒙眼",
      tags:["#真丝蒙眼","#冰火温差","#感官剥夺","#慢火折磨"],
      desc:"剥夺视觉之后，每一次唇瓣贴近、冰块滑过锁骨融化成水的战栗，都在极暗灯光下被放大到令人发抖。",
      hotspots:[
        {t:180,label:"03:00 丝带蒙眼",intensity:2,camera:"特写 · 黑色真丝缎带",visual:"冰凉顺滑的黑色真丝绕过眼眸系成漂亮的活结，世界陷入黑暗的瞬间，耳畔传来极轻的一声笑。",audio:"丝绸摩擦耳廓的细微沙沙声",sub:"“看不见了？别怕，把感官全都交给我。”",reaction:"他目光落回你脸上，像在评估如果把你也蒙上眼会是什么反应。"},
        {t:540,label:"09:00 羽毛试探",intensity:3,camera:"微距 · 唇峰与颈侧",visual:"没有预兆的轻触落在耳垂与颈侧动脉，温热吐息若即若离却偏偏不落吻，逼得人无意识仰起脖颈追逐。",audio:"极轻的呼吸起伏与喉间溢出的细微哼声",sub:"“猜猜看，下一秒落在你皮肤上的是手，还是唇？”",reaction:"空气安静得发烫，他靠近你的肩头似乎又近了一分。"},
        {t:980,label:"16:20 冰块滑落",intensity:4,camera:"慢镜特写 · 冰水滑过锁骨",visual:"剔透方冰沿着滚烫锁骨一路向下游走，刺骨凉意激起剧烈战栗，融化的水痕下一秒又被炙热唇舌追着舔舐干净。",audio:"冰块碰撞玻璃杯的脆响与失控的短促抽气",sub:"“抖得这么厉害……冷，还是太敏感了？”",reaction:"看到冰块滑过那一帧，他眼底暗流翻涌，手指轻轻摩挲了下杯壁。"},
        {t:1420,label:"23:40 束腕讨饶",intensity:5,camera:"暗光近景 · 交叠手腕",visual:"另一截丝带松松缠住她无力挣扎的手腕，视觉剥夺将所有敏锐推至顶峰，细碎讨饶声从微张唇瓣不受控地溢出。",audio:"床单被死死揪紧的褶皱声与发抖的喘息",sub:"“别……慢一点，我看不见……”",reaction:"他的呼吸已经彻底乱了节拍，手掌隐隐透着滚烫。"},
        {t:1820,label:"30:20 临界沦陷",intensity:5,camera:"失焦特写 · 红晕蔓延",visual:"黑色丝带被汗意洇湿边缘，唇瓣湿润微肿，他在耳廓边一声声低哑唤着名字，将理智彻底拆解吞没。",audio:"近场双声道急促喘息与极低的沙哑哄劝",sub:"“记住这种感觉，只有我能让你变成这样。”",reaction:"他几乎在极力克制着不立刻按灭屏幕。"},
        {t:2160,label:"36:00 摘带深吻",intensity:3,camera:"暖光回焦 · 湿润眼眸",visual:"他用牙齿轻咬着解开丝带活结，水雾蒙蒙的眼眸重见光亮，第一时间撞进他滚烫深情的瞳孔与绵长深吻里。",audio:"温柔而湿润的接吻声与轻拍后背的安抚",sub:"“辛苦了……现在可以看清是谁抱着你了。”",reaction:"他低声吐出一口气，偏头凝视你的眼神满是欲念与纵容。"}
      ]
    },
    {
      id:"f4", code:"ONS-331", title:"《雪夜露天私汤与半敞浴衣》", durSec:2280, heat:"🌶️🌶️🌶️🌶️", cat:"pick", style:"湿热氛围",
      tags:["#雪夜私汤","#白雾湿发","#水波晃动","#极品拉扯"],
      desc:"零下雪夜热气蒸腾的私密汤池，飘雪落在发梢融化成水，湿透的浴衣紧贴滚烫肌肤，雾气里藏不住紊乱喘息。",
      hotspots:[
        {t:200,label:"03:20 飘雪入池",intensity:2,camera:"全景 · 热雾与飞雪",visual:"木门推开，乳白蒸汽扑面而来，她解开系带缓步入池，却没发现暗影处早已有一双暗沉眼眸注视许久。",audio:"温泉水波轻荡与竹筒敲石的空灵声",sub:"“雪下大了，过来一点，这边水更暖。”",reaction:"画面里的水汽仿佛漫进卧室，他松了松自己微紧的领口。"},
        {t:580,label:"09:40 水下牵引",intensity:3,camera:"水波微距 · 隐秘触碰",visual:"雾气遮住水面下的暗涌，修长手掌穿过温热泉水扣住她光裸脚踝猛地一拉，整个人猝不及防撞进他滚烫胸膛。",audio:"水花哗啦涌出池沿的声响与短促轻呼",sub:"“池底滑，抓紧我的肩膀。”",reaction:"他手肘搭在床头，嘴角藏着一丝极淡的玩味。"},
        {t:1020,label:"17:00 池沿抵吻",intensity:4,camera:"特写 · 湿发贴颈",visual:"双臂无力撑在温热青石池沿，湿漉长发黏在泛红肩头，他从身后贴上来一路吻过湿热脊背与敏感耳骨。",audio:"水波持续晃荡拍打石壁声夹杂着湿润闷哼",sub:"“水温本来就高，你脸上这片红可不是被热气熏的。”",reaction:"他看着屏幕里起伏的水光，呼吸渐渐变得沉重而炙热。"},
        {t:1460,label:"24:20 浴衣半滑",intensity:5,camera:"暖黄侧光 · 蒸汽模糊",visual:"半敞的深色浴衣浸湿后紧贴肌理线条，水珠顺着颤抖的腰线滑落，急促水波声成了最好的掩护。",audio:"水流声与彻底压抑不住的颤抖喘息交错",sub:"“别咬着唇……这里没人听得见，出声给我听。”",reaction:"他的视线彻底移到你泛红的脸颊上，眼尾微微泛热。"},
        {t:1840,label:"30:40 抱回榻榻米",intensity:5,camera:"长镜头 · 暖室床褥",visual:"怕在池里久泡头晕，他用厚浴巾连人裹紧抱回暖气充足的榻榻米，将浑身发软的人压进柔软被褥继续缠绵。",audio:"拉门合拢声、衣料滑落与密集沉重的吻声",sub:"“水里施展不开……现在才算真正开始。”",reaction:"他指尖在你手腕处极轻地摩挲了一下，像在发出无声信号。"},
        {t:2140,label:"35:40 暖炉微醺",intensity:3,camera:"静态特写 · 炭火十指紧扣",visual:"窗外飞雪静谧，温暖被窝里两人汗湿的十指紧紧相扣，他低头细细吻过她发软的指节，嗓音温柔得发哑。",audio:"木炭轻爆声与极轻的贴耳低语",sub:"“明天雪停了也不出门，继续待在被窝里好不好？”",reaction:"房间里弥漫着说不出的黏腻暖意，他的手已经牢牢圈住了你的腰。"}
      ]
    },
    {
      id:"f5", code:"HNT-118", title:"《凌晨两点的隔墙双耳低语》", durSec:2100, heat:"🌶️🌶️🌶️🌶️🌶️", cat:"history", style:"感官蒙眼",
      historyNote:"🕵️ 抓包留痕：昨晚 02:14 他曾独自看到 17:50 暂停，且在 [17:15] 反复回拉重播了 3 次！",
      resumeSec:1035,
      tags:["#3D双耳ASMR","#隔墙禁忌","#极品声控","#他的深夜私藏"],
      desc:"极简暗红微光布景，全程采用 3D 人头麦双耳近场收音，每一声吞咽、轻哼与贴耳低哄都像直接贴在耳膜上震颤。",
      hotspots:[
        {t:160,label:"02:40 贴耳试音",intensity:2,camera:"极暗微光 · 剪影轮廓",visual:"画面暗到几乎只能看清交叠的侧脸线条，左耳声道忽然传来极近的轻笑，温热气流仿佛真的扫过耳廓。",audio:"左耳清晰吐息声与轻敲墙壁的闷响",sub:"“戴上耳机了吗？墙那头有人走动……嘘，别发出声音。”",reaction:"被你翻出私藏片，他耳尖瞬间红透，强装镇定地移开目光。"},
        {t:490,label:"08:10 轻咬耳骨",intensity:4,camera:"极近特写 · 耳廓与唇",visual:"唇瓣贴着发红耳骨缓慢摩挲，细微湿润的水声在右耳声道里被放大数倍，听得人脊背发麻。",audio:"右耳极近亲吻水声与压抑的抽气声",sub:"“才碰一下耳朵就软了？待会儿怎么办？”",reaction:"他轻咳一声想伸手拿遥控器换片，却又被你眼神盯得停在半空。"},
        {t:790,label:"13:10 门外脚步",intensity:4,camera:"紧张氛围 · 捂唇低喘",visual:"走廊突然响起由远及近的脚步声，一只温热大掌立刻轻轻覆上她微张的唇瓣，身下节奏却恶劣地没有停下。",audio:"门外脚步声、掌心闷住的呜咽与剧烈心跳声",sub:"“嘘……咬住我的手指，别让他们听见。”",reaction:"他喉结重重滚动，低声辩解道：“……昨晚只是失眠随便点开的。”"},
        {t:1035,label:"17:15 他昨晚重播3次",intensity:5,camera:"【抓包现场】双声道失控特写",visual:"【他昨晚反复拖回来重播了 3 次的片段】彻底贴紧耳膜的沙哑哄劝与失控喘息，每一句低哑呢喃都带着令人腿软的占有欲。",audio:"3D环绕级近场喘息、衣料摩挲与发抖的轻唤",sub:"“忍不了就抓紧我……再敢咬着唇不肯出声，我可要加重力道了。”",reaction:"这段声音一出来，他连脖颈都彻底烧红，索性破罐子破摔扣紧你的腰。"},
        {t:1520,label:"25:20 双耳沦陷",intensity:5,camera:"暗红虚焦 · 呼吸交缠",visual:"走廊归于死寂，彻底卸下防备后的紊乱喘息在左右耳交替环绕，连指尖颤抖的细响都清晰得让人心跳加速。",audio:"毫无保留的近场喘息与破碎轻吟",sub:"“全部交给我……不要想别的，只听我的声音。”",reaction:"他彻底放弃装正经，俯下身贴近你耳边，声音哑得比片里还撩人。"},
        {t:1920,label:"32:00 哑嗓哄睡",intensity:3,camera:"极暗柔光 · 额头相抵",visual:"喧嚣潮水般退去，只剩下轻柔吻过眼角发顶的声响，以及贴在耳畔低沉温柔的一声晚安。",audio:"渐缓的呼吸声与极轻的贴耳晚安",sub:"“累坏了吧……别摘耳机，我陪你睡。”",reaction:"他无奈又纵容地抵着你额头：“现在满意了？看够我出糗没有。”"}
      ]
    },
    {
      id:"f6", code:"PRIV-07", title:"《磨砂玻璃后的温热剪影》", durSec:2220, heat:"🌶️🌶️🌶️🌶️", cat:"history", style:"湿热氛围",
      historyNote:"🕵️ 抓包留痕：3天前被他收进加密收藏夹，私密备注标签：#感觉她会喜欢这种慢热节奏",
      resumeSec:680,
      tags:["#浴室水汽","#磨砂剪影","#温柔占有","#他的私密备注"],
      desc:"暖黄浴室灯透过湿热磨砂玻璃折射出纠缠剪影，花洒水声掩不住发抖轻吟，克制、温柔又欲感十足。",
      hotspots:[
        {t:180,label:"03:00 推开雾门",intensity:2,camera:"隔镜视角 · 朦胧水汽",visual:"磨砂玻璃被温热蒸汽模糊成一片暖黄光晕，花洒水流声里，门被悄悄推开一道缝隙。",audio:"花洒细密水声与瓷砖回音",sub:"“水温刚刚好，要不要一起？”",reaction:"看到那条私密备注被你念出来，他耳根泛红却眼神温柔。"},
        {t:680,label:"11:20 湿衣贴合",intensity:4,camera:"特写 · 水珠滑过锁骨",visual:"温热水流打湿半敞的白衬衫，布料紧贴出清晰线条，修长指腹顺着水流缓缓描绘过她发颤的腰窝。",audio:"水流冲刷声与克制不住的轻喘",sub:"“站稳了，手勾住我脖子。”",reaction:"他低笑一声：“不是你上次说喜欢慢热电影感？我提前帮你挑的。”"},
        {t:1090,label:"18:10 抵在墙面",intensity:5,camera:"仰角近景 · 水雾吻痕",visual:"后背抵上温热湿润的瓷砖，吻从湿漉眼角一路濡湿着往下蔓延，水汽里每一次换气都带着滚烫温度。",audio:"哗哗水声夹杂着清晰湿润的吻声与低吟",sub:"“别躲水……也别躲我。”",reaction:"他盯着你的眼睛，手指轻轻摩挲过你发烫的耳垂。"},
        {t:1510,label:"25:10 剪影晃动",intensity:5,camera:"磨砂镜外视角 · 极致张力",visual:"镜头退回磨砂玻璃之外，只剩两道紧紧交叠晃动的滚烫剪影，压抑到极致的颤音穿透门缝溢出来。",audio:"水声骤停后的死寂里，急促呼吸瞬间被无限放大",sub:"“[花洒骤然关闭，安静浴室里只剩紊乱心跳与低哑哄声]”",reaction:"房间里的暧昧温度直线飙升，他已经快按捺不住了。"},
        {t:1860,label:"31:00 浴巾裹紧",intensity:4,camera:"暖光中景 · 公主抱",visual:"他拉过厚实柔软的大浴巾将浑身发软的人连肩带腰牢牢裹紧，俯身打横抱起大步走向卧室大床。",audio:"轻柔布料摩挲与宠溺的低笑",sub:"“站都站不稳了，抱你回去继续。”",reaction:"他轻轻捏了捏你的后颈，暗示意味拉满。"},
        {t:2090,label:"34:50 暖风吹发",intensity:3,camera:"温馨特写 · 背后环抱",visual:"吹风机暖风拂过微湿长发，他从背后严丝合缝圈住坐在腿上的人，手掌却不老实地钻进浴袍边缘轻轻摩挲。",audio:"低沉暖风声与落在后颈的细碎轻吻",sub:"“吹干头发……今晚还长着呢。”",reaction:"他把下巴搭在你肩窝上，语气黏糊又克制不住地发哑。"}
      ]
    }
  ];

  // 标准化片单（完美兼容 AI 注入的各种格式，绝不报错）
  var rawFilms = (Array.isArray(CFG.films) && CFG.films.length > 0) ? CFG.films : DEMO_FILMS;
  var FILMS = rawFilms.map(function(f, idx){
    var hsRaw = Array.isArray(f.hotspots) && f.hotspots.length ? f.hotspots : [
      { t: 180, label: "03:00 氛围铺垫", intensity: 2, camera: "暗光近景", visual: f.desc || "微光下两人的距离悄然拉近。", audio: "安静房间里逐渐变沉的呼吸声", sub: "“……再靠近一点。”", reaction: charName + "的目光悄悄偏向了你。" }
    ];
    var hs = hsRaw.map(function(h, hi){
      return {
        t: parseSec(h.t, (hi + 1) * 260),
        label: h.label || (fmt(parseSec(h.t, (hi+1)*260)) + " 高能片段"),
        intensity: Math.min(5, Math.max(1, parseInt(h.intensity, 10) || (hi >= hsRaw.length - 2 ? 5 : hi + 2))),
        camera: h.camera || "电影感特写镜头",
        visual: h.visual || "暗光下的暧昧画面正在缓慢推进。",
        audio: h.audio || "近场环境收音与逐渐紊乱的呼吸声",
        sub: h.sub || "“[压抑而清晰的低喘声]”",
        reaction: h.reaction || (charName + "喉结微动，余光锁在你微红的侧脸上。")
      };
    }).sort(function(a,b){ return a.t - b.t; });
    var lastT = hs[hs.length - 1].t;
    return {
      id: f.id || ("film_" + idx),
      code: f.code || ("VLV-" + (101 + idx)),
      title: f.title || "《午夜私映精选》",
      durSec: Math.max(parseSec(f.durSec, lastT + 220), lastT + 120),
      heat: f.heat || "🌶️🌶️🌶️🌶️",
      cat: f.cat === "history" ? "history" : "pick",
      style: f.style || "暗夜拉扯",
      tags: Array.isArray(f.tags) && f.tags.length ? f.tags : ["#午夜私映","#高能拉扯"],
      desc: f.desc || "深夜拉紧窗帘后的双人私密放映。",
      historyNote: f.historyNote || "",
      resumeSec: parseSec(f.resumeSec, 0),
      glow: f.glow || GLOWS[idx % GLOWS.length],
      hotspots: hs
    };
  });

  var LIGHTS = [
    { name:"🍷 红丝绒暗调", g1:"rgba(225, 29, 72, 0.28)", g2:"rgba(159, 18, 57, 0.18)" },
    { name:"🕯️ 香薰烛光", g1:"rgba(245, 158, 11, 0.24)", g2:"rgba(180, 83, 9, 0.16)" },
    { name:"🌌 蓝紫霓虹", g1:"rgba(139, 92, 246, 0.26)", g2:"rgba(56, 189, 248, 0.15)" },
    { name:"🌙 幽蓝月色", g1:"rgba(59, 130, 246, 0.22)", g2:"rgba(30, 58, 138, 0.18)" },
    { name:"🌑 全关只留屏幕光", g1:"rgba(255, 255, 255, 0.05)", g2:"rgba(225, 29, 72, 0.08)" }
  ];
  var POSTURES = ["🫂 缩进他怀里","🛋️ 并排靠着肩","🛏️ 挤在被窝里","🦵 枕他腿上仰视","🪑 跨坐他腿上分心看"];
  var AUDIOS = ["🔊 环绕外放","🎧 一人一只耳机","🔇 静音只看画面"];
  var PROPS = [
    { id:"wine", name:"🍷 倒两杯红酒", bpm:5, ten:8, san:-6, log:"倒了两杯红酒递给" + charName + "，自己抿了一口，湿润唇色在暗光下泛着光泽" },
    { id:"ice", name:"🧊 唇间含冰块", bpm:10, ten:13, san:-12, log:"从冰桶夹了块冰含在唇间，带着冰凉水汽故意凑近" + charName + "的侧脸" },
    { id:"tie", name:"🎀 抽走他领带/丝带", bpm:11, ten:14, san:-13, log:"指尖绕着一条黑丝带/他的领带把玩，笑着问" + charName + "待会儿要不要也蒙眼试试" },
    { id:"berry", name:"🍓 喂他酒浸草莓", bpm:8, ten:11, san:-10, log:"指尖捏着一颗浸过红酒的草莓递到" + charName + "唇边，汁水蹭过彼此指腹" },
    { id:"oil", name:"🧴 温热香氛精油", bpm:12, ten:15, san:-14, log:"倒了几滴带着暖调玫瑰雪松味的按摩精油在掌心搓热，有意无意抹过颈侧" },
    { id:"scent", name:"🕯️ 点木质香薰", bpm:4, ten:7, san:-5, log:"点燃了床头微醺木质玫瑰香薰，整个私映空间彻底浸满暧昧暖意" },
    { id:"cold", name:"❄️ 空调调低两度", bpm:6, ten:9, san:-7, log:"故意把空调调低两度，然后理直气壮往" + charName + "滚烫的怀里钻得更深" }
  ];

  var ACTIONS = [
    { id:"pause_tease", t:"⏸️ 高能帧定格逼问", d:"暂停在最辣画面转头盯他", bpm:9, ten:12, san:-10, hint:"画面骤然定格在最香艳的一帧，安静暗室里他喉结重重滚了一下。", log:"故意在最香艳的高能分镜按下暂停，转头直勾勾盯着" + charName + "问他“这幕好看吗”" },
    { id:"share_pod", t:"🎧 贴近塞一只耳机", d:"肩抵着肩共享双耳收音", bpm:8, ten:11, san:-9, hint:"你凑近替他戴耳机时，温热呼吸扫过他发烫的耳骨，他眼神骤暗。", log:"凑过去把另一只耳机塞进" + charName + "耳廓里，距离近到鼻尖几乎相碰" },
    { id:"vol_up", t:"🔊 恶作剧拉大音量", d:"让近场喘息铺满暗室", bpm:11, ten:14, san:-12, hint:"清晰喘息瞬间填满卧室，他伸手一把扣住你拿着遥控器的手腕。", log:"坏心眼地把影片音量骤然调大，挑衅地看" + charName + "会不会红着耳根来抢遥控器" },
    { id:"touch_under", t:"✋ 毯子下悄悄撩拨", d:"脚尖/指尖顺着腰线试探", bpm:13, ten:16, san:-15, hint:"毯子下不安分的小动作瞬间点燃引线，他大掌反手死死扣住你的手收紧。", log:"借着看片掩护，在毯子底下用微凉的脚尖/指尖不安分地悄悄去蹭" + charName },
    { id:"hand_heart", t:"🖐️ 拉他手按在心口", d:"“摸摸看，我心跳是不是很快”", bpm:12, ten:15, san:-14, hint:"掌心贴上你剧烈起伏的心口，他呼吸明显一滞，指腹下意识收拢摩挲。", log:"突然抓起" + charName + "微烫的手掌按在自己剧烈跳动的心口，仰头看他的反应" },
    { id:"kiss_neck", t:"💋 转头轻吻他喉结", d:"分心攻势，不准他专心看", bpm:14, ten:17, san:-16, hint:"湿软唇瓣刚贴上紧绷喉结，他整个人明显一僵，扣在你腰上的力道瞬间发狠。", log:"趁" + charName + "盯着屏幕时突然转头轻吻了一下他滚动的喉结与发烫耳垂" },
    { id:"cover_eye", t:"🙈 捂眼吃醋宣誓主权", d:"“不准看别人，只能看我”", bpm:10, ten:13, san:-11, hint:"你掌心刚覆上他眼睫，滚烫的唇已经贴着你的手心轻咬了一下。", log:"看到火辣画面时伸手捂住" + charName + "的眼睛，吃味地不准他看屏幕里的别人" },
    { id:"film_him", t:"📱 偷拍他泛红侧脸", d:"留下他动情克制的罪证", bpm:11, ten:13, san:-12, hint:"快门微光闪过，他低笑一声伸手来抢手机：“拍够了？那今晚连本带利拍回来。”", log:"举起手机偷偷拍下" + charName + "在暗红光影下眼尾微红、极力克制的模样" },
    { id:"recreate", t:"🎭 挑衅复刻这幕", d:"指着银幕问他“敢不敢试试”", bpm:14, ten:17, san:-16, hint:"听见你胆大包天的提议，他眼底彻底烧起暗火，目光像钩子一样锁死你的唇。", log:"指着银幕上正在播的高能分镜，笑着挑衅" + charName + "要不要现在就试着复刻一遍" },
    { id:"blackout", t:"🔥 直接按熄屏幕实操", d:"理智清零终结技·不看了！", bpm:24, ten:30, san:-45, danger:true, hint:"屏幕啪地黑掉，彻底失去光亮的瞬间，他翻身将你稳稳压进柔软床褥里。", log:"干脆直接按熄了正在播放的小电影，在彻底暗下来的房间里主动贴近" + charName + "说“不看了，我们自己来”" }
  ];

  var WAGERS = [
    { id:"w1", rule:"谁先忍不住伸手碰对方算输", penalty:"输家闭上眼睛，任由赢家亲吻任意三个地方 30 秒不准躲" },
    { id:"w2", rule:"谁先忍不住按暂停或关掉电影算输", penalty:"输家必须把刚才屏幕上放过的那段名场面，亲自复刻一遍" },
    { id:"w3", rule:"播完这段高能，谁的心跳先破百/先移开眼算输", penalty:"输家主动跨坐到对方腿上，贴着耳朵叫对方最想听的称呼" },
    { id:"w4", rule:"静音播放，由一方附耳给画面配音，先破功算输", penalty:"今晚接下来的主动权和丝带/领带使用权，全部归赢家支配" },
    { id:"w5", rule:"一人含着半块冰贴近对方但不准亲，谁先失控吻上去算输", penalty:"输家今晚必须无条件听从赢家三个指定动作指令" },
    { id:"w6", rule:"谁在看片时先忍不住发出声音或呼吸彻底乱掉算输", penalty:"立刻按灭投影，把「复刻清单」里标记的第一条现场兑现" }
  ];

  var DANMAKU_POOL = (Array.isArray(CFG.danmaku) && CFG.danmaku.length) ? CFG.danmaku : [
    "前方高能预警！！没戴耳机的快调小音量",
    "救命这个 3D 近场收音也太绝了吧，耳根直接麻掉",
    "建议和对象关灯一起看，绝对撑不过十五分钟哈哈哈哈",
    "这镜头构图和眼神拉扯谁顶得住啊……",
    "别光盯着屏幕看了，转头看看你旁边那位憋成什么样了",
    "这段慢镜头我反复拉回来重播了三遍，太会拍了",
    "衣冠楚楚撕开防线的反差感永远的神！！",
    "雾气玻璃这一帧的性张力直接溢出屏幕了",
    "赌一包辣条，看到这儿你们俩手已经牵一起了吧",
    "把灯关了只留红丝绒微光看，氛围感直接拉到顶",
    "这喘息收音开外放简直社死又刺激……"
  ];

  var SPEEDS = [0.75, 1.0, 1.25, 1.5, 2.0];
  var VOLS = [0, 25, 55, 80, 100];

  var state = {
    filmIdx: 0, curSec: 0, playing: false, speedIdx: 1, volIdx: 2,
    dmOn: true, loopOn: false, zoomOn: false, disguised: false, blackout: false,
    lightIdx: 0, postureIdx: 0, audioIdx: 0, usedProps: [],
    bookmarks: [], activeWager: null, styleFilter: "全部",
    bpm: parseInt(CFG.initBpm, 10) || 78,
    tension: 34,
    sanity: parseInt(CFG.initSanity, 10) || 85,
    tab: "pick", logs: [], timer: null, dmTimer: null
  };

  // 注入完整样式
  var CSS = [
    ":root{--bg:#07050a;--panel:rgba(20,15,26,0.9);--panel2:rgba(30,22,38,0.92);--border:rgba(255,255,255,0.088);--accent:#e11d48;--accent-soft:#fb7185;--gold:#f59e0b;--text:#f5eff4;--muted:#9e91a8;--room-glow:rgba(225,29,72,0.28);--room-glow2:rgba(159,18,57,0.18);}",
    "*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}",
    "html,body{margin:0;padding:0;background:var(--bg);color:var(--text);font-family:-apple-system,BlinkMacSystemFont,'PingFang SC','Helvetica Neue',sans-serif;font-size:13px;line-height:1.5;}",
    ".v-app{max-width:480px;margin:0 auto;min-height:100vh;position:relative;background:radial-gradient(circle at 50% 0%,var(--room-glow),transparent 48%),radial-gradient(circle at 85% 40%,var(--room-glow2),transparent 48%),var(--bg);padding-bottom:96px;transition:background .6s ease;}",
    ".v-top{display:flex;align-items:center;justify-content:space-between;padding:11px 13px 10px;border-bottom:1px solid var(--border);background:rgba(8,6,12,0.88);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);position:sticky;top:0;z-index:35;}",
    ".v-brand{display:flex;align-items:center;gap:8px;}",
    ".v-dot{width:8px;height:8px;border-radius:50%;background:var(--accent);box-shadow:0 0 12px var(--accent);animation:vpulse 1.5s infinite;}",
    "@keyframes vpulse{0%,100%{opacity:1;transform:scale(1);}50%{opacity:.3;transform:scale(.75);}}",
    ".v-btitle{font-weight:800;letter-spacing:.7px;font-size:13px;color:#fff;}",
    ".v-bsub{font-size:10px;color:var(--muted);display:block;margin-top:-2px;}",
    ".v-tright{display:flex;align-items:center;gap:5px;}",
    ".v-chip{display:flex;align-items:center;gap:3px;padding:3px 7px;border-radius:99px;background:rgba(225,29,72,0.15);border:1px solid rgba(251,113,133,0.3);font-size:10.5px;color:#fda4af;font-variant-numeric:tabular-nums;font-weight:600;}",
    ".v-boss{padding:4px 8px;border-radius:8px;border:1px solid var(--border);background:rgba(255,255,255,0.06);color:#cbd5e1;font-size:10.5px;cursor:pointer;}",
    ".v-boss.active{background:#065f46;border-color:#34d399;color:#ecfdf5;}",
    ".v-stage{padding:11px 13px 8px;}",
    ".v-screen{position:relative;width:100%;min-height:248px;border-radius:16px;overflow:hidden;background:#0b0810;border:1px solid rgba(251,113,133,0.28);box-shadow:0 16px 40px rgba(0,0,0,0.74),0 0 38px var(--room-glow);transition:all .45s ease;}",
    ".v-screen.zoomed{min-height:282px;border-color:rgba(251,113,133,0.65);box-shadow:0 18px 46px rgba(0,0,0,0.85),0 0 52px rgba(225,29,72,0.4);}",
    ".v-screen::before,.v-screen::after{content:'';position:absolute;left:0;right:0;height:8px;background:rgba(0,0,0,0.84);z-index:4;pointer-events:none;}",
    ".v-screen::before{top:0;}.v-screen::after{bottom:0;}",
    ".v-glow{position:absolute;inset:0;opacity:.92;transition:background .65s ease;}",
    ".v-screen.playing .v-glow{animation:vbg 3.5s ease-in-out infinite alternate;}",
    "@keyframes vbg{0%{filter:brightness(.92) saturate(1.05);transform:scale(1);}100%{filter:brightness(1.24) saturate(1.32);transform:scale(1.05);}}",
    ".v-grain{position:absolute;inset:0;pointer-events:none;opacity:.15;z-index:2;background-image:radial-gradient(rgba(255,255,255,0.45) .8px,transparent 0);background-size:3.5px 3.5px;}",
    ".v-vig{position:absolute;inset:0;pointer-events:none;z-index:2;background:radial-gradient(circle at center,transparent 30%,rgba(0,0,0,0.85) 100%);}",
    ".v-dm{position:absolute;top:24px;left:0;right:0;height:40%;overflow:hidden;pointer-events:none;z-index:5;}",
    ".v-dmi{position:absolute;white-space:nowrap;font-size:11px;font-weight:500;color:rgba(255,241,242,0.84);text-shadow:0 1px 4px rgba(0,0,0,0.95);will-change:transform;animation:vfly 7.2s linear forwards;}",
    ".v-dmi.hot{color:#fde047;font-weight:600;}",
    "@keyframes vfly{0%{transform:translateX(470px);opacity:.95;}92%{opacity:.9;}100%{transform:translateX(-360px);opacity:0;}}",
    ".v-hud{position:relative;z-index:6;min-height:248px;display:flex;flex-direction:column;justify-content:space-between;padding:13px 12px 12px;gap:6px;}",
    ".v-screen.zoomed .v-hud{min-height:282px;}",
    ".v-htop{display:flex;justify-content:space-between;align-items:center;gap:5px;}",
    ".v-code{font-size:10px;font-weight:700;letter-spacing:.6px;padding:2px 7px;border-radius:5px;background:rgba(225,29,72,0.88);color:#fff;white-space:nowrap;}",
    ".v-env{font-size:10px;color:rgba(255,255,255,0.82);background:rgba(0,0,0,0.52);padding:2px 7px;border-radius:5px;border:1px solid rgba(255,255,255,0.12);max-width:56%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}",
    ".v-zbtn{font-size:10px;padding:2px 6px;border-radius:5px;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.16);color:#ffe4e6;cursor:pointer;white-space:nowrap;}",
    ".v-zbtn.on{background:var(--accent);border-color:var(--accent-soft);}",
    ".v-center{text-align:center;padding:2px 2px;}",
    ".v-meta-row{display:flex;justify-content:center;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:5px;}",
    ".v-stag{font-size:10px;color:#fda4af;letter-spacing:.8px;font-weight:700;}",
    ".v-cam{font-size:9.8px;color:#bae6fd;background:rgba(14,165,233,0.16);border:1px solid rgba(56,189,248,0.28);padding:1px 6px;border-radius:4px;}",
    ".v-vis{font-size:12.3px;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,0.95);line-height:1.58;background:rgba(10,7,16,0.52);padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);backdrop-filter:blur(4px);text-align:left;}",
    ".v-screen.zoomed .v-vis{font-size:13.4px;line-height:1.65;padding:10px 12px;border-color:rgba(251,113,133,0.32);}",
    ".v-aud-strip{margin-top:5px;font-size:10.5px;color:#fbcfe8;background:rgba(225,29,72,0.14);border:1px dashed rgba(251,113,133,0.3);border-radius:7px;padding:4px 8px;text-align:left;}",
    ".v-sub{text-align:center;font-size:11.8px;font-weight:600;color:#fde68a;text-shadow:0 1px 6px #000,0 0 10px rgba(0,0,0,0.95);min-height:18px;padding:2px 4px 0;}",
    ".v-wrow{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:10px;color:rgba(255,255,255,0.72);}",
    ".v-bars{display:flex;align-items:flex-end;gap:2px;height:13px;}",
    ".v-bars span{width:2.5px;background:var(--accent-soft);border-radius:2px;height:3px;}",
    ".v-screen.playing .v-bars span{animation:veq .8s infinite ease-in-out alternate;}",
    ".v-screen.playing .v-bars span:nth-child(2){animation-delay:.12s;}.v-screen.playing .v-bars span:nth-child(3){animation-delay:.32s;}.v-screen.playing .v-bars span:nth-child(4){animation-delay:.08s;}.v-screen.playing .v-bars span:nth-child(5){animation-delay:.42s;}.v-screen.playing .v-bars span:nth-child(6){animation-delay:.22s;}.v-screen.playing .v-bars span:nth-child(7){animation-delay:.36s;}",
    "@keyframes veq{0%{height:3px;}100%{height:13px;}}",
    ".v-disguise,.v-blackout{display:none;position:absolute;inset:0;padding:16px;flex-direction:column;justify-content:space-between;}",
    ".v-disguise{z-index:9;background:linear-gradient(160deg,#0b2239,#102a43 60%,#1c3d5a);}",
    ".v-screen.disguised .v-disguise{display:flex;}",
    ".v-blackout{z-index:8;background:radial-gradient(circle at center,rgba(159,18,57,0.32),#040306 72%);justify-content:center;align-items:center;text-align:center;}",
    ".v-screen.blackout .v-blackout{display:flex;}",
    ".v-toast{position:absolute;bottom:22px;left:50%;transform:translateX(-50%);z-index:10;background:rgba(225,29,72,0.95);color:#fff;padding:5px 12px;border-radius:99px;font-size:11px;white-space:nowrap;max-width:92%;overflow:hidden;text-overflow:ellipsis;opacity:0;pointer-events:none;transition:all .26s;box-shadow:0 4px 18px rgba(225,29,72,0.55);}",
    ".v-toast.show{opacity:1;bottom:34px;}",
    ".v-card{margin:0 13px 10px;padding:11px 12px;border-radius:14px;background:var(--panel);border:1px solid var(--border);backdrop-filter:blur(8px);}",
    ".v-pwrap{position:relative;padding:8px 0 4px;}",
    ".v-ptrack{position:relative;height:7px;border-radius:99px;background:rgba(255,255,255,0.12);cursor:pointer;}",
    ".v-pfill{height:100%;border-radius:99px;width:0%;background:linear-gradient(90deg,#be123c,#fb7185,#fbbf24);transition:width .25s linear;}",
    ".v-hdot{position:absolute;top:50%;transform:translate(-50%,-50%);width:11px;height:11px;border-radius:50%;background:#fde047;border:2px solid #881337;cursor:pointer;z-index:3;box-shadow:0 0 8px rgba(253,224,71,0.85);}",
    ".v-hdot.peak{background:#ff2d55;border-color:#fff;width:13px;height:13px;box-shadow:0 0 12px #ff2d55;}",
    ".v-trow{display:flex;justify-content:space-between;font-size:10.5px;color:var(--muted);margin-top:5px;font-variant-numeric:tabular-nums;}",
    ".v-hchips{display:flex;gap:6px;overflow-x:auto;padding:8px 0 3px;scrollbar-width:none;-webkit-overflow-scrolling:touch;}",
    ".v-hchips::-webkit-scrollbar{display:none;}",
    ".v-hchip{flex:0 0 auto;font-size:10.8px;padding:4px 9px;border-radius:99px;background:rgba(251,113,133,0.1);border:1px solid rgba(251,113,133,0.25);color:#fecdd3;cursor:pointer;}",
    ".v-hchip.peak{border-color:rgba(251,191,36,0.45);background:rgba(225,29,72,0.18);color:#fde68a;}",
    ".v-hchip.active{background:var(--accent);border-color:var(--accent-soft);color:#fff;font-weight:700;}",
    ".v-stepbar{display:flex;gap:6px;margin-top:8px;}",
    ".v-stepbtn{flex:1;padding:6px 8px;border-radius:9px;border:1px solid rgba(251,113,133,0.24);background:rgba(255,255,255,0.04);color:#ffe4e6;font-size:11px;cursor:pointer;font-weight:600;}",
    ".v-bmbtn{flex:1.4;padding:6px 8px;border-radius:9px;border:1px solid rgba(245,158,11,0.45);background:rgba(245,158,11,0.14);color:#fde68a;font-size:11px;cursor:pointer;font-weight:700;}",
    ".v-bmbtn.saved{background:rgba(245,158,11,0.32);color:#fff;}",
    ".v-cbtns{display:flex;align-items:center;gap:5px;margin-top:8px;flex-wrap:wrap;}",
    ".v-play{flex:1 1 115px;padding:8px 10px;border-radius:10px;border:none;cursor:pointer;background:linear-gradient(135deg,#e11d48,#9f1239);color:#fff;font-weight:700;font-size:12px;box-shadow:0 4px 14px rgba(225,29,72,0.36);}",
    ".v-mbtn{padding:8px 8px;border-radius:10px;border:1px solid var(--border);background:var(--panel2);color:var(--text);font-size:11px;cursor:pointer;}",
    ".v-mbtn.on{border-color:var(--accent-soft);color:#fda4af;background:rgba(225,29,72,0.16);}",
    ".v-shd{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;}",
    ".v-stitle{font-size:12px;font-weight:700;color:#fff;letter-spacing:.3px;}",
    ".v-ssub{font-size:10.5px;color:var(--muted);}",
    ".v-slbl{font-size:10.5px;color:var(--muted);margin:7px 0 4px;display:block;}",
    ".v-prow{display:flex;gap:6px;flex-wrap:wrap;}",
    ".v-pill{padding:5px 8.5px;border-radius:8px;font-size:11px;cursor:pointer;background:var(--panel2);border:1px solid var(--border);color:#c4b5ce;transition:all .18s;}",
    ".v-pill.active{background:rgba(225,29,72,0.24);border-color:rgba(251,113,133,0.65);color:#fff;font-weight:600;}",
    ".v-prop{padding:5px 9px;border-radius:99px;font-size:11px;cursor:pointer;background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.28);color:#fde68a;}",
    ".v-prop.used{background:rgba(245,158,11,0.26);border-color:#fbbf24;color:#fff;font-weight:600;}",
    ".v-mgrid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;}",
    ".v-mbox{padding:7px 9px;border-radius:10px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);}",
    ".v-mtop{display:flex;justify-content:space-between;font-size:10.5px;margin-bottom:5px;}",
    ".v-bbg{height:5px;border-radius:99px;background:rgba(255,255,255,0.1);overflow:hidden;}",
    ".v-bheat{height:100%;background:linear-gradient(90deg,#f59e0b,#e11d48);transition:width .4s;}",
    ".v-bsan{height:100%;background:linear-gradient(90deg,#ef4444,#38bdf8);transition:width .4s;}",
    ".v-ttags{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;}",
    ".v-ttag{font-size:10.3px;padding:3px 7px;border-radius:6px;background:rgba(225,29,72,0.1);border:1px solid rgba(251,113,133,0.2);color:#fecdd3;}",
    ".v-hint{font-size:11.8px;color:#ffe4e6;line-height:1.55;margin-bottom:10px;padding:8px 10px;border-radius:10px;background:rgba(225,29,72,0.09);border-left:3px solid var(--accent-soft);}",
    ".v-agrid{display:grid;grid-template-columns:repeat(2,1fr);gap:7px;}",
    ".v-abtn{text-align:left;padding:8px 9px;border-radius:10px;cursor:pointer;background:var(--panel2);border:1px solid var(--border);color:var(--text);transition:transform .12s,border-color .2s;}",
    ".v-abtn:active{transform:scale(.97);border-color:var(--accent-soft);}",
    ".v-abtn.danger{background:linear-gradient(135deg,rgba(190,18,60,0.32),rgba(136,19,55,0.22));border-color:rgba(251,113,133,0.5);}",
    ".v-at{font-size:11.5px;font-weight:600;display:block;color:#fff;}",
    ".v-ad{font-size:10px;color:var(--muted);display:block;margin-top:2px;}",
    ".v-wform{display:flex;gap:6px;margin-top:9px;}",
    ".v-winp{flex:1;background:#0a0710;border:1px solid var(--border);border-radius:9px;padding:8px 10px;color:#fff;font-size:12px;outline:none;}",
    ".v-winp:focus{border-color:var(--accent-soft);}",
    ".v-sbtn{padding:0 12px;border-radius:9px;border:none;background:var(--accent);color:#fff;font-size:11.5px;font-weight:700;cursor:pointer;}",
    ".v-tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin-bottom:10px;}",
    ".v-tbtn{padding:7px 2px;border-radius:9px;border:1px solid var(--border);background:var(--panel2);color:var(--muted);font-size:10.5px;font-weight:600;cursor:pointer;text-align:center;}",
    ".v-tbtn.active{background:rgba(225,29,72,0.25);border-color:var(--accent-soft);color:#fff;}",
    ".v-flist{display:flex;flex-direction:column;gap:8px;}",
    ".v-fcard{padding:10px;border-radius:11px;background:var(--panel2);border:1px solid var(--border);cursor:pointer;transition:border-color .2s;}",
    ".v-fcard.active{border-color:var(--accent-soft);background:rgba(225,29,72,0.14);}",
    ".v-ftop{display:flex;justify-content:space-between;align-items:center;gap:6px;}",
    ".v-ftitle{font-weight:700;font-size:12.5px;color:#fff;}",
    ".v-fcode{font-size:10px;color:#fda4af;background:rgba(225,29,72,0.2);padding:1px 6px;border-radius:4px;white-space:nowrap;}",
    ".v-ftags{display:flex;gap:5px;flex-wrap:wrap;margin:5px 0;}",
    ".v-ftag{font-size:10px;color:#d8cce0;background:rgba(255,255,255,0.06);padding:1px 6px;border-radius:4px;}",
    ".v-fdesc{font-size:11px;color:var(--muted);line-height:1.48;}",
    ".v-ffoot{display:flex;justify-content:space-between;margin-top:6px;font-size:10px;color:#fda4af;opacity:.92;}",
    ".v-hstamp{margin-top:6px;padding:6px 8px;border-radius:7px;font-size:10.5px;background:rgba(245,158,11,0.12);border:1px dashed rgba(245,158,11,0.45);color:#fde68a;}",
    ".v-qbtn{margin-top:6px;width:100%;padding:6px;border-radius:7px;border:1px solid rgba(251,113,133,0.45);background:rgba(225,29,72,0.18);color:#ffe4e6;font-size:11px;font-weight:600;cursor:pointer;}",
    ".v-wopt{width:100%;text-align:left;padding:8px 10px;border-radius:9px;margin-bottom:6px;background:var(--panel2);border:1px solid var(--border);color:var(--text);cursor:pointer;font-size:11.5px;}",
    ".v-wopt.sel{border-color:#fbbf24;background:rgba(245,158,11,0.17);color:#fff;font-weight:600;}",
    ".v-bmitem{padding:8px 10px;border-radius:10px;background:rgba(245,158,11,0.09);border:1px solid rgba(245,158,11,0.3);margin-bottom:7px;font-size:11.5px;}",
    ".v-dock{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:480px;padding:10px 13px calc(10px + env(safe-area-inset-bottom));background:rgba(9,6,14,0.95);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-top:1px solid rgba(251,113,133,0.28);display:flex;align-items:center;gap:10px;z-index:40;}",
    ".v-lcnt{font-size:11px;color:var(--muted);white-space:nowrap;}",
    ".v-lcnt b{color:var(--accent-soft);}",
    ".v-rbtn{flex:1;padding:10px 14px;border-radius:11px;border:none;cursor:pointer;background:linear-gradient(135deg,#e11d48,#9f1239);color:#fff;font-weight:700;font-size:12.5px;letter-spacing:.3px;box-shadow:0 4px 18px rgba(225,29,72,0.45);}",
    ".v-mask{display:none;position:fixed;inset:0;background:rgba(0,0,0,0.82);z-index:60;align-items:flex-end;justify-content:center;}",
    ".v-mask.show{display:flex;}",
    ".v-sheet{width:100%;max-width:480px;background:#140f1c;border-radius:18px 18px 0 0;border-top:1px solid rgba(251,113,133,0.4);padding:14px 14px 20px;max-height:86vh;display:flex;flex-direction:column;}",
    ".v-rarea{width:100%;min-height:240px;max-height:48vh;background:#08060c;border:1px solid var(--border);border-radius:10px;padding:10px;color:#f8fafc;font-size:11.8px;line-height:1.62;resize:none;outline:none;font-family:inherit;-webkit-overflow-scrolling:touch;}",
    ".v-macts{display:flex;gap:8px;margin-top:10px;}",
    ".v-cbtn{flex:1;padding:10px;border-radius:10px;border:none;background:var(--accent);color:#fff;font-weight:700;font-size:12.5px;cursor:pointer;}",
    ".v-xbtn{padding:10px 14px;border-radius:10px;border:1px solid var(--border);background:var(--panel2);color:#cbd5e1;font-size:12px;cursor:pointer;}"
  ].join("\n");

  var styleEl = document.createElement("style");
  styleEl.textContent = CSS;
  document.head.appendChild(styleEl);

  var root = document.getElementById("velvet-root") || document.getElementById("prism-root") || document.body;
  root.innerHTML =
    '<div class="v-app">' +
      '<div class="v-top">' +
        '<div class="v-brand"><span class="v-dot"></span><div><span class="v-btitle">VELVET ROOM · 午夜私映 v3</span><span class="v-bsub" id="v-room"></span></div></div>' +
        '<div class="v-tright">' +
          '<div class="v-chip">♥ <span id="v-bpm">' + state.bpm + '</span></div>' +
          '<div class="v-chip" style="background:rgba(56,189,248,0.12);border-color:rgba(56,189,248,0.3);color:#7dd3fc;">理智 <span id="v-tsan">' + state.sanity + '</span>%</div>' +
          '<button class="v-boss" id="v-boss">📺 伪装</button>' +
        '</div>' +
      '</div>' +
      '<div class="v-stage">' +
        '<div class="v-screen" id="v-scr">' +
          '<div class="v-glow" id="v-glow"></div><div class="v-grain"></div><div class="v-vig"></div><div class="v-dm" id="v-dm"></div>' +
          '<div class="v-hud">' +
            '<div class="v-htop"><span class="v-code" id="v-code"></span><span class="v-env" id="v-env"></span><button class="v-zbtn" id="v-zbtn">🔍 特写</button></div>' +
            '<div class="v-center">' +
              '<div class="v-meta-row"><span class="v-stag" id="v-stag"></span><span class="v-cam" id="v-cam"></span></div>' +
              '<div class="v-vis" id="v-vis"></div>' +
              '<div class="v-aud-strip" id="v-auds"></div>' +
            '</div>' +
            '<div><div class="v-sub" id="v-sub"></div><div class="v-wrow"><div class="v-bars"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div><span id="v-ast"></span></div></div>' +
          '</div>' +
          '<div class="v-disguise"><div style="display:flex;justify-content:space-between;font-size:10px;color:#7dd3fc;"><span>BBC EARTH · 4K 野生动物纪录片</span><span>● 正在播放</span></div><div style="text-align:center;"><div style="font-size:15px;font-weight:700;color:#e0f2fe;margin-bottom:4px;">《青藏高原冬季牦牛迁徙实录》</div><div style="font-size:11.5px;color:#bae6fd;opacity:.88;">“零下三十度的寒风里，领头公牦牛正带领族群缓慢翻越冰川……”</div></div><div style="font-size:10px;color:#93c5fd;text-align:center;">（防社死伪装已开启 · 再点右上角「📺 切回」恢复私映）</div></div>' +
          '<div class="v-blackout"><div style="font-size:22px;margin-bottom:6px;">🖤</div><div style="font-size:14.5px;font-weight:700;color:#ffe4e6;margin-bottom:4px;">电影已被你直接按熄</div><div style="font-size:11.5px;color:#fda4af;max-width:86%;">“不看了……屏幕里演的哪有我们亲自来带感？”<br>房间彻底暗下来，只剩滚烫呼吸。快点下方生成回执交给TA！</div></div>' +
          '<div class="v-toast" id="v-toast"></div>' +
        '</div>' +
      '</div>' +
      '<div class="v-card">' +
        '<div class="v-pwrap"><div class="v-ptrack" id="v-ptrack"><div class="v-pfill" id="v-pfill"></div><div id="v-hdots"></div></div><div class="v-trow"><span id="v-ct">00:00</span><span id="v-ftm" style="color:#ffe4e6;font-weight:700;"></span><span id="v-dt">00:00</span></div></div>' +
        '<div class="v-hchips" id="v-hchips"></div>' +
        '<div class="v-stepbar"><button class="v-stepbtn" id="v-prev">⏮ 上一高能</button><button class="v-bmbtn" id="v-bm">📌 标记：下次照着做</button><button class="v-stepbtn" id="v-next">下一高能 ⏭</button></div>' +
        '<div class="v-cbtns"><button class="v-play" id="v-play">▶ 开始播放正片</button><button class="v-mbtn" id="v-spd">1.0x</button><button class="v-mbtn" id="v-vol">🔊 55%</button><button class="v-mbtn on" id="v-dmbtn">💬 弹幕开</button><button class="v-mbtn" id="v-loop">🔁 循环</button></div>' +
      '</div>' +
      '<div class="v-card">' +
        '<div class="v-shd"><span class="v-stitle">🕯️ 光影布景 · 姿势 · 7款助兴道具</span><span class="v-ssub">实时计入回执</span></div>' +
        '<span class="v-slbl" style="margin-top:0;">房间灯光氛围</span><div class="v-prow" id="v-lights"></div>' +
        '<span class="v-slbl">贴贴姿势 & 音频</span><div class="v-prow" id="v-posts" style="margin-bottom:5px;"></div><div class="v-prow" id="v-audsRow"></div>' +
        '<span class="v-slbl">手边助兴小道具（点击即用）</span><div class="v-prow" id="v-props"></div>' +
      '</div>' +
      '<div class="v-card">' +
        '<div class="v-shd"><span class="v-stitle">🔥 双人拉扯互动台（10招调戏）</span><span class="v-ssub" id="v-tlbl">阶段：微醺试探</span></div>' +
        '<div class="v-mgrid">' +
          '<div class="v-mbox"><div class="v-mtop"><span style="color:#fda4af;">空气热度</span><b id="v-tpct" style="color:#fde68a;">34%</b></div><div class="v-bbg"><div class="v-bheat" id="v-tbar" style="width:34%;"></div></div></div>' +
          '<div class="v-mbox"><div class="v-mtop"><span style="color:#7dd3fc;">他的理智防线</span><b id="v-spct" style="color:#bae6fd;">' + state.sanity + '%</b></div><div class="v-bbg"><div class="v-bsan" id="v-sbar" style="width:' + state.sanity + '%;"></div></div></div>' +
        '</div>' +
        '<div class="v-ttags"><span class="v-ttag" id="v-gaze">👁️ 视线：落在银幕，余光勾着你</span><span class="v-ttag" id="v-breath">💨 呼吸：平稳偏慢</span><span class="v-ttag" id="v-hand">✋ 手掌：虚搭在毯子边缘</span></div>' +
        '<div class="v-hint" id="v-hint">' + esc(CFG.charMood || (charName + "靠在床头，修长手指搭着遥控器，嘴上说陪你随便挑一部看，眼神却早就暗了几分。")) + '</div>' +
        '<div class="v-agrid" id="v-agrid"></div>' +
        '<div class="v-wform"><input class="v-winp" id="v-winp" placeholder="凑到他耳边小声评价画面，或说句撩他的话..." /><button class="v-sbtn" id="v-wsend">附耳说</button></div>' +
      '</div>' +
      '<div class="v-card">' +
        '<div class="v-tabs" id="v-tabs">' +
          '<button class="v-tbtn active" data-t="pick">🎬 片库</button>' +
          '<button class="v-tbtn" data-t="history">🕵️ 私藏</button>' +
          '<button class="v-tbtn" data-t="bm">📌 复刻(0)</button>' +
          '<button class="v-tbtn" data-t="wager">🎲 赌局</button>' +
          '<button class="v-tbtn" data-t="custom">🔎 搜XP</button>' +
        '</div>' +
        '<div id="v-tbody"></div>' +
      '</div>' +
      '<div class="v-dock"><div class="v-lcnt">已记录 <b id="v-lcnt">0</b> 项互动</div><button class="v-rbtn" id="v-openr">📋 生成并复制观影回执发给TA</button></div>' +
      '<div class="v-mask" id="v-mask"><div class="v-sheet"><div class="v-shd"><span style="font-weight:700;font-size:13.5px;color:#ffe4e6;">🎬 沉浸观影回执 · VELVET ROOM v3</span><span style="font-size:10.5px;color:var(--muted);">复制后发给TA接戏</span></div><textarea class="v-rarea" id="v-rtxt" readonly></textarea><div class="v-macts"><button class="v-xbtn" id="v-closer">继续折腾TA</button><button class="v-cbtn" id="v-copyr">📋 一键复制完整回执</button></div></div></div>' +
    '</div>';

  function $(id){ return document.getElementById(id); }
  $("v-room").textContent = roomTitle;

  function updateTabCounts(){
    var pickN = FILMS.filter(function(f){ return f.cat !== "history"; }).length;
    var histN = FILMS.filter(function(f){ return f.cat === "history"; }).length;
    var btns = $("v-tabs").querySelectorAll(".v-tbtn");
    btns[0].textContent = "🎬 片库(" + pickN + ")";
    btns[1].textContent = "🕵️ 私藏(" + histN + ")";
    btns[2].textContent = "📌 复刻(" + state.bookmarks.length + ")";
  }

  function addLog(text){
    var f = FILMS[state.filmIdx];
    state.logs.push("[" + fmt(state.curSec) + " · " + f.title + "] " + text);
    $("v-lcnt").textContent = state.logs.length;
  }

  function toast(msg){
    var el = $("v-toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(function(){ el.classList.remove("show"); }, 2600);
  }

  function bump(dBpm, dTen, dSan, hint){
    state.bpm = Math.min(160, Math.max(70, state.bpm + (dBpm||0)));
    state.tension = Math.min(100, Math.max(15, state.tension + (dTen||0)));
    state.sanity = Math.max(0, Math.min(100, state.sanity + (dSan||0)));
    $("v-bpm").textContent = state.bpm;
    $("v-tsan").textContent = state.sanity;
    $("v-spct").textContent = state.sanity + "%";
    $("v-sbar").style.width = state.sanity + "%";
    $("v-tpct").textContent = state.tension + "%";
    $("v-tbar").style.width = state.tension + "%";
    $("v-tlbl").textContent = state.sanity <= 15 ? "阶段：防线彻底崩盘（危险！）" : state.tension < 48 ? "阶段：微醺试探" : state.tension < 74 ? "阶段：呼吸发沉" : "阶段：空气烧烫·一触即发";
    if(state.sanity > 65){
      $("v-gaze").textContent = "👁️ 视线：落在银幕，余光勾着你";
      $("v-breath").textContent = "💨 呼吸：克制平稳";
      $("v-hand").textContent = "✋ 手掌：虚搭在毯子边缘";
    } else if(state.sanity > 40){
      $("v-gaze").textContent = "👁️ 视线：一半看片，一半盯你唇瓣";
      $("v-breath").textContent = "💨 呼吸：明显变沉，喉结轻滚";
      $("v-hand").textContent = "✋ 手掌：已顺势扣住你腰侧";
    } else if(state.sanity > 15){
      $("v-gaze").textContent = "👁️ 视线：彻底移开银幕，暗沉锁死你";
      $("v-breath").textContent = "💨 呼吸：滚烫紊乱，喷在你耳侧";
      $("v-hand").textContent = "✋ 手掌：指腹正摩挲你发烫的腰窝";
    } else {
      $("v-gaze").textContent = "👁️ 视线：眼尾泛红，克制彻底断线";
      $("v-breath").textContent = "💨 呼吸：急促沙哑，忍到极限";
      $("v-hand").textContent = "✋ 手掌：已扣紧你的手腕/后颈";
    }
    if(hint) $("v-hint").textContent = hint.replace(/他/g, charName === "他" ? "他" : charName);
  }

  function getActiveHotspot(){
    var f = FILMS[state.filmIdx];
    var h = f.hotspots[0], idx = 0;
    for(var i = 0; i < f.hotspots.length; i++){
      if(state.curSec >= f.hotspots[i].t){ h = f.hotspots[i]; idx = i; }
    }
    return { h: h, idx: idx };
  }

  function spawnDanmaku(){
    if(!state.playing || !state.dmOn || state.disguised || state.blackout) return;
    var layer = $("v-dm");
    var el = document.createElement("div");
    el.className = "v-dmi" + (Math.random() < 0.36 ? " hot" : "");
    el.textContent = DANMAKU_POOL[Math.floor(Math.random() * DANMAKU_POOL.length)];
    el.style.top = (6 + Math.floor(Math.random() * 64)) + "px";
    layer.appendChild(el);
    setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 7400);
  }

  function updateEnvBanner(){
    $("v-env").textContent = LIGHTS[state.lightIdx].name.slice(2) + " · " + POSTURES[state.postureIdx].slice(2) + " · " + AUDIOS[state.audioIdx].slice(2);
  }

  function renderFilm(){
    var f = FILMS[state.filmIdx];
    $("v-code").textContent = f.code + " · " + f.heat;
    $("v-ftm").textContent = f.title;
    $("v-dt").textContent = fmt(f.durSec);
    $("v-glow").style.background = f.glow;
    updateEnvBanner();

    var dots = "", chips = "";
    f.hotspots.forEach(function(h, i){
      var pct = Math.min(96, Math.max(4, (h.t / f.durSec) * 100));
      var isPeak = h.intensity >= 5;
      dots += '<div class="v-hdot ' + (isPeak?"peak":"") + '" style="left:' + pct + '%" data-hs="' + i + '" title="' + esc(h.label) + '"></div>';
      chips += '<button class="v-hchip ' + (isPeak?"peak":"") + '" data-hs="' + i + '">' + (isPeak?"🔥":"✨") + ' ' + esc(h.label) + '</button>';
    });
    $("v-hdots").innerHTML = dots;
    $("v-hchips").innerHTML = chips;
    document.querySelectorAll("[data-hs]").forEach(function(el){
      el.onclick = function(e){
        e.stopPropagation();
        jumpHotspot(parseInt(el.getAttribute("data-hs"), 10));
      };
    });
    updateDisplay();
  }

  function updateDisplay(){
    var f = FILMS[state.filmIdx];
    var pct = (state.curSec / f.durSec) * 100;
    $("v-pfill").style.width = Math.min(100, pct) + "%";
    $("v-ct").textContent = fmt(state.curSec);

    var act = getActiveHotspot();
    var h = act.h, idx = act.idx;
    var flames = "";
    for(var k=0;k<h.intensity;k++) flames += "🔥";

    if(state.curSec === 0 && !state.playing){
      $("v-stag").textContent = "READY · 共 " + f.hotspots.length + " 处高能节点";
      $("v-cam").textContent = f.style;
      $("v-vis").textContent = f.desc;
      $("v-auds").textContent = "🎧 点击下方播放或任意高能节点，开启近场双耳氛围收音";
      $("v-sub").textContent = "「 窗帘已拉紧，屏幕暗红微光映亮两个人的侧脸 」";
    } else {
      $("v-stag").textContent = (state.playing ? "PLAYING" : "PAUSED") + " · " + h.label + " " + flames;
      $("v-cam").textContent = "🎥 " + h.camera;
      $("v-vis").textContent = h.visual;
      $("v-auds").textContent = "🎧 收音：" + h.audio;
      $("v-sub").textContent = h.sub;
    }

    document.querySelectorAll(".v-hchip").forEach(function(c, i){
      c.classList.toggle("active", i === idx && (state.playing || state.curSec > 0));
    });

    var bmKey = f.id + "_" + idx;
    var isBm = state.bookmarks.some(function(b){ return b.key === bmKey; });
    $("v-bm").classList.toggle("saved", isBm);
    $("v-bm").textContent = isBm ? "📌 已收进复刻清单 ✓" : "📌 标记：下次照着做";

    var vol = VOLS[state.volIdx];
    var audTxt = state.audioIdx === 2 || vol === 0 ? "静音只看画面" : ("近场收音 " + (44 + Math.round(vol * 0.44)) + "dB");
    $("v-ast").textContent = (state.playing ? audTxt : "已暂停") + " · " + SPEEDS[state.speedIdx] + "x · " + (state.dmOn ? "弹幕开" : "弹幕关");
  }

  function jumpHotspot(idx){
    var f = FILMS[state.filmIdx];
    if(idx < 0) idx = f.hotspots.length - 1;
    if(idx >= f.hotspots.length) idx = 0;
    var h = f.hotspots[idx];
    if(state.blackout){ state.blackout = false; $("v-scr").classList.remove("blackout"); }
    state.curSec = h.t;
    if(!state.playing) togglePlay(true);
    updateDisplay();
    var p = h.intensity >= 5 ? 9 : 6;
    bump(p, p + 2, -p, h.reaction);
    addLog("跳至高能节点【" + h.label + "】（" + h.camera + "｜" + h.visual.slice(0, 32) + "…）");
    toast("🔥 空降节点：" + h.label);
  }

  function togglePlay(force){
    if(state.blackout && force !== false){ state.blackout = false; $("v-scr").classList.remove("blackout"); }
    state.playing = typeof force === "boolean" ? force : !state.playing;
    $("v-scr").classList.toggle("playing", state.playing);
    $("v-play").textContent = state.playing ? "⏸ 暂停画面" : "▶ 继续播放";
    clearInterval(state.timer);
    clearInterval(state.dmTimer);
    if(state.playing){
      if(state.curSec === 0){
        state.curSec = FILMS[state.filmIdx].hotspots[0].t;
        addLog("开始与" + charName + "一起放映《" + FILMS[state.filmIdx].title.replace(/[《》]/g,"") + "》");
      }
      spawnDanmaku();
      state.dmTimer = setInterval(spawnDanmaku, 2500);
      state.timer = setInterval(function(){
        var f = FILMS[state.filmIdx];
        state.curSec += Math.round(SPEEDS[state.speedIdx] * 3);
        if(state.curSec >= f.durSec){
          state.curSec = state.loopOn ? f.hotspots[Math.max(0, f.hotspots.length - 2)].t : f.durSec;
          if(!state.loopOn) togglePlay(false);
        }
        if(Math.random() < 0.35) bump(1, 1, -1);
        updateDisplay();
      }, 1000);
    }
    updateDisplay();
  }

  function renderEnv(){
    $("v-lights").innerHTML = LIGHTS.map(function(l, i){
      return '<button class="v-pill ' + (i===state.lightIdx?"active":"") + '" data-lt="' + i + '">' + l.name + '</button>';
    }).join("");
    $("v-posts").innerHTML = POSTURES.map(function(p, i){
      return '<button class="v-pill ' + (i===state.postureIdx?"active":"") + '" data-ps="' + i + '">' + p + '</button>';
    }).join("");
    $("v-audsRow").innerHTML = AUDIOS.map(function(a, i){
      return '<button class="v-pill ' + (i===state.audioIdx?"active":"") + '" data-au="' + i + '">' + a + '</button>';
    }).join("");
    $("v-props").innerHTML = PROPS.map(function(pr, i){
      var u = state.usedProps.indexOf(pr.id) !== -1;
      return '<button class="v-prop ' + (u?"used":"") + '" data-pr="' + i + '">' + pr.name + (u?" ✓":"") + '</button>';
    }).join("");

    document.querySelectorAll("[data-lt]").forEach(function(b){
      b.onclick = function(){
        state.lightIdx = parseInt(b.getAttribute("data-lt"), 10);
        var l = LIGHTS[state.lightIdx];
        document.documentElement.style.setProperty("--room-glow", l.g1);
        document.documentElement.style.setProperty("--room-glow2", l.g2);
        renderEnv(); updateEnvBanner();
        addLog("将房间光影切换为【" + l.name + "】");
        toast("光影已切：" + l.name);
      };
    });
    document.querySelectorAll("[data-ps]").forEach(function(b){
      b.onclick = function(){
        state.postureIdx = parseInt(b.getAttribute("data-ps"), 10);
        renderEnv(); updateEnvBanner();
        var spicy = state.postureIdx === 4;
        bump(spicy ? 11 : 4, spicy ? 14 : 6, spicy ? -12 : -5, spicy ? ("你直接跨坐到他腿上挡住大半银幕，" + charName + "呼吸一滞，大掌瞬间稳稳托住你的腰窝。") : null);
        addLog("换了个观影姿势：【" + POSTURES[state.postureIdx] + "】");
        toast("姿势已换：" + POSTURES[state.postureIdx]);
      };
    });
    document.querySelectorAll("[data-au]").forEach(function(b){
      b.onclick = function(){
        state.audioIdx = parseInt(b.getAttribute("data-au"), 10);
        renderEnv(); updateEnvBanner(); updateDisplay();
        bump(state.audioIdx === 1 ? 5 : 2, 5, -4);
        addLog("切换音频模式为【" + AUDIOS[state.audioIdx] + "】");
        toast("音频已切：" + AUDIOS[state.audioIdx]);
      };
    });
    document.querySelectorAll("[data-pr]").forEach(function(b){
      b.onclick = function(){
        var pr = PROPS[parseInt(b.getAttribute("data-pr"), 10)];
        if(state.usedProps.indexOf(pr.id) === -1) state.usedProps.push(pr.id);
        renderEnv();
        bump(pr.bpm, pr.ten, pr.san, "你拿起了" + pr.name.slice(2) + "，卧室里的暧昧气息瞬间变得黏腻滚烫。");
        addLog(pr.log);
        toast("✨ 使用助兴道具：" + pr.name);
      };
    });
  }

  function renderActions(){
    $("v-agrid").innerHTML = ACTIONS.map(function(a, i){
      return '<button class="v-abtn ' + (a.danger?"danger":"") + '" data-act="' + i + '"><span class="v-at">' + a.t + '</span><span class="v-ad">' + a.d + '</span></button>';
    }).join("");
    document.querySelectorAll("[data-act]").forEach(function(b){
      b.onclick = function(){
        var a = ACTIONS[parseInt(b.getAttribute("data-act"), 10)];
        if(a.id === "pause_tease" && state.playing) togglePlay(false);
        if(a.id === "vol_up"){ state.volIdx = Math.min(VOLS.length - 1, state.volIdx + 1); $("v-vol").textContent = "🔊 " + VOLS[state.volIdx] + "%"; updateDisplay(); }
        if(a.id === "share_pod"){ state.audioIdx = 1; renderEnv(); updateEnvBanner(); updateDisplay(); }
        if(a.id === "blackout"){ togglePlay(false); state.blackout = true; $("v-scr").classList.add("blackout"); }
        bump(a.bpm, a.ten, a.san, a.hint);
        addLog(a.log);
        toast("🔥 " + a.t.slice(2));
      };
    });
  }

  function renderTab(){
    var body = $("v-tbody");
    if(state.tab === "bm"){
      if(!state.bookmarks.length){
        body.innerHTML = '<div style="text-align:center;padding:18px 10px;color:var(--muted);font-size:11.5px;">还没有标记喜欢的名场面～<br>看片时点银幕下方 <b style="color:#fde68a;">📌 标记：下次照着做</b>，会自动收进这里并写进回执逼 ' + esc(charName) + ' 兑现！</div>';
        return;
      }
      body.innerHTML = state.bookmarks.map(function(b, i){
        return '<div class="v-bmitem"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><b style="color:#fde68a;">📌 ' + esc(b.title) + ' · ' + esc(b.label) + '</b><button class="v-zbtn" data-delbm="' + i + '">移除</button></div><div style="color:#ffe4e6;font-size:11px;">' + esc(b.visual) + '</div></div>';
      }).join("");
      body.querySelectorAll("[data-delbm]").forEach(function(btn){
        btn.onclick = function(){
          state.bookmarks.splice(parseInt(btn.getAttribute("data-delbm"),10), 1);
          updateTabCounts(); updateDisplay(); renderTab();
        };
      });
      return;
    }

    if(state.tab === "wager"){
      body.innerHTML =
        (state.activeWager ? '<div style="padding:8px 10px;border-radius:9px;background:rgba(245,158,11,0.15);border:1px solid rgba(245,158,11,0.45);color:#fef3c7;font-size:11.5px;margin-bottom:8px;">⚡ <b>生效中赌约：</b>' + esc(state.activeWager.rule) + '<br>💥 <b>败者惩罚：</b>' + esc(state.activeWager.penalty) + '</div>' : '') +
        WAGERS.map(function(w, i){
          var sel = state.activeWager && state.activeWager.id === w.id;
          return '<button class="v-wopt ' + (sel?"sel":"") + '" data-wg="' + i + '"><div>🎯 <b>规则：</b>' + esc(w.rule) + '</div><div style="font-size:10.5px;color:#fda4af;margin-top:3px;">🔥 惩罚：' + esc(w.penalty) + '</div></button>';
        }).join("") +
        '<div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border);">' +
          '<div style="font-size:11px;color:var(--muted);margin-bottom:5px;">✍️ 或者自定义你们的专属赌注与惩罚：</div>' +
          '<div class="v-wform" style="margin-top:0;"><input class="v-winp" id="v-cw-rule" placeholder="输入自定义赌局规则与惩罚..." /><button class="v-sbtn" id="v-cw-btn">立下赌约</button></div>' +
        '</div>';
      body.querySelectorAll("[data-wg]").forEach(function(btn){
        btn.onclick = function(){
          var w = WAGERS[parseInt(btn.getAttribute("data-wg"), 10)];
          state.activeWager = w; renderTab();
          bump(9, 12, -11, "听见你定下的赌约，" + charName + "挑了挑眉，眼底烧起胜负欲：“输了可不许反悔。”");
          addLog("向" + charName + "发起【观影忍耐赌局】：规则「" + w.rule + "」｜惩罚「" + w.penalty + "」");
          toast("🎲 赌局已生效！看谁先破功");
        };
      });
      $("v-cw-btn").onclick = function(){
        var txt = $("v-cw-rule").value.trim();
        if(!txt) return;
        state.activeWager = { id:"custom", rule:txt, penalty:"按约定当场兑现，绝不许耍赖" };
        renderTab();
        bump(10, 14, -12, "听见你亲口拟定的私密赌约，" + charName + "低笑一声，指腹摩挲着你的下颌：“这么会玩？”");
        addLog("向" + charName + "立下自定义观影赌约：「" + txt + "」");
        toast("🎲 自定义赌约已生效！");
      };
      return;
    }

    if(state.tab === "custom"){
      var tags = ["禁欲西装破戒","真丝蒙眼听声","落地镜前对视","湿热浴室水汽","雨夜逼仄车内","办公桌反差","冰火温差","领带束腕","双耳ASMR哄劝","雪夜私汤","复古港风汗湿","事后温柔哄睡"];
      body.innerHTML =
        '<div style="font-size:11.5px;color:var(--muted);margin-bottom:8px;">敲下想和 ' + esc(charName) + ' 看的 XP 关键词或自创片名，直接现场生成一部可播影片挂载进银幕！</div>' +
        '<div class="v-prow" style="margin-bottom:9px;">' + tags.map(function(t){ return '<button class="v-pill" data-ctag="' + t + '">#' + t + '</button>'; }).join("") + '</div>' +
        '<div class="v-wform" style="margin-top:0;"><input class="v-winp" id="v-csinp" placeholder="输入自定义 XP / 剧情关键词..." /><button class="v-sbtn" id="v-csbtn">立即点播</button></div>';
      body.querySelectorAll("[data-ctag]").forEach(function(b){
        b.onclick = function(){ $("v-csinp").value = b.getAttribute("data-ctag"); };
      });
      $("v-csbtn").onclick = function(){
        var q = $("v-csinp").value.trim();
        if(!q) return;
        var nf = {
          id:"cust_" + Date.now(), code:"XP-" + Math.floor(100+Math.random()*899),
          title:"《私人定制：" + q + "》", durSec:2160, heat:"🌶️🌶️🌶️🌶️🌶️", cat:"pick", style:"定制点播",
          tags:["#" + q,"#私人点播","#高能直奔主题"],
          desc:"由" + userName + "当着" + charName + "的面亲自搜词点播的定制私映影片，主题直击【" + q + "】。",
          glow: GLOWS[Math.floor(Math.random()*GLOWS.length)],
          hotspots:[
            {t:180,label:"03:00 主题入戏",intensity:3,camera:"暗光特写",visual:"围绕【" + q + "】展开的慢镜头试探，呼吸与光影迅速拉近到危险距离。",audio:"逐渐沉重的呼吸声与近场衣料摩挲",sub:"“……特意搜这个来看，你是想暗示我什么？”",reaction:charName + "看见你亲手敲下的【#" + q + "】，低笑了一声，眼神意味深长。"},
            {t:720,label:"12:00 气氛升温",intensity:4,camera:"慢放微距",visual:"克制防线在【" + q + "】的氛围里彻底松动，每一次触碰都带着令人发颤的滚烫力道。",audio:"清晰吞咽声、细碎轻吟与紊乱心跳",sub:"“别躲……这不是你刚才亲自点开要看的吗？”",reaction:charName + "扣在你腰侧的掌心温度明显飙高。"},
            {t:1380,label:"23:00 极致高能",intensity:5,camera:"失焦特写 · 高能巅峰",visual:"【" + q + "】迎来最令人屏息的高能名场面，节奏彻底失控，连眼尾都染满潮红。",audio:"超高密近场喘息收音，建议调低音量或戴耳机",sub:"“[压抑不住的失控喘息与低哑呼唤]”",reaction:charName + "几乎已经不看屏幕，灼热视线死死锁着你。"},
            {t:1920,label:"32:00 事后余温",intensity:3,camera:"暖光柔焦",visual:"潮热过后相拥平复呼吸，指尖交缠留恋着未散的余温。",audio:"温柔吻声与贴耳低哄",sub:"“看完了……现在换我们自己来试试？”",reaction:charName + "凑近你耳畔，哑声问你满不满意。"}
          ]
        };
        FILMS.unshift(nf);
        state.filmIdx = 0; state.curSec = 180;
        updateTabCounts(); renderFilm(); togglePlay(true);
        bump(10, 14, -12, "看见你亲手搜并点播了【#" + q + "】，" + charName + "喉间溢出低笑：“原来你背地里喜欢这种？”");
        addLog("当着" + charName + "的面在搜索栏点播了自定义癖好影片《私人定制：" + q + "》");
        toast("🔎 已上架并放映：#" + q);
        $("v-csinp").value = "";
      };
      return;
    }

    // 片库或私藏列表
    var isHist = state.tab === "history";
    var baseList = FILMS.map(function(f, idx){ return { f: f, idx: idx }; }).filter(function(x){
      return isHist ? x.f.cat === "history" : x.f.cat !== "history";
    });
    var filterBar = "";
    if(!isHist){
      var styles = ["全部"];
      baseList.forEach(function(x){ if(styles.indexOf(x.f.style) === -1) styles.push(x.f.style); });
      if(styles.length > 2){
        filterBar = '<div class="v-prow" style="margin-bottom:8px;">' + styles.map(function(st){
          return '<button class="v-pill ' + (state.styleFilter===st?"active":"") + '" data-sf="' + esc(st) + '">' + esc(st) + '</button>';
        }).join("") + '</div>';
      }
      if(state.styleFilter !== "全部"){
        baseList = baseList.filter(function(x){ return x.f.style === state.styleFilter; });
      }
    }

    body.innerHTML = filterBar + '<div class="v-flist">' + baseList.map(function(x){
      var f = x.f;
      return '<div class="v-fcard ' + (x.idx===state.filmIdx?"active":"") + '" data-fidx="' + x.idx + '">' +
        '<div class="v-ftop"><span class="v-ftitle">' + esc(f.title) + '</span><span class="v-fcode">' + esc(f.code) + ' · ' + esc(f.heat) + '</span></div>' +
        '<div class="v-ftags"><span class="v-ftag" style="color:#fda4af;">' + esc(f.style) + '</span>' + f.tags.map(function(t){ return '<span class="v-ftag">' + esc(t) + '</span>'; }).join("") + '</div>' +
        '<div class="v-fdesc">' + esc(f.desc) + '</div>' +
        '<div class="v-ffoot"><span>⏱ ' + fmt(f.durSec) + ' · 🔥 ' + f.hotspots.length + ' 个高能节点</span><span>' + (x.idx===state.filmIdx?"● 正在放映":"点击播放 ▶") + '</span></div>' +
        (f.historyNote ? '<div class="v-hstamp">' + esc(f.historyNote) + '</div><button class="v-qbtn" data-qidx="' + x.idx + '">💬 当面拷问' + esc(charName) + '：昨晚怎么看到一半还反复重播？</button>' : '') +
      '</div>';
    }).join("") + '</div>';

    body.querySelectorAll("[data-sf]").forEach(function(b){
      b.onclick = function(){ state.styleFilter = b.getAttribute("data-sf"); renderTab(); };
    });
    body.querySelectorAll("[data-qidx]").forEach(function(btn){
      btn.onclick = function(e){
        e.stopPropagation();
        var f = FILMS[parseInt(btn.getAttribute("data-qidx"), 10)];
        bump(12, 15, -14, "被你拿着播放留痕当面审讯，" + charName + "耳根一路红到颈侧，干脆一把把你拉进怀里堵住你的调侃。");
        addLog("举着私藏观影记录当面拷问" + charName + "关于《" + f.title.replace(/[《》]/g,"") + "》的留痕（" + f.historyNote + "）");
        toast("🕵️ 已触发当面抓包拷问！");
      };
    });
    body.querySelectorAll("[data-fidx]").forEach(function(card){
      card.onclick = function(){
        var idx = parseInt(card.getAttribute("data-fidx"), 10);
        state.filmIdx = idx;
        var f = FILMS[idx];
        state.curSec = f.resumeSec || f.hotspots[0].t;
        if(state.blackout){ state.blackout = false; $("v-scr").classList.remove("blackout"); }
        renderFilm(); renderTab();
        if(f.cat === "history"){
          bump(11, 15, -13, "被你当场点开私藏的观影记录，" + charName + "耳尖烧得通红，下意识想遮住屏幕却被你躲开。");
          addLog("翻出并当场点播了" + charName + "的私藏影片《" + f.title.replace(/[《》]/g,"") + "》（" + f.historyNote + "）");
          toast("🕵️ 抓包播放：" + f.title);
        } else {
          addLog("切换今晚片单为《" + f.title.replace(/[《》]/g,"") + "》（" + f.tags.slice(0,3).join(" ") + "）");
          toast("🎬 切换影片：" + f.title);
        }
        togglePlay(true);
      };
    });
  }

  // 事件绑定
  $("v-play").onclick = function(){ togglePlay(); };
  $("v-prev").onclick = function(){ jumpHotspot(getActiveHotspot().idx - 1); };
  $("v-next").onclick = function(){ jumpHotspot(getActiveHotspot().idx + 1); };
  $("v-bm").onclick = function(){
    var f = FILMS[state.filmIdx], act = getActiveHotspot(), h = act.h;
    var key = f.id + "_" + act.idx;
    var exist = -1;
    for(var i=0;i<state.bookmarks.length;i++){ if(state.bookmarks[i].key === key){ exist = i; break; } }
    if(exist !== -1){
      state.bookmarks.splice(exist, 1);
      toast("已从复刻清单移除");
    } else {
      state.bookmarks.push({ key: key, title: f.title, label: h.label, visual: h.visual, camera: h.camera });
      bump(12, 15, -12, "看见你当着他的面把这幕标进了【下次照着做】清单，" + charName + "眼底瞬间烧得滚烫：“还等下次？”");
      addLog("当着" + charName + "的面把高能分镜【" + h.label + "】标记进了《下次照着做》复刻清单（画面：" + h.visual.slice(0,26) + "…）");
      toast("📌 已加入《下次照着做》！他的理智 -12%");
    }
    updateTabCounts(); updateDisplay();
    if(state.tab === "bm") renderTab();
  };
  $("v-zbtn").onclick = function(){
    state.zoomOn = !state.zoomOn;
    $("v-scr").classList.toggle("zoomed", state.zoomOn);
    $("v-zbtn").classList.toggle("on", state.zoomOn);
    $("v-zbtn").textContent = state.zoomOn ? "🔍 还原" : "🔍 特写";
    if(state.zoomOn) addLog("凑近屏幕切成了【贴近特写模式】，仔细端详着画面细节");
  };
  $("v-spd").onclick = function(){
    state.speedIdx = (state.speedIdx + 1) % SPEEDS.length;
    var sp = SPEEDS[state.speedIdx];
    $("v-spd").textContent = sp + "x";
    $("v-spd").classList.toggle("on", sp !== 1.0);
    addLog("将播放倍速切为【" + sp + "x" + (sp < 1 ? " 慢放细品" : sp >= 1.5 ? " 快进直奔高能" : "") + "】");
    updateDisplay();
  };
  $("v-vol").onclick = function(){
    state.volIdx = (state.volIdx + 1) % VOLS.length;
    var v = VOLS[state.volIdx];
    $("v-vol").textContent = v === 0 ? "🔇 静音" : ("🔊 " + v + "%");
    addLog("把影片音量调成了【" + (v === 0 ? "静音" : v + "%") + "】");
    if(v >= 80) bump(6, 9, -8, "清晰暧昧的音效铺满卧室每个角落，空气彻底烫了起来。");
    updateDisplay();
  };
  $("v-dmbtn").onclick = function(){
    state.dmOn = !state.dmOn;
    $("v-dmbtn").classList.toggle("on", state.dmOn);
    $("v-dmbtn").textContent = state.dmOn ? "💬 弹幕开" : "💬 弹幕关";
    if(!state.dmOn) $("v-dm").innerHTML = "";
    updateDisplay();
  };
  $("v-loop").onclick = function(){
    state.loopOn = !state.loopOn;
    $("v-loop").classList.toggle("on", state.loopOn);
    addLog(state.loopOn ? "开启了【高能片段单段循环】" : "关闭了片段循环");
    toast(state.loopOn ? "🔁 已开启高能循环" : "已关闭循环");
  };
  $("v-boss").onclick = function(){
    state.disguised = !state.disguised;
    $("v-scr").classList.toggle("disguised", state.disguised);
    $("v-boss").classList.toggle("active", state.disguised);
    $("v-boss").textContent = state.disguised ? "🔞 切回" : "📺 伪装";
    if(state.disguised && state.playing) togglePlay(false);
    addLog(state.disguised ? "突然按下【防社死一键伪装】，瞬间切屏成《BBC高原牦牛迁徙实录》装一脸正经" : "关掉纪录片伪装，坏笑着切回了私密影院正片");
    toast(state.disguised ? "📺 已切屏装正经！" : "🔞 已切回私映正片");
  };
  $("v-ptrack").onclick = function(e){
    var rect = this.getBoundingClientRect();
    var ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    state.curSec = Math.floor(ratio * FILMS[state.filmIdx].durSec);
    updateDisplay();
    addLog("手动将进度条拖至【" + fmt(state.curSec) + "】");
  };
  $("v-wsend").onclick = function(){
    var v = $("v-winp").value.trim();
    if(!v) return;
    addLog("凑到" + charName + "耳边，温热吐息扫过耳廓，小声说：「" + v + "」");
    bump(9, 13, -12, "你那句贴耳低语像电流一样窜下去，" + charName + "扣在你腰侧的掌心骤然发烫收紧。");
    toast("💬 附耳低语：「" + v + "」");
    $("v-winp").value = "";
  };
  $("v-tabs").querySelectorAll(".v-tbtn").forEach(function(b){
    b.onclick = function(){
      $("v-tabs").querySelectorAll(".v-tbtn").forEach(function(x){ x.classList.remove("active"); });
      b.classList.add("active");
      state.tab = b.getAttribute("data-t");
      renderTab();
    };
  });

  // 回执组装
  function buildReceipt(){
    var f = FILMS[state.filmIdx], h = getActiveHotspot().h;
    var propsTxt = state.usedProps.length ? PROPS.filter(function(p){ return state.usedProps.indexOf(p.id)!==-1; }).map(function(p){ return p.name; }).join("、") : "未使用额外道具";
    var lines = [
      "【沉浸交互回执 · 午夜双人私映室 (VELVET ROOM v3.0)】",
      "• 空间氛围：" + LIGHTS[state.lightIdx].name + "｜姿势：" + POSTURES[state.postureIdx] + "｜音频：" + AUDIOS[state.audioIdx] + "（音量 " + VOLS[state.volIdx] + "% · " + SPEEDS[state.speedIdx] + "x）",
      "• 助兴道具：" + propsTxt,
      "• 当前影片：" + f.title + "（" + f.code + " · " + f.style + " " + f.tags.join(" ") + "）",
      "• 放映状态：" + (state.blackout ? "🔥 已被直接按熄屏幕，准备进入实操！" : state.disguised ? "📺 已伪装切屏成《BBC高原牦牛迁徙实录》" : (state.playing ? "▶ 正在播放" : "⏸ 已定格在当前高能帧")) + "（进度 " + fmt(state.curSec) + " / " + fmt(f.durSec) + "）",
      "• 银幕当下分镜：" + h.label + " [" + h.camera + "] — " + h.visual,
      "• 现场收音与台词：🎧 " + h.audio + "｜💬 " + h.sub,
      "• 氛围监测：空气热度 " + state.tension + "%｜" + charName + "心率 " + state.bpm + " BPM｜理智防线残余 " + state.sanity + "%"
    ];
    if(state.bookmarks.length){
      lines.push("• 📌 被" + userName + "标记《下次照着做》的复刻清单：");
      state.bookmarks.forEach(function(b, i){
        lines.push("  " + (i+1) + ". " + b.title + "【" + b.label + "】—" + b.visual.slice(0, 42) + "…");
      });
    }
    if(state.activeWager){
      lines.push("• 🎲 生效中的观影忍耐赌局：规则「" + state.activeWager.rule + "」｜惩罚「" + state.activeWager.penalty + "」");
    }
    lines.push("• 本轮观影微动作与撩拨轨迹：");
    if(!state.logs.length){
      lines.push("  1. " + userName + "窝在" + charName + "身边点开了私映室，暗红微光照亮两人的脸。");
    } else {
      state.logs.slice(-12).forEach(function(l, i){ lines.push("  " + (i+1) + ". " + l); });
    }
    lines.push("（请充分感知以上光影、姿势、助兴道具、影片高能分镜、复刻清单/赌局以及" + userName + "的每一项调戏小动作，细腻展开" + charName + "当下的眼神变化、呼吸节奏、理智拉扯或彻底失控回应。）");
    return lines.join("\n");
  }

  $("v-openr").onclick = function(){ $("v-rtxt").value = buildReceipt(); $("v-mask").classList.add("show"); };
  $("v-closer").onclick = function(){ $("v-mask").classList.remove("show"); };
  $("v-mask").onclick = function(e){ if(e.target === this) this.classList.remove("show"); };
  $("v-copyr").onclick = function(){
    var txt = $("v-rtxt").value;
    var ok = function(){
      $("v-copyr").textContent = "✅ 已复制！直接粘贴发给TA接戏";
      setTimeout(function(){ $("v-copyr").textContent = "📋 一键复制完整回执"; }, 2200);
    };
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(ok).catch(function(){ $("v-rtxt").select(); document.execCommand("copy"); ok(); });
    } else {
      $("v-rtxt").select(); document.execCommand("copy"); ok();
    }
  };

  updateTabCounts();
  renderEnv();
  renderActions();
  renderFilm();
  renderTab();
})();
