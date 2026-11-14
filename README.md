# 刚刚Gemini 3.5 发布，国内直接使用！

> 官方状态校正：2026 年 7 月 11 日（Asia/Shanghai）

## Gemini 3.5 最新官方结论

Google 已将 **Gemini 3.5 Flash** 标记为 GA、稳定并可用于规模化生产。当前官方模型 ID 是 `gemini-3.5-flash`。截至本次更新，Google 官方模型目录尚未列出可公开使用的 Gemini 3.5 Pro，因此本文不会把第三方流传的发布日期或跑分当作已确认事实。

### 核心规格

| 项目 | Gemini 3.5 Flash |
| --- | --- |
| 状态 | GA / Stable |
| 输入 | 文本、图片、视频、音频、PDF |
| 输出 | 文本 |
| 输入上下文 | 1,048,576 tokens |
| 最大输出 | 65,536 tokens |
| Thinking | `minimal`、`low`、`medium`（默认）、`high` |
| 工具 | Search Grounding、Maps Grounding、File Search、Code Execution、URL Context、Function Calling |
| API | Interactions API、GenerateContent API、Batch、Flex、Priority |
| 知识截止 | 2025 年 1 月；更新信息应使用 Search Grounding |

### 这次真正值得关注的新特性

- **Agent 与编码优先**：支持子 Agent 部署、快速 Agent 循环、迭代编码与长周期多步骤任务。
- **跨轮思维保留**：对话历史包含 thought signatures 时，可延续中间推理上下文，改善调试和重构等任务。
- **四档思考强度**：`minimal` 优先速度，`low` 兼顾延迟和质量，`medium` 适合大多数复杂任务，`high` 用于困难代码、数学和 Agent 工作。
- **组合工具调用**：同一次请求可以组合 Google Search、URL Context、代码执行和自定义函数。
- **多模态函数结果**：函数返回值可以包含图片、音频等媒体内容。
- **生产推理选项**：支持 Standard、Batch、Flex、Priority 与 Context Caching。

### 官方价格（每 100 万 tokens）

| 模式 | 输入 | 输出（含 thinking tokens） |
| --- | ---: | ---: |
| Standard | $1.50 | $9.00 |
| Batch | $0.75 | $4.50 |
| Flex | $0.75 | $4.50 |
| Priority | $2.70 | $16.20 |

Context Caching 输入价格为 Standard $0.15、Batch $0.075、Flex $0.08、Priority $0.27 / 100 万 tokens；存储价格当前为 $1.00 / 100 万 tokens / 小时。价格与限额可能变化，生产接入前请复核官方页面。

### Gemini 3.5 Live Translate

`gemini-3.5-live-translate-preview` 是低延迟语音到语音实时翻译模型，支持 70+ 语言。输入为语音，输出为翻译语音和文本转录；输入上限 131,072 tokens，输出上限 65,536 tokens。它仍是 Preview，不应与 GA 的 Gemini 3.5 Flash 混为一谈。

### 官方来源

- [Gemini 3.5 Flash 新特性与迁移指南](https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.5)
- [Gemini 3.5 Flash 模型规格](https://ai.google.dev/gemini-api/docs/models/gemini-3.5-flash)
- [Gemini API 定价](https://ai.google.dev/gemini-api/docs/pricing)
- [Gemini 3.5 Live Translate 模型规格](https://ai.google.dev/gemini-api/docs/models/gemini-3.5-live-translate-preview)
- [Google AI Studio](https://aistudio.google.com/)

GitHub Pages：https://xianyu110.github.io/gemini3.5/

---

以下保留原 Google I/O 2026 长文、图片与观点，作为发布背景材料；涉及具体模型能力时，以上方官方校正版为准。

Google I/O 2026 开完之后，我最大的感受是：**Google 终于把自己手里的牌摊开了。**

过去半年，AI 圈的注意力经常被 OpenAI、Anthropic、xAI、国内视频模型抢走，但 Google 真正可怕的地方，从来不是单点模型能力，而是它可以把模型塞进搜索、地图、YouTube、Gmail、Docs、Android、Cloud 和硬件里。

这次发布会就是这个方向的集中展示。

![图片](https://upload.maynor1024.live/file/1779235914584_article-01.png)

国内想直接体验 Gemini 的，可以用这个入口：

**国内使用 Gemini：** [https://gemini-ultra.top/list/#/home](https://gemini-ultra.top/list/#/home)

![国内使用 Gemini 二维码](https://upload.maynor1024.live/file/1779237167170_geminiai-domestic-link.png)

## 一句话总览

这次 I/O 的核心不是“Google 发了几个新功能”，而是：

**Google 正在把 Gemini 从一个模型，升级成覆盖搜索、办公、开发、消费、硬件和科研的系统级 AI 层。**

| 层级 | 对应发布 | 代表意义 |
| --- | --- | --- |
| **模型层** | Gemini 3.5 Flash、Gemini Omni Flash | 更快、更便宜、更适合 Agent 调用 |
| **产品层** | Gemini App、Docs Live、NotebookLM | 把聊天能力塞进日常应用 |
| **Agent 层** | Antigravity 2.0、Spark、Android Halo | 让 AI 从回答问题变成持续执行任务 |
| **搜索层** | AI Mode、Search Agents、Agentic Coding | 搜索从信息入口变成任务入口 |
| **商业层** | UCP、AP2、Universal Cart | 为 Agent 购物和付款铺基础设施 |
| **底座层** | TPU 8、Gemini for Science、Code Mender | 继续强化算力和科研护城河 |

## 一、Gemini 3.5 Flash：Google 给 Agent 时代准备的主力模型

先看模型。

这次真正的主角不是 Pro，而是 **Gemini 3.5 Flash**。

![图片](https://upload.maynor1024.live/file/1779235923082_article-02.png)

Flash 系列过去给人的感觉是“轻量、便宜、快速”，Pro 才是旗舰。但这一次，3.5 Flash 的定位明显变了。

它不是单纯追求知识题第一，而是更强调：

- **编码能力**
- **Agent 能力**
- **工具调用能力**
- **高吞吐速度**
- **更低综合成本**

![图片](https://upload.maynor1024.live/file/1779235928624_article-03.png)

| 测试 | Gemini 3.5 Flash | Gemini 3.1 Pro |
| --- | --- | --- |
| Terminal-Bench 2.1 | **76.2%** | 70.3% |
| GDPval-AA | **1656 Elo** | 1314 Elo |
| Humanity's Last Exam | 40.2% | **44.4%** |
| ARC-AGI-2 | 72.1% | **77.1%** |

这个结果很有意思。

3.5 Flash 在编码和真实任务上明显更强，但在世界知识和抽象推理上不一定全面领先。

所以它的产品思路很清楚：

**Google 不一定要让 Flash 成为“最会考试”的模型，而是要让它成为“最会干活”的模型。**

![图片](https://upload.maynor1024.live/file/1779235933365_article-04.png)

价格也说明了这一点：

- 输入：**$1.50/百万 token**
- 输出：**$9.00/百万 token**
- 上下文：**100 万 token**
- 速度：比其他前沿模型快 **4 倍**

![图片](https://upload.maynor1024.live/file/1779235943653_article-05.png)

如果你把它放到 Agent 工作流里看，这个模型很关键。

Agent 不是问一次答一次，而是要不停拆任务、读文件、写代码、调用工具、检查结果。模型要足够快，成本要可控，还要能稳定调用工具。

这正是 3.5 Flash 的产品位置。

![图片](https://upload.maynor1024.live/file/1779235943038_article-06.png)

## 二、Gemini Omni Flash：多模态野心还在，但第一版不必神化

**Gemini Omni Flash** 是另一个值得关注的模型。

Google 对它的描述很大：可以从任何输入创造任何内容。

![图片](https://upload.maynor1024.live/file/1779235944651_article-07.png)

但从实际体验和现场信息看，Omni Flash 更像是“先把路线拿出来”。

它的亮点是：

- 支持更统一的多模态生成
- 可以处理视频相关任务
- 可以保持视频局部内容不变，只修改其他部分
- 后续还有 Omni Pro

![图片](https://upload.maynor1024.live/file/1779235953203_article-08.png)

![图片](https://upload.maynor1024.live/file/1779235957626_article-09.png)

但它的问题也明显：

- 效果还不够稳
- 中文语音体验还需要打磨
- 视频模型的竞争压力很大

所以 Omni 这条线，我会先观察，不急着吹爆。

真正值得关注的是：**Google 已经把文本、图像、视频、音频都纳入 Gemini 家族的统一叙事里。**

## 三、Gemini App：从聊天框变成入口

Gemini App 这次换了全新设计语言 **Neural Expressive**。

![图片](https://upload.maynor1024.live/file/1779235960312_article-10.png)

视觉上，它从过去偏冷淡的灰白界面，变成了更明显的蓝色渐变。

移动端也同步调整。

![图片](https://upload.maynor1024.live/file/1779235962754_article-11.png)

更关键的是产品结构：

1. 上传文件、调用工具、选附件被统一到 `+` 号里。
2. 模型选择器里出现了思维水平选项。
3. 设置里出现了使用情况和每周限额。

![图片](https://upload.maynor1024.live/file/1779235971237_article-12.png)

![图片](https://upload.maynor1024.live/file/1779235965797_article-13.png)

这意味着 Gemini App 已经越来越像一个“AI 工作入口”，而不是单纯的聊天页面。

## 四、Google 把 AI 塞进地图、YouTube 和文档

Google 的优势在这里体现得很明显：它有太多高频产品可以接 Gemini。

### Ask Maps

Google Maps 加了 **Ask Maps**。

![图片](https://upload.maynor1024.live/file/1779235973477_article-14.png)

你可以直接用自然语言问地图复杂问题，比如临时买衣服、规划路线、考虑时间和场景。

![图片](https://upload.maynor1024.live/file/1779235974853_article-15.png)

这不是简单搜索地点，而是让地图理解你的真实意图。

### Ask YouTube

YouTube 也做了类似能力。

你可以直接问视频内容相关的问题，它给你整理概览、小贴士和相关片段，还能基于上下文继续追问。

![图片](https://upload.maynor1024.live/file/1779235983661_article-16.png)

### Docs Live

Docs Live 的方向更激进：不用打字，直接说话，让 Gemini 帮你整理文档。

![图片](https://upload.maynor1024.live/file/1779235989036_article-17.png)

现场演示里，用户一边想一边说，Gemini 自动调 Drive、邮件、简历和日程，然后生成结构化文档。

![图片](https://upload.maynor1024.live/file/1779235991793_article-18.png)

这背后的趋势是：**Google 正在把传统软件里的输入框，改造成自然语言入口。**

## 五、NotebookLM：从学习工具变成知识工作台

NotebookLM 这次也有不少更新。

![图片](https://upload.maynor1024.live/file/1779236001671_article-20.png)

重点包括：

- 电影级视频概览
- 信息图 10 种预设风格
- 闪卡和测验升级
- Gemini App 与 NotebookLM 打通
- 支持 EPUB
- 幻灯片导出 PPTX
- 聊天记录自动保存
- 进入 Google Classroom

这说明 NotebookLM 已经不只是“把资料丢进去问问题”，而是越来越像完整的知识学习和内容生成工作台。

## 六、Antigravity 2.0：Google 的开发者 Agent 入口

Agent 是这次发布会最重要的主线之一，而开发者端的代表就是 **Antigravity 2.0**。

![图片](https://upload.maynor1024.live/file/1779236013539_article-21.png)

这次 Antigravity 从 IDE 插件，升级成了更完整的独立 Agent 工作环境。

![图片](https://upload.maynor1024.live/file/1779236009925_article-22.png)

关键更新：

| 更新 | 意义 |
| --- | --- |
| **独立桌面应用** | 不再只是 IDE 插件 |
| **Antigravity CLI** | 替代 Gemini CLI 的位置 |
| **Antigravity SDK** | 让开发者把 agent harness 跑到自己的服务器 |
| **原生语音支持** | 把语音也接入开发工作流 |

![图片](https://upload.maynor1024.live/file/1779236017845_article-23.png)

最重磅的是官方迁移信号：

**2026 年 6 月 18 日之后，Gemini CLI 和 Gemini Code Assist IDE 扩展会停止对 Pro/Ultra 用户服务。**

这意味着 Google 的开发者 AI 路线，会往 Antigravity 集中。

现场演示也很夸张：让 Antigravity + Gemini 3.5 Flash 从零构建一个操作系统。

![图片](https://upload.maynor1024.live/file/1779236024581_article-24.png)

![图片](https://upload.maynor1024.live/file/1779236032169_article-25.png)

这就是 Google 对开发者说的核心信息：

**未来写代码不是一个模型在聊天框里回答你，而是一群 Agent 在一个工程环境里并行干活。**

## 七、Spark 和 Android Halo：个人 Agent 的运行方式

**Gemini Spark** 是面向个人和团队的云端 Agent。

![图片](https://upload.maynor1024.live/file/1779236031808_article-26.png)

它跑在 Google Cloud 的专属虚拟机上，可以 **24/7 不间断**执行任务。

典型场景包括：

- 写团队邮件
- 整理 Gmail、Docs、聊天记录
- 生成表格
- 跟踪回复
- 做 Slides
- 按你的写作风格起草内容

![图片](https://upload.maynor1024.live/file/1779236033237_article-27.png)

![图片](https://upload.maynor1024.live/file/1779236041609_article-28.png)

![图片](https://upload.maynor1024.live/file/1779236044041_article-29.png)

![图片](https://upload.maynor1024.live/file/1779236053529_article-30.png)

Spark 的问题是，它先给美国 Google AI Ultra 订阅者。

订阅体系也因此重做：

![图片](https://upload.maynor1024.live/file/1779236057236_article-31.png)

| 订阅 | 价格 | 权益 |
| --- | --- | --- |
| **Ultra 新档** | **$100/月** | 5 倍 Pro 用量、20TB 存储、YouTube Premium、优先 Antigravity |
| **Ultra 顶配档** | **$200/月** | 保留所有顶配能力 |

Android Halo 则是另一个关键点。

![图片](https://upload.maynor1024.live/file/1779236052844_article-32.png)

它像是 Android 上给 Agent 准备的状态栏和控制中心，让你看到 Agent 正在做什么、进行到哪一步、是否需要确认。

这代表了一个新 UI 思路：**未来不是 App 在前台，Agent 在后台，而是 Agent 本身成为操作系统级对象。**

## 八、视觉生成：Google 想打完整创意工作流

Google 这次视觉生成的东西很多。

### Google Pics

![图片](https://upload.maynor1024.live/file/1779236065143_article-33.png)

**Google Pics** 是 Workspace 里的图像创作和编辑工具。

它支持目标分割，可以只改图里的某个元素，比如把狗换成猫、把衣服换颜色、保留背景不动。

![图片](https://upload.maynor1024.live/file/1779236066760_article-34.png)

### Stitch

**Stitch** 是 UI 设计工具。

![图片](https://upload.maynor1024.live/file/1779236064528_article-35.png)

这次更新了实时语音协作、导出代码、发布到 Netlify、打通 Antigravity。

![图片](https://upload.maynor1024.live/file/1779236077177_article-36.png)

### Flow

**Flow** 是 Google 的 AI creative studio。

![图片](https://upload.maynor1024.live/file/1779236077399_article-37.png)

这次更新包括：

1. 接入 Gemini Omni
2. 一张图生成 16 段不同机位视频
3. 大规模场景修改
4. Flow Tools
5. Flow Music

![图片](https://upload.maynor1024.live/file/1779236081678_article-38.png)

![图片](https://upload.maynor1024.live/file/1779236084244_article-39.png)

![图片](https://upload.maynor1024.live/file/1779236089677_article-40.png)

![图片](https://upload.maynor1024.live/file/1779236095675_article-41.png)

![图片](https://upload.maynor1024.live/file/1779236100560_article-42.png)

![图片](https://upload.maynor1024.live/file/1779236102356_article-43.png)

整体看，Google 想做的是从图片、UI、视频、配乐到溯源的一整套创意工作流。

## 九、SynthID：AI 内容溯源开始变成行业共识

**SynthID** 是这次很有故事感的更新。

![图片](https://upload.maynor1024.live/file/1779236102755_article-44.png)

它是 Google 的 AI 水印技术，用来识别哪些内容是 AI 生成的。

现在你可以在 Chrome 里右键图片，或者用圈选搜索，查看图片是否由 AI 生成。

![图片](https://upload.maynor1024.live/file/1779236110035_article-45.png)

![图片](https://upload.maynor1024.live/file/1779236111094_article-46.png)

最值得注意的是，**OpenAI、Kakao、ElevenLabs** 也加入了 SynthID。

![图片](https://upload.maynor1024.live/file/1779236117315_article-47.png)

![图片](https://upload.maynor1024.live/file/1779236123971_article-48.png)

AI 假图、假声音、假视频的问题，已经严重到行业必须一起处理。

## 十、搜索和电商：Google 的商业闭环

AI Mode 月活已经超过 **10 亿**。

![图片](https://upload.maynor1024.live/file/1779236127957_article-49.png)

这次搜索更新包括：

- 搜索框重做
- AI Overviews 和 AI Mode 合并
- Search Agents
- Agentic Coding 进入搜索

![图片](https://upload.maynor1024.live/file/1779236134227_article-50.png)

![图片](https://upload.maynor1024.live/file/1779236140419_article-51.png)

![图片](https://upload.maynor1024.live/file/1779236140446_article-52.png)

![图片](https://upload.maynor1024.live/file/1779236143693_article-53.png)

这是 Google 搜索从“信息检索”进入“任务执行”的关键一步。

而 Agent 电商，则是下一步商业闭环。

![图片](https://upload.maynor1024.live/file/1779236150564_article-54.png)

![图片](https://upload.maynor1024.live/file/1779236151565_article-55.png)

UCP 解决 Agent 怎么逛商店，AP2 解决 Agent 怎么被授权付款，Universal Cart 解决跨平台购物车。

![图片](https://upload.maynor1024.live/file/1779236154005_article-56.png)

![图片](https://upload.maynor1024.live/file/1779236160794_article-57.png)

![图片](https://upload.maynor1024.live/file/1779236169721_article-58.png)

如果这套跑通，Google 的商业模式会从广告推荐，继续延伸到 Agent 时代的交易基础设施。

## 十一、硬件、算力和科研

Android XR 眼镜也更新了。

![图片](https://upload.maynor1024.live/file/1779236171459_article-59.png)

它分成显示眼镜和音频眼镜两条路线。

![图片](https://upload.maynor1024.live/file/1779236173912_article-60.png)

![图片](https://upload.maynor1024.live/file/1779236180555_article-61.png)

![图片](https://upload.maynor1024.live/file/1779236179889_article-62.png)

现场展示里，眼镜可以配合 Gemini 导航、下单、拍照、生成卡通图片。

![图片](https://upload.maynor1024.live/file/1779236182739_article-63.png)

TPU 也到了第八代。

![图片](https://upload.maynor1024.live/file/1779236190573_article-64.png)

训练芯片 TPU 8t 面向大规模预训练，推理芯片 TPU 8i 面向低延迟和高速生成。

![图片](https://upload.maynor1024.live/file/1779236196550_article-65.png)

现场生成速度接近 **每秒 1500 个 token**。

![图片](https://upload.maynor1024.live/file/1779236201383_article-66.png)

科研方向包括 Gemini for Science、Weather Next、AI 制药和 Code Mender。

![图片](https://upload.maynor1024.live/file/1779236202244_article-67.png)

![图片](https://upload.maynor1024.live/file/1779236207805_article-68.png)

![图片](https://upload.maynor1024.live/file/1779236210049_article-69.png)

![图片](https://upload.maynor1024.live/file/1779236217612_article-70.png)

这才是 Google 最厚的底牌：**模型、产品、算力、数据、科研和生态，它都在同一家公司里。**

## 写在最后

这次 Gemini 3.5 发布，表面上看是一次模型更新。

但如果把所有发布串起来看，它其实是 Google 对 AI 时代的一次系统级布局：

- 用 **Gemini 3.5 Flash** 做高频工作模型
- 用 **Antigravity** 抢开发者入口
- 用 **Spark** 做个人云端 Agent
- 用 **AI Mode** 重构搜索
- 用 **Universal Cart** 探索 Agent 电商
- 用 **TPU 8** 和科研工具继续强化底层能力

所以我更愿意把这次发布会理解成：

**Google 不是在追赶 AI 聊天机器人，而是在重写自己所有产品的 AI 形态。**

国内想直接使用 Gemini，可以从这里进入：

**国内使用 Gemini：** [https://gemini-ultra.top/list/#/home](https://gemini-ultra.top/list/#/home)

![国内使用 Gemini 二维码](https://upload.maynor1024.live/file/1779237167170_geminiai-domestic-link.png)

**以上，如果觉得这篇有用，欢迎点赞、在看、转发。**
