# 视频标题与简介 SEO/GEO 改造规范与首批评级改写包

> **【本地待核草稿声明】**：本文档为本地待审核改造方案与改写清单，**严禁未经审批直接回写线上数据库或对外平台发布**；所有《师父行脚100天》条目仅作为标题与简介双锚定结构示范，严格遵守停顿点（负责人批准前不画图、不配音、不制片、不发布）。
>
> **核心直答（Answer-First）**：搜索引擎与 AI 模型（Google AI Overviews、ChatGPT、Perplexity、Gemini、豆包、Kimi）并不会“看”视频画面，而是抓取视频周围的**六层文本信号**：**① 问题型/搜索意图型标题、② 准确字幕与逐字稿、③ 章节时间戳（Chapters / `Clip`）、④ 结论前置的结构化简介、⑤ 实体归属（法师名/经典名/法脉/品牌）与跨站互链、⑥ 置顶摘要评论与 `?ch=` 转化入口**。本规范为 BuddhaChat 现有 **1,857 条** ZenTube 法师视频、**365 集**《每日一问》科普动画及未来短剧提供可直接套用的标题/简介公式、S–D 五级诊断标准与 **20 条真实视频/剧集** 首批改写包。

- **文档版本**：v1.0（2026-12-28）
- **配套全景矩阵**：[全域佛教搜索与 AI 提问意图 × 资产映射矩阵](./seo-geo-intent-asset-matrix.md)
- **官方下载归因基线**：https://www.buddhachat.online/download?ch=gh-knowledge-video-pack

---

## 一、视频标题与简介 SEO/GEO 标准公式

### 1.1 标题改写公式（先匹配真实搜索词，再挂权威实体，不玩谜语）

| 语种 / 平台 | 标准结构公式 | 推荐字数 / 字符预算 | 避坑红线 |
|---|---|---|---|
| **简体中文 · 谷歌/视频站/B站/YouTube** | **`[核心搜索问题 / 痛点关键词]？[核心结论/方法亮点]｜[法师/经典实体]`** | **22–34 个汉字**（前 18 字放核心词，防移动端截断） | 禁纯 2–6 字裸名词（如`超度`）、禁纯口语抖机灵（如`听我胡说八道`）、禁错别字（如`愣严咒`） |
| **中文竖屏 · 视频号/小红书/抖音** | **`[强共鸣问句/反常识钩子]：[佛法解法/关键词]｜[系列或法师名]`** | **18–26 个汉字** | 不夸大灵验/治病/消灾承诺，保留正信克制语气 |
| **English · YouTube / Google Video** | **`[Direct Question or How-To Query]: [Core Insight] | [Master / Scripture] – BuddhaChat`** | **55–75 characters**（核心搜索词前置在前 50 字符内） | 避免只写 Episode 编号或无主题的内部代号 |

### 1.2 五段式简介模板（同时满足谷歌搜索摘要 + AI 整段引用 + App 转化）

```text
【1. 一句话直答（40–60字，AI 优先抽取段）】
用完整陈述句直接回答标题问题，包含核心佛学术语、法师/经典出处与结论。

【2. 本期核心要点与章节（Chapters / 方便跳转与引用）】
00:00 核心提问与直答
00:35 要点一：[完整可独立引用的短句]
01:20 要点二：[完整可独立引用的短句]
02:10 日常实修建议：[落到具体 1 项修行模式]

【3. 法师与经典权威锚定】
开示法师：[法师全称与法脉]｜关联经典：[经名]｜所属专题：[64 专题名]

【4. 延展阅读与对应修行模式（内链矩阵）】
- 本专题系统图文与 FAQ：https://www.buddhachat.online/dharma/<slug>/
- 在线读经原文与白话：https://www.buddhachat.online/sutra/
- 配套日常修行（静坐/行禅/念诵/诵经/礼佛/抄经 + 197 门师父引导课）：https://www.buddhachat.online/download?ch=<channel-code>

【5. 精准标签（5–8 个，禁关键词堆砌）】
#佛学入门 #心经 #禅修打坐 #BuddhaChat #日常修行
```

### 1.3 置顶评论模板（YouTube / B站 / 视频号必配）
- **作用**：当观众或爬虫未展开折叠简介时，置顶评论提供第二份可抓取的结构化结论块。
- **固定格式**：`一句话记住本期要点：① … ② … ③ … 👉 完整经文/同主题问答/跟修课表见：https://www.buddhachat.online/download?ch=<channel-code>`

---

## 二、五大内容类型专属模板

| 内容类型 | 标题模板 | 简介第一句（直答）写法要点 | 必挂修行模式与 `?ch=` 规范 |
|---|---|---|---|
| **1. 法师开示问答**（源慧/大安/法藏/圣严/星云/万行等） | `【提问句】？【核心方法】｜【法师名】佛法开示` | 点明“谁在什么问题上给出了什么可实操结论”，禁写空泛的“源慧法师答信众问题” | 挂对应 64 专题页 + 匹配修法；`?ch=vid-qa-<videoId>` |
| **2. 佛经逐讲/解读**（心经/金刚经/观无量寿经/地藏经等） | `《经名》第X讲：【本讲核心议题/解惑问句】｜【主讲法师】` | 说明本讲对应经文哪一段、解决什么生死/修持/义理疑问 | 挂 `/sutra/` 原文页 + App「诵经/抄经」模式；`?ch=vid-sutra-<slug>` |
| **3. 修行方法与实操引导**（打坐/观呼吸/念佛/早晚课） | `【实操痛点/动作】怎么练？【步骤数/关键心法】｜【法师/课程】` | 给出 3 步以内的明确动作指令，说明适用人群与防偏要点 | 挂「每日修行 V8」对应修法 + 197 门引导课；`?ch=vid-practice-<mode>` |
| **4. 佛教文化短剧**（如《师父行脚100天》待批示例） | `【剧情冲突钩子】：【背后的佛法/人生搜索词】｜《剧名》第X集` | 前 2 句简述冲突与师父点破的佛法正见，明确标注故事为改编、师父开示来源 | 挂对应人生议题专题（因果/焦虑/家庭）+ AI 问佛；`?ch=vid-drama-<ep>` |
| **5. 《每日一问》双语科普**（365 集日更动画） | 中文：`【问题原文】？1分钟听懂佛教常识｜每日一问 第XXX集`<br>英文：`[Exact Question]? Buddhism in 1 Minute | Daily Dharma Ep.XXX` | 用 1 句温和准确的话直接回答当天一问，注明取材自赵朴初《佛教常识答问》或延展礼仪 | 挂 `xuefo-rumen` 专题 + 新手 5 分钟修行课表；`?ch=vid-dailyq-epXXX` |

---

## 三、现有视频 S–D 五级 SEO/GEO 诊断评级标准

| 评级 | 判定标准 | 处理动作 |
|---|---|---|
| **S 级（标杆可直发）** | 问句/意图标题清晰 + 含权威实体 + 完整直答简介 + 章节时间戳 + 准确字幕 + 专题互链 + `?ch=` | 保持并作为站外分发与 AI 监测样本 |
| **A 级（良好可微调）** | 标题含核心意图且字幕准确，仅缺章节时间戳、置顶评论或 `?ch=` 归因入口 | 补齐简介后两段与 `?ch=` 即可分发 |
| **B 级（标题偏弱/信息不全）** | 标题漏法师名、漏本讲主题或混杂无效符号（如`【精華】`占前位、仅写`第2讲`），或 OG 分享描述被硬编码覆盖 | 按模板补全标题实体/主题，替换硬编码分享描述 |
| **C 级（高优急救）** | 标题过短（≤10 字裸词）或纯口语/双关（如`三分钟佛法`、`超度`、`听我胡说八道`），搜索几乎无法匹配 | **P0 优先改写**：结合 `videos-geo.json.gz` 真实内容重构搜索标题与五段简介 |
| **D 级（阻断整改）** | 存在错别字（如`愣嚴咒`）、字幕损坏/重复乱码、或时效性私人联络信息混入常青页面 | **先修质量再推流**：纠错字、重跑人工/ASR 校对字幕、剥离过期私信引流文案 |

---

## 四、首批评级改写包（20 条真实视频与剧集实操清单）

> 以下 20 条全部取自本机仓库真实资产（13 条 `h5-zentube` 真实视频 ID + 4 条《每日一问》已完片剧集 + 3 条《师父行脚100天》待批分镜示例），所有结论严格核对原文/GEO 摘要，不编造任何未出现在原文中的说法。

### 组 A：ZenTube 真实短标题 / 模糊标题 / 质量异常急救（8 条）

| # | 视频 ID / 链接 | 原标题 | 评级 | 核心诊断 | 改写后中文 SEO/GEO 标题 | 英文/海外参考标题 | 简介直答摘要与行动备注（含 `?ch=`） |
|---|---|---|---|---|---|---|---|
| **01** | [`waNk8V6Ufz6`](https://www.buddhachat.online/videos/video/waNk8V6Ufz6) | `三分钟佛法` | **C 级** | 仅 5 字且时长与实际“十分钟入门”不符，零入门关键词 | `十分钟佛法入门：零基础学佛从哪里开始修？戒定慧与入门经书` | `Buddhism for Beginners in 10 Minutes: Where to Start & Core Sutras` | **直答**：十分钟把握佛法核心——以戒定慧对治贪嗔痴，出家在家皆可修，推荐从《心经》《金刚经》入手，以烦恼减少、智慧增长检验进展。**互链**：`xuefo-rumen` + `/download?ch=vid-qa-wank8v6ufz6` |
| **02** | [`_fU1kYQsuGR`](https://www.buddhachat.online/videos/video/_fU1kYQsuGR) | `超度` | **C 级** | 2 字裸词，既无搜索问句也无出处，极易被误判为低质短片 | `佛教超度的真正含义是什么？《阿含经》中佛陀以戒定慧度众生的故事` | `What Does Buddhist Liberation (Chaodu) Really Mean? An Agama Sutra Story` | **直答**：借《阿含经》佛陀以三皈五戒、八正道与四无量心救度众生的因缘，说明真正超度是以正法助众生离苦，而非迷信仪式。**互链**：`chaodu-jisi` + `/download?ch=vid-qa-fu1kyqsugr` |
| **03** | [`UwWNDUfyxL9`](https://www.buddhachat.online/videos/video/UwWNDUfyxL9) | `愣嚴咒` | **D 级** | ① 错别字（“愣”应为“楞”）；② 实查字幕仅重复“咒语+编号”，无法支撑有效摘要 | **【先校对字幕再改】** `《楞严咒》念诵与持咒入门指引（待核实主讲与字幕）` | `[Hold for Caption Fix] Shurangama Mantra Recitation Guide` | **整改动作**：严禁直接推流。先核查原音频并修复字幕，同步将标题错字由“愣”改为“楞”，补齐正见持咒要点后再挂载 `chizhou` 与 `/download?ch=vid-sutra-lengyanzhou` |
| **04** | [`rMTjfjAI0t8`](https://www.buddhachat.online/videos/video/rMTjfjAI0t8) | `《佛说观无量寿经》第2讲` | **B 级** | 缺主讲法师与本讲核心议题，且与同库另一条“第2讲”极易产生重复页竞争 | `《佛说观无量寿经》第2讲：如何以净业三福与信愿念佛安顿生死？` | `Contemplation Sutra Lecture 2: Facing Impermanence Through Pure Land Practice` | **直答**：续述阿阇世王因缘，说明临终坦然面对生死仰赖平日信愿念佛、净业三福与发菩提心，看破生死并非轻生而是珍惜修学人身。**互链**：`amituojing` + `/download?ch=vid-sutra-guanwuliangshou-02` |
| **05** | [`9Gqlxd_VVRp`](https://www.buddhachat.online/videos/video/9Gqlxd_VVRp) | `供斋｜真严法师` | **D 级** | ① 标题过短无搜索意图；② 实查摘要含“私信联系通义居士”时效活动引流，不适合常青 SEO | `寺院素食供斋的意义与积福方式｜真严法师分享（历史活动记录）` | `The Meaning of Vegetarian Food Offerings (Gongzhai) in Buddhism | Master Zhenyan` | **整改动作**：简介前置“以清净素食供佛、培养虔诚与布施福德”的常青科普直答，**剥离或标注过期私信联络信息**；互链 `baifo-shaoxiang` + `/download?ch=vid-qa-9gqlxdvvrp` |
| **06** | [`er_UCW17SzX`](https://www.buddhachat.online/videos/video/er_UCW17SzX) | `腊八节，听我“胡说八道”` | **C 级** | 纯口语调侃，完全埋没了“腊八节佛陀成道 + 四圣谛 + 八正道”超高价值搜索词 | `腊八节为何纪念佛陀成道？妙华法师讲苦集灭道与八正道实践` | `Why Laba Festival Celebrates the Buddha's Awakening: Four Noble Truths & Eightfold Path` | **直答**：妙华法师从腊八节佛陀菩提树下悟道讲起，直解初转法轮的苦集灭道四圣谛与八正道，强调佛法贵在真心实行以断除烦恼。**互链**：`sanyin-sidi` + `/download?ch=vid-qa-erucw17szx` |
| **07** | [`ql_J4PVx708`](https://www.buddhachat.online/videos/video/ql_J4PVx708) | `师傅烙饼子——真严法师` | **C 级** | 缺“寺院素食/斋饭”核心搜索词，易被归类为普通美食短视频 | `寺院素食斋饭怎么做？真严法师示范少油少盐传统烙饼做法` | `Simple Buddhist Temple Vegetarian Flatbread: Mindful Cooking with Master Zhenyan` | **直答**：以最简食材展示寺院素食日常——揉面、醒面、压卷与勤翻面缺一不可，少油少盐保留原味，呈现惜福清净的寺院饮食文化。**互链**：`sushi-husheng` + `/download?ch=vid-qa-qlj4pvx708` |
| **08** | [`DB6na8gBWx2`](https://www.buddhachat.online/videos/video/DB6na8gBWx2) | `地藏經會「招陰」？` | **B 级** | 仅繁体短问句，缺“在家/晚上念地藏经”高频搜索词与明确安心结论 | `在家晚上念《地藏经》会招阴吗？正信佛法破除诵经恐惧与禁忌` | `Is It Safe to Recite the Ksitigarbha Sutra at Home at Night? Dispelling Myths` | **直答**：在家或晚上诵读《地藏经》绝不会“招阴”。经中提及地狱与鬼王属于因果教化，诵经核心是以清净光明与慈悲善念利益生者与亡者。**互链**：`dizangjing` + `/download?ch=vid-qa-db6na8gbwx2` |

### 组 B：ZenTube 高意图核心法师答疑深化包（5 条，可直接套用 YouTube / 视频站）

| # | 视频 ID / 链接 | 原标题 | 评级 | 改写后中文 SEO/GEO 标题 | 英文/海外发布标题 | 结构化简介要点 + 置顶评论要点 + `?ch=` |
|---|---|---|---|---|---|---|
| **09** | [`3ZgQg9ex6xN`](https://www.buddhachat.online/videos/video/3ZgQg9ex6xN) | `心经为何是佛法核心`（原分享描述硬编码9字） | **B 级** | `《心经》为什么是佛法核心？观自在菩萨的修行方法、过程与结果｜源慧法师` | `Why the Heart Sutra Summarizes All Buddhism: Method, Process & Awakening | Ven. Yuanhui` | **直答**：首句“观自在菩萨，行深般若波罗蜜多时，照见五蕴皆空，度一切苦厄”完整涵盖方法（观自在）、过程（行深般若）与结果（照见空性离苦）。**实修衔接**：App 每日诵读/抄写《心经》；`/download?ch=vid-qa-3zgqg9ex6xn` |
| **10** | [`2xca5iBPtCs`](https://www.buddhachat.online/videos/video/2xca5iBPtCs) | `日常生活如何做到觉照`（原分享描述硬编码9字） | **B 级** | `日常生活中如何做到觉照？一分钟分清“觉察”与“照顾”｜源慧法师` | `How to Practice Everyday Mindfulness (Juezhao): Awareness vs. Caring | Ven. Yuanhui` | **直答**：觉是当下知道自己的言行与起心动念，照是如镜子般无分别地显现并照顾念头，而非事后自责评判。**实修衔接**：App 心境月历每日回观；`/download?ch=vid-qa-2xca5ibptcs` |
| **11** | [`0RrWeAeo8sI`](https://www.buddhachat.online/videos/video/0RrWeAeo8sI) | `心是什么？如何安住？` | **B 级** | `佛教说的“心”是什么？总在焦虑过去未来如何安住当下｜源慧法师` | `What Is Mind in Buddhism? Returning from Overthinking to Present Awareness | Ven. Yuanhui` | **直答**：头脑只在过去与未来打转，而真如本心如镜般只显现当下；安住于心即从头脑思虑回到当下觉知。**实修衔接**：每日 5 分钟静坐引导课；`/download?ch=vid-qa-0rrweaeo8si` |
| **12** | [`ecMMjMgmiFg`](https://www.buddhachat.online/videos/video/ecMMjMgmiFg) | `打坐被声音吓到怎么办？` | **A 级** | `打坐被声音吓到、静不下来怎么办？法师教你借声音练抗干扰定力｜源慧法师` | `Startled by Noise During Meditation? How to Train Steadiness Without Fighting Sound` | **直答**：放下“打坐必须绝对安静”的预设，听见声音时不抗拒也不跟随，外界声响反而能成为锻炼专注与定力的助缘。**实修衔接**：197 门师父静坐引导课 + 数字禅房佛乐；`/download?ch=vid-practice-ecmmjmgmifg` |
| **13** | [`zomlWVYCod8`](https://www.buddhachat.online/videos/video/zomlWVYCod8) | `臨命終跟白光走就對了嗎？-大安法師現場答疑` | **A 级** | `临终见到白光就跟着走吗？净土念佛人如何辨别与安住正念｜大安法师` | `Should Pure Land Practitioners Follow White Light at Death? Master Da'an Explains` | **直答**：大安法师开示，净土行者临终不以光色亮暗作判断，而是一心称念阿弥陀佛，唯随弥陀与圣众本愿接引。**实修衔接**：App 念佛计数与阿弥陀经诵读；`/download?ch=vid-qa-zomlwvycod8` |

### 组 C：《每日一问》365 集双语科普首批分发模板（4 条，取自已完片剧集）

| # | 剧集编号与原题 | 评级 | 改写后中文多平台 SEO 标题（B站/视频号/小红书） | 英文海外 SEO 标题（YouTube Shorts / Reels） | 简介直答 + 章节/置顶评论 + `?ch=` |
|---|---|---|---|---|---|
| **14** | **第 001 集**：什么是佛教？ / What Is Buddhism? | **A 级** | `什么是佛教？进寺、听经、帮人哪个算学佛？1分钟零基础听懂｜每日一问 001` | `What Is Buddhism Really About? 1-Minute Beginner Guide | Daily Dharma Q&A Ep.001` | **直答**：佛教不是迷信崇拜，而是佛陀教导我们觉察自心、明辨因果、在日常待人处事中培养智慧与慈悲的修学之道（取材自赵朴初《佛教常识答问》）。**CTA**：零基础 5 分钟跟修课表 `/download?ch=vid-dailyq-ep001` |
| **15** | **第 002 集**：佛和神有什么区别？ / How Does a Buddha Differ from a God? | **A 级** | `佛和神有什么区别？佛教是拜神吗？1分钟讲清“觉者”含义｜每日一问 002` | `Buddha vs. God: What's the Real Difference? | Buddhism Explained Ep.002` | **直答**：神通常被理解为掌管祸福的外在主宰，而“佛”意为彻底觉悟宇宙人生真相的觉者，佛教强调人人皆有佛性、可通过自身修学离苦得乐。**CTA**：`/download?ch=vid-dailyq-ep002` |
| **16** | **第 005 集**：初进寺院，先看哪里？ / Where Should You Look First in a Temple? | **A 级** | `第一次去寺院拜佛先看哪里？新手寺院礼仪入门指南｜每日一问 005` | `Visiting a Buddhist Temple for the First Time? Etiquette & Where to Start | Ep.005` | **直答**：初进寺院不必紧张，从山门放慢脚步、摄心恭敬开始，了解天王殿与大雄宝殿的基本格局与庄严礼仪，重在清净自心而非繁复形式。**CTA**：礼佛与早晚课模式 `/download?ch=vid-dailyq-ep005` |
| **17** | **第 020 集**：佛前供灯与供水，分别代表什么心意？ / Light & Water Offerings | **A 级** | `佛前供灯和供水分别代表什么含义？在家设坛供佛怎么发心｜每日一问 020` | `What Do Light & Water Offerings Mean on a Buddhist Altar? | Daily Dharma Ep.020` | **直答**：佛前供水象征内心清净平等、无染无浊，供灯象征以智慧光明破除无明烦恼、照亮他人，供养本质是提醒自己修习清净与智慧。**CTA**：在家仪轨与回向 `/download?ch=vid-dailyq-ep020` |

### 组 D：《师父行脚100天》待批短剧双锚定示范模板（3 条，仅作规范示例，严守停顿点）

> **停顿点提示**：以下 3 条取自 `百集分镜.json` 真实剧情线，**仅用于在负责人批准立项开拍后统一上线标题与简介规范**，当前不做画图、配音、制片或任何发布动作。

| # | 分镜编号与原集名 | 评级（按搜索潜力） | 双锚定示范标题（悬念钩子 + 佛教/人生搜索词） | 英文示范标题 | 简介直答结构示范 + `?ch=` |
|---|---|---|---|---|---|
| **18** | **第 1 天 (`L1-01`)**：`百日赌约：敢走下山吗？` | **C 级（纯悬念无搜索词）** | `百日赌约敢走下山吗？面对“佛教是迷信”的质疑，师父为何赞许怀疑｜师父行脚100天 01` | `Is Buddhism Superstition? A 100-Day Journey Begins at Nanhua Temple | Ep.01` | **直答**：纪录片记者卢卡斯质疑佛门迷信立下百日赌约，师父不辩解反而赞许理性求真——正信佛法从不怕怀疑，而是在实证与行脚中检验真伪。**CTA**：`/download?ch=vid-drama-l1-01` |
| **19** | **第 15 天 (`L1-05`)**：`倒地老人谁都不敢扶` | **C 级（缺因果正见词）** | `倒地老人不敢扶怕“介入因果”？师父痛批对因果律的最大误解｜师父行脚100天 15` | `Does Helping Others Interfere with Karma? A Real Test in Phnom Penh | Ep.15` | **直答**：金边渡口老人中暑晕倒，信徒误以“不可介入因果”袖手旁观；师父率先救人并点破：慈悲行善本身就是当下的善因，绝非破坏因果。**CTA**：`yinguo-yeli` + `/download?ch=vid-drama-l1-05` |
| **20** | **第 50 天 (`L6-03`)**：`凌晨照镜见褐斑，财报全糊了` | **C 级（缺正信边界词）** | `焦虑衰老想靠打坐治老花眼？师父直言：该看医生配镜别全推给修行｜师父行脚100天 50` | `Can Meditation Cure Aging Eyes? Healthy Boundaries in Buddhist Practice | Ep.50` | **直答**：职场高管因衰老与工作压力追问静坐能否消斑复明，师父明确划清正信边界：身体病变按科学就医配镜，修行负责安顿面对衰老与无常的焦虑之心。**CTA**：`shengbing-yangsheng` + `/download?ch=vid-drama-l6-03` |

---

## 五、下一步落地衔接清单（待审核后分阶段执行）
1. **视频站前端/SSR 改造（`h5-zentube` 后续独立 PR）**：当原 `video.title` 长度 ≤12 字或命中裸词规则且 `videoGeo.seoSubtitle` 可用时，页面 `<title>` 与 `VideoObject.name` 自动采用 `seoSubtitle`；解除 `buildVideoShareDescription` 对源慧视频 9 字硬编码限制；补齐 `Clip` 章节与带 `?ch=zentube-video` 的修行模式入口。
2. **数据质量清零（2 条 D 级视频先修再推）**：优先核查 `UwWNDUfyxL9`（错字+字幕损坏）与 `9Gqlxd_VVRp`（历史私信引流文案清理），并批量扫描全库 1,857 条视频是否存在同类型错字或异常字幕。
3. **《每日一问》已完片 76+ 集批处理草稿**：按组 C 模板一键生成中英双语发布包草稿，待负责人抽检后分批分发至 YouTube / 视频号 / B站 / 小红书，全程用 `?ch=vid-dailyq-epXXX` 归因追踪下载转化。

---

## 关联文档
- [全域佛教搜索与 AI 提问意图 × 资产映射矩阵](./seo-geo-intent-asset-matrix.md)
- [最全佛教内容与全模式修行总指南（中文）](../guides/complete-buddhist-content-and-practice-modes-zh.md)
- [佛教全模式日常修行实操指南](../guides/buddhist-practice-modes-deep-dive-zh.md)
- [返回开源知识库首页](../README.md)
