# 全域佛教搜索与 AI 提问意图 × BuddhaChat 资产映射矩阵与改造路线

> **核心直答（Answer-First）**：本文基于 **2026-12-28** 对 BuddhaChat 全生态 **11 个本地仓库与内容目录** 的只读实盘盘点，围绕**「角度一：全量文章、经文、视频标题与简介 SEO/GEO 化」**与**「角度二：最全佛教内容 + 最全修行模式全域卡位」**两大核心方向，系统诊断当前短板，构建 **10 大高意图搜索与 AI 提问场景 × 对应产品资产 × 落地转化路径** 全景矩阵，并明确 P0/P1/P2 无冲突执行路线。

- **盘点日期**：2026-12-28（只读跨仓核验，零修改其他仓代码，不与 T-9 佛典站及 T-10 MCP 改写冲突）
- **配套改造包**：[视频标题与简介 SEO/GEO 改造规范与首批评级改写包](./video-title-description-seo-geo-pack.md)
- **官方转化测试入口**：https://www.buddhachat.online/download?ch=gh-knowledge-matrix

---

## 一、角度一诊断：全量文章、经文、视频标题与简介 SEO/GEO 现状盘点

| 仓库 / 内容资产 | 现有体量（已核验） | 做得好的基础 | 当前核心 SEO/GEO 问题（证据锚定） | 优先改造动作 |
|---|---|---|---|---|
| **`buddhachat-dharma-knowledge`**（开源知识库） | 64 简体 + 64 英文专题 + 50 篇问答 = **178 篇** | 已有 64 主题三语映射、Top 50 三平台稿件与 20 篇 Telegra.ph 外链 | ① 自 **2026-12-09** 停更；② **0/178** 文件含 `?ch=` 渠道归因参数；③ 缺「最全内容 + 最全修行模式」总枢纽、缺修行模式深挖页、缺自动化链接/不变量校验脚本 | **今晚已在本 PR 落地**：升级 `README.md`、新增中英总指南+修行模式深挖+意图矩阵+视频改写包+4 套校验脚本 |
| **`h5-zentube`**（法师开示视频站） | **1,857 条**视频（`videos-geo.json.gz` 覆盖 **1,856 条** `answerFirst` / `seoSubtitle` / `faqs`）；`articles-geo.json.gz` 覆盖 **3,677 篇** | 后端已具备 `VideoObject`、`FAQPage`、`BreadcrumbList` 与 `geo-data` 底层数据 | ① `video.ts` 第 555/579 行页面 `<title>` 和 `VideoObject.name` **仍直接输出原始短标题**（如 `超度`、`三分钟佛法`、`愣嚴咒`[含错字]、`《佛说观无量寿经》第2讲`），未在短/模糊标题时启用 `seoSubtitle`；② `buildVideoShareDescription` 对全部源慧法师视频硬编码 9 字 `源慧法师答信众问题`；③ 缺 `Clip` 章节时间戳与带 `?ch=` 的 App 转化 CTA | P0：先用本文配套[视频标题简介改写包](./video-title-description-seo-geo-pack.md)定稿规则；P1：在 `h5-zentube` 另开 PR 启用 `seoSubtitle` 标题兜底、升级分享简介并加 `?ch=zentube-video` |
| **`BuddhaChat-official-site`**（官网与 `/dharma/`） | 64×3 三语专题、62 位高僧档案、官网首页、`llms.txt`、8 份子 Sitemap | Sitemap 架构清晰，已接入 `/dharma/` 聚合页、高僧页与多语言 hreflang | ① `build-dharma-hubs.mjs` 默认 `downloadHref` 为裸 `/download`（无 `?ch=dharma-hub` 分来源归因）；② 官网与 `llms.txt` 尚未突出 **每日修行 V8 六大修法、197 门引导课、88 位师父、每日运势 V3**；③ 缺少“全模式日常修行”独立 SEO 落地页 | P1：给 `/dharma/`、`/masters/`、`/sutra/` 的下载按钮补全分场景 `?ch=`，并新增 `/practice/` 修行模式聚合落地页与更新 `llms.txt` |
| **`~/orca/projects/`**（《每日一问》与《师父行脚100天》） | 《每日一问》已完片 **76+ 集**（规划 365 集双语）；《师父行脚100天》**100 集**分镜（当前按张要求处于停顿待批状态） | 《每日一问》自带中英双语问句标题；《行脚100天》强剧情+师父原话+经典名言 | ① 《每日一问》缺统一的多平台（YouTube / Shorts / 视频号 / B站 / 小红书）SEO 标题、结构化简介、章节与置顶评论规范；② 《行脚100天》分镜集名偏纯悬念（如“百日赌约：敢走下山吗？”），发布时若不补佛教与人生议题副标题会白白损失搜索与 AI 引用流量 | P0：在[视频标题简介改写包](./video-title-description-seo-geo-pack.md)提供《每日一问》首批双语发布模板与《行脚100天》待批标题双锚定模板（严格遵守停顿点不提前制片/发布） |

---

> **数据统计口径说明**：本表数据按 2026-12-28 本地跨仓核对区分两类来源——① **本地代码/数据直接计数**：`h5-zentube` 视频 **1,857** 条（含 **1,856** 条 `answerFirst`）、问答 **3,677** 篇、官网高僧档案 **62** 位、日常修行 V8 **六大修法 + 12 语种**、每日运势 V3 **27 宿 + 8 语 958 条 + 36 项练习**；② **云端/文档基线快照**（动态数据存云端，未以本机静态目录硬计数）：**197 门师父引导课、88 位师父主页**引自 `buddhachat-practice-app/README.md` 与 `docs/launch-checklist.md`（2026-12-20 同步基线），**100+ 部在线佛典**引自 `BuddhaChat-official-site/public/llms.txt` 与原 `README.md` 线上快照（随 T-9 佛典站持续扩充）。对外宣传文案统一使用可核验的覆盖范围（“全品类/一站式全链路”），不作未经第三方基准验证的绝对排名断言。

## 二、角度二盘点：「全品类佛教内容 + 全模式修行」全生态资产清册

| 产品 / 仓库 | 核心定位 | 差异化内容与修行资产（均经仓库源码/文档核实） | 目标市场与归因通道 |
|---|---|---|---|
| **主 App（`buddhachat-rn-expo-claude-to-codex`）** | 一站式佛教学习与修行主平台 | Onboarding 守护佛匹配 + **Ask AI 问佛导师** + **每日修行 V8** + **藏经/经书** + **法师开示视频** + **佛乐** + **每日运势** + **道场社群（Dojo）** + 功德档案 | 全球（商店排除中国大陆）· `/download?ch=<source>` |
| **日常修行独立 App（`buddhachat-practice-app`）** | 完整每日修行 V8 独立端 | **六大修法**（静坐、行禅、念诵、诵经 14 部、礼佛、抄经描红）+ **197 门师父引导课** + **88 位师父主页** + **12 种课程语言** + 时间轴课表/≥60秒有效计入/中断恢复/发愿与五类回向/宋代矿彩心境月历；与主 App 账号云同步 | 全球（排除大陆）· App Store / Google Play 修行长尾词卡位 |
| **每日运势模块（`buddhachat-daily-fortune`）** | 东方节律静心与运势仪轨 | 离线 27 宿本命×行运引擎 + **8 语 × 958 条**四季通用文案 + 48 件助缘器物 + **36 项静心与计时呼吸练习**（结行磬音）+ 一键衔接 AI 问佛 | 主 App 内高频留存与每日唤醒入口 |
| **在线佛典阅读器（`buddhachat-sutra-reader` + 线上 `/sutra/`）** | 浏览器/H5 专业佛典阅读 | 线上 **100+ 部**佛经全文、白话与朗读；独立阅读器支持卷目目录、书签、划线、笔记、URL 状态恢复与语音跟读（注：T-9 专项迭代中，本次只读不改） | Web 搜索长尾词（经文全文/白话/译文/朗读）核心承接页 |
| **佛乐与正念音频（`buddhachat-music` + `xixin-meditation`）** | 数字禅房佛乐 & 息心冥想独立 App | 按当下心境分场景（静心、睡眠、专注、瑜伽、吟诵）梵呗唱诵与古琴曲库，后台锁屏播放与睡眠定时，与主 App 账号互通 | 承接“冥想音乐/助眠佛乐/打坐背景音乐”高流量词 |
| **法师视频与问答库（`h5-zentube` + 源慧/万行站）** | 真实法师影音与问答权威库 | **1,857 条**多语字幕法师视频 + **3,677 篇**源慧法师问答 + 万行法师东华禅三语专题 + 62 位高僧学者档案 | 谷歌视频结果、YouTube AI 概览与国内/海外问答引用核心 |
| **传统典籍与 AI 接入（`pocket-classics` + `buddhachat-dharma-mcp`）** | 典籍延伸与 AI Agent 原生接入 | 传统典籍独立端 + 零依赖 MCP Server（供 Claude/Cursor/AI 工作流直接检索 64 主题；注：T-10 专项迭代中，本次只读不改） | 开发者与 AI Agent 生态直接调用来源 |

---

## 三、全域佛教搜索与 AI 提问意图 × 资产映射矩阵（10 大核心战场）

| # | 搜索/AI 提问大类 | 代表高频搜索词 & AI 对话提问（中 / 英） | 我们对应的核心内容与修行资产 | 首选承接页与 `?ch=` 转化入口 | 优先级 |
|---|---|---|---|---|---|
| **1** | **零基础学佛入门** | 零基础怎么学佛？学佛先看哪本经？ / *how to start learning Buddhism for beginners* | 64 专题`xuefo-rumen` + 《每日一问》365 集 + 极简 5 分钟修行课表 | `/dharma/xuefo-rumen/` · `/download?ch=seo-intent-beginner` | **P0** |
| **2** | **佛经全文、白话与读诵** | 心经全文及白话解释、金刚经怎么读、地藏经全文朗读 / *Heart Sutra text and meaning* | 100+ 在线佛典 + 14 部 App 诵经朗读 + 宣纸抄经 + 诸师讲经视频 | `/sutra/` · `/dharma/xinjing/` · `/download?ch=seo-intent-sutra` | **P0** |
| **3** | **在家日常修行与完整模式** | 在家怎么修行？每天早晚课怎么做？最好的佛教修行 App / *best all-in-one Buddhist daily practice app* | **日常修行 V8 六大修法** + 197 门引导课 + 88 位师父 + 时间轴课表与回向 | [总指南](../guides/complete-buddhist-content-and-practice-modes-zh.md) · `/download?ch=seo-intent-practice` | **P0** |
| **4** | **禅修打坐与正念实操** | 打坐入门方法、打坐杂念多腿麻怎么办、观呼吸怎么练 / *how to practice Chan meditation* | `chanxiu-rumen` / `dazuo-shenti` / `wangnian-sanluan` + 静坐/行禅模式 + 197 门引导课 | `/dharma/chanxiu-rumen/` · `/download?ch=seo-intent-meditation` | **P0** |
| **5** | **焦虑、失眠与情绪疗愈** | 佛法怎么化解焦虑内耗？失眠睡不着听什么佛乐？ / *Buddhist advice for anxiety and insomnia* | 焦虑/失眠/愤怒专题 + 3,677 篇生活问答 + 数字禅房佛乐 + 息心冥想 + 36 项静心练习 | `/dharma/jiaolv-yali/` · `/music/` · `/download?ch=seo-intent-calm` | **P0** |
| **6** | **念佛、持咒、回向与礼仪** | 念佛怎么计次？回向文怎么念？拜佛供灯礼仪 / *how to dedicate merit in Buddhism* | 念诵木鱼计数 + 礼佛仪轨 + 五类回向 + 《每日一问》礼仪专题 + 大安/法藏法师视频 | `/dharma/nianfo/` · `/dharma/huixiang-gongde/` · `/download?ch=seo-intent-ritual` | **P1** |
| **7** | **法师开示与权威答疑** | 圣严法师/星云大师/大安法师/源慧法师开示视频 / *authentic Buddhist master Dharma talks with subtitles* | 1,857 条字幕视频 + 62 位高僧档案 + 3,677 篇源慧问答 + 万行法师专题 | `/videos/` · `/masters/` · `yuanhui.buddhachat.online` · `/download?ch=seo-intent-masters` | **P0** |
| **8** | **因果、轮回、超度与人生困惑** | 因果业力能改变吗？给先人超度念什么经？职场/家庭困境 / *Buddhist view on karma and changing destiny* | `yinguo-yeli` / `mingyun-gaibian` / `chaodu-jisi` + AI 问佛导师 + 每日运势 V3 | `/dharma/yinguo-yeli/` · `/download?ch=seo-intent-karma` | **P1** |
| **9** | **抄经静心与专注力训练** | 手机上怎么抄经？抄经能静心吗？抄心经注意事项 / *Buddhist sutra copying mindfulness practice* | 宣纸墨韵抄经描红 + 作品留存 + `dujing-chaojing` / `shijian-gaoxiao` 专题 | `/dharma/dujing-chaojing/` · `/download?ch=seo-intent-calligraphy` | **P1** |
| **10** | **AI 学佛工具与多语种佛学索引** | 有没有懂佛法的 AI？给 ChatGPT/Claude 接佛学知识库 / *Buddhist AI mentor and Dharma MCP server* | AI 问佛（Ask）+ 开源知识库（GitHub）+ Dharma MCP Server + `llms.txt` | `github.com/ohmybuddhabloom/buddhachat-dharma-knowledge` · `/download?ch=seo-intent-ai` | **P2** |

---

## 四、分阶段落地优先级路线图（不冲突、可衡量）

1. **P0（今晚已在本 PR 落盘，待审核合并）**：
   - 重启停更自 12-09 的 `buddhachat-dharma-knowledge`，上线中英文「最全佛教内容 + 最全修行模式」总指南、八大修持模式实操指南、全域意图资产矩阵；
   - 交付[视频标题与简介 SEO/GEO 改造规范与首批评级改写包](./video-title-description-seo-geo-pack.md)（含 5 类模板 + 20 条真实视频/剧集改写清单）；
   - 补齐自动化链接完整性、`?ch=` 归因格式、属性测试、有界穷举形式化验证与隐式不变量脚本。
2. **P1（下个迭代，分仓独立 PR，严控范围不撞车）**：
   - `h5-zentube`：视频页 `<title>` 与 `VideoObject.name` 对短标题/模糊标题自动拼接或采用 `seoSubtitle`；解除源慧视频 9 字硬编码分享描述；在视频详情页 SSR 底部增加带 `?ch=zentube-video` 的修行模式承接卡；
   - `BuddhaChat-official-site`：新增 `/practice/`（中/繁/英）完整修行模式落地页，更新 `llms.txt` 纳入六大修法/197 门课/每日运势，并为 `/dharma/`、`/masters/` 下载入口统一打标 `?ch=dharma-hub`、`?ch=masters-hub`；
   - 视频发布流：《每日一问》已完片 76+ 集按改写包规范批量生成双语发布元数据草稿，待负责人抽检后分批上 YouTube/视频号/小红书/B站。
3. **P2（持续复利与 KPI 闭环）**：
   - 接入 GSC / Bing Webmaster / `?ch=` 转化漏斗周报，按月用同一组 20 个中英文核心提问复测 ChatGPT、Perplexity、Gemini、Google AI Overviews 引用率；
   - 联动 T-9 佛典站上线与 T-10 MCP 升级后，将两处真实新能力反向回写本知识库与 `llms.txt`（保持跨页面事实完全一致）。

---

## 延伸链接
- [最全佛教内容与全模式修行总指南（中文）](../guides/complete-buddhist-content-and-practice-modes-zh.md)
- [Complete Buddhist Content & Practice Modes Guide (EN)](../guides/complete-buddhist-content-and-practice-modes-en.md)
- [视频标题与简介 SEO/GEO 改造规范与首批评级改写包](./video-title-description-seo-geo-pack.md)
- [返回开源知识库总目录](../README.md)
