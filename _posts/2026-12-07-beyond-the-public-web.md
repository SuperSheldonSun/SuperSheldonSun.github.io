---
layout: post
title: "公开互联网之外，还有多少信息？"
title_en: "How Much Information Lies Beyond the Public Web?"
description: "公网语料快用完了，顺着水线往下看看未来 AI 尤其是 Physical AI 需要的数据还在哪。"
description_en: "With public web data largely tapped out, a look below the waterline at where future data—especially for Physical AI—still lives."
lang: zh-Hans
date: 2026-12-07 20:40:00 -0500
---
<div data-i18n="zh" lang="zh-Hans" markdown="1">
现在大模型和 Agent 差不多已经把公网上的网页、论文、代码和电子书都吃干净了。接下来比较现实的一个问题是，剩下的数据还能从哪来，尤其是做 **Physical AI** 需要的那些本来就不在网上、跟互联网关系不大的数据。公开互联网只算露出水面的冰山一角，我把水线下面的信息大致分成五类，顺便理一理它们到底卡在哪里。
</div>

<div data-i18n="en" lang="en" markdown="1">
By now, LLMs and modern agents have chewed through most of the public web—webpages, papers, open-source code, and digitized books. The practical question from here is where the remaining data comes from, especially for **Physical AI**, which depends on signals that were never online to begin with. Since the public web is only the tip of the iceberg, I broke the rest down into five layers below the waterline to see where the real bottlenecks sit.
</div>

<figure class="diagram" aria-labelledby="public-web-figure-heading">
  <h2 id="public-web-figure-heading">
    <span data-i18n="zh" lang="zh-Hans">从公开网页往下看</span>
    <span data-i18n="en" lang="en">Below the public web</span>
  </h2>
  <section class="diagram-row surface" aria-labelledby="public-web-layer-0">
    <h3 class="layer" id="public-web-layer-0" style="--width:60%;--shade:7%">
      <span data-i18n="zh" lang="zh-Hans">公开网页和能拿到的资料</span>
      <span data-i18n="en" lang="en">Public &amp; reachable web</span>
    </h3>
    <div class="detail">
      <div data-i18n="zh" lang="zh-Hans">
        <p>公开网页、论文、开源代码、书籍，再加上花钱买授权或者人工能拿到的付费内容，基本都已经被吃得差不多了。</p>
        <p><strong>AI 现状</strong>　爬虫被付费墙挡住并不构成硬障碍，只要花钱或人工获取总能拿到，属于成本问题。</p>
      </div>
      <div data-i18n="en" lang="en">
        <p>Public pages, papers, open-source code, books, plus paywalled material available through licensing or manual collection, are mostly tapped out.</p>
        <p><strong>Where AI stands.</strong> Paywalls block scrapers, not human collection or licensing deals, which makes them a cost issue rather than a hard wall.</p>
      </div>
    </div>
  </section>
  <div class="waterline">
    <span data-i18n="zh" lang="zh-Hans">公开互联网水线</span>
    <span data-i18n="en" lang="en">Public web waterline</span>
  </div>
  <section class="diagram-row" aria-labelledby="public-web-layer-1">
    <h3 class="layer" id="public-web-layer-1" style="--width:68%;--shade:10%">
      <span data-i18n="zh" lang="zh-Hans">公司内网和私有数据</span>
      <span data-i18n="en" lang="en">Private &amp; internal data</span>
    </h3>
    <div class="detail">
      <div data-i18n="zh" lang="zh-Hans">
        <p>银行账本、晶圆厂工艺参数、医院病历和公司内部代码，都有各自的访问权限。</p>
        <p><strong>AI 现状</strong>　最核心的生产和敏感数据还是拿不到，但随着 AI 工具渗进办公，员工把未加密、未脱敏的信息直接发给闭源大模型，已经让一部分内网数据流出去了。</p>
      </div>
      <div data-i18n="en" lang="en">
        <p>Bank ledgers, fab parameters, medical records, and internal codebases all sit behind access controls.</p>
        <p><strong>Where AI stands.</strong> Core production and sensitive records stay locked down, though employees pasting unredacted context into closed models has already let parts of internal workflows leak out.</p>
      </div>
    </div>
  </section>
  <section class="diagram-row" aria-labelledby="public-web-layer-2">
    <h3 class="layer" id="public-web-layer-2" style="--width:76%;--shade:13%">
      <span data-i18n="zh" lang="zh-Hans">没存下来的瞬时信号</span>
      <span data-i18n="en" lang="en">Transient signals</span>
    </h3>
    <div class="detail">
      <div data-i18n="zh" lang="zh-Hans">
        <p>监控录像会循环覆盖，工业传感器通常只存异常片段，ATLAS 对撞机也只记录触发系统挑出来的碰撞。</p>
        <p><strong>数据难点</strong>　没触发警报的早期微弱波动会随缓冲区一起丢掉，而 Physical AI 想学会预判现场故障，缺的正是这部分过程信号。</p>
      </div>
      <div data-i18n="en" lang="en">
        <p>Surveillance footage overwrites on a loop, industrial sensors keep only anomaly windows, and ATLAS logs only triggered collisions.</p>
        <p><strong>Data gap.</strong> Subtle fluctuations below alarm thresholds vanish with the buffer—yet those process signals are exactly what Physical AI needs to anticipate failures.</p>
      </div>
    </div>
  </section>
  <section class="diagram-row" aria-labelledby="public-web-layer-3">
    <h3 class="layer" id="public-web-layer-3" style="--width:84%;--shade:16%">
      <span data-i18n="zh" lang="zh-Hans">离线与屏幕之外的世界</span>
      <span data-i18n="en" lang="en">Offline &amp; off-screen world</span>
    </h3>
    <div class="detail">
      <div data-i18n="zh" lang="zh-Hans">
        <p>纸质账本、胶片、手写信，还有大量不上网的日常动作和交流，本来就不在网络里。</p>
        <p><strong>数据难点</strong>　现实里很多判断和动作根本不经过键盘和屏幕，不到现场去采就拿不到。</p>
      </div>
      <div data-i18n="en" lang="en">
        <p>Paper ledgers, film, handwritten letters, and offline daily routines simply do not live online.</p>
        <p><strong>Data gap.</strong> Most physical actions and on-the-ground judgments never pass through a keyboard or screen and can only be captured in the field.</p>
      </div>
    </div>
  </section>
  <section class="diagram-row" aria-labelledby="public-web-layer-4">
    <h3 class="layer" id="public-web-layer-4" style="--width:92%;--shade:19%">
      <span data-i18n="zh" lang="zh-Hans">手感、经验与失败过程</span>
      <span data-i18n="en" lang="en">Tacit know-how &amp; failures</span>
    </h3>
    <div class="detail">
      <div data-i18n="zh" lang="zh-Hans">
        <p>老师傅听异响、厨师看火候、科研里试错后放弃的路线，很难写成单靠读文字就能学会的说明。</p>
        <p><strong>数据难点</strong>　只看成功论文和标准流程，很难让 Physical AI 学会手上的分寸和各种失败边界。</p>
      </div>
      <div data-i18n="en" lang="en">
        <p>Hearing a machine start to fail, judging heat by smell, or abandoning a dead-end experiment rarely turns into standalone written instructions.</p>
        <p><strong>Data gap.</strong> Published papers and clean SOPs rarely teach Physical AI the right touch or where failure boundaries actually lie.</p>
      </div>
    </div>
  </section>
  <section class="diagram-row" aria-labelledby="public-web-layer-5">
    <h3 class="layer" id="public-web-layer-5" style="--width:100%;--shade:22%">
      <span data-i18n="zh" lang="zh-Hans">未被观测的物理细节</span>
      <span data-i18n="en" lang="en">The unobserved world</span>
    </h3>
    <div class="detail">
      <div data-i18n="zh" lang="zh-Hans">
        <p>深海、大气湍流、细胞变化，或者机械手接触物体瞬间的受力，仪器只能间隔着采到一部分。</p>
        <p><strong>数据难点</strong>　网页读再多也补不出没测过的物理量，只能靠增加传感器和机器人在真实环境里自己去采。</p>
      </div>
      <div data-i18n="en" lang="en">
        <p>Deep-sea habitats, atmospheric turbulence, cellular changes, and fine contact forces are only sampled sparsely by instruments.</p>
        <p><strong>Data gap.</strong> Reading more webpages cannot fill in unmeasured physics; that data requires new sensors and robots collecting feedback directly in the world.</p>
      </div>
    </div>
  </section>
  <figcaption>
    <span data-i18n="zh" lang="zh-Hans">各层宽度仅用于示意。</span>
    <span data-i18n="en" lang="en">Layer widths are illustrative.</span>
  </figcaption>
</figure>

<div class="copy" data-i18n="zh" lang="zh-Hans" markdown="1">
## 1. 付费墙和公司内网

公开网页之外确实还有一些付费墙、登录墙，或者设了反爬的平台。不过爬虫抓不到，靠订阅、买授权或者人工采集还是能拿到手，本质上只是成本问题，算不上真正的障碍。

真正隔着权限的是公司内网里的私有数据，比如银行的实时交易账本、晶圆厂的工艺参数、航空发动机的试车日志、医院电子病历，还有内部代码和聊天记录。能搜到一颗芯片的公开规格，但看不到产线上哪批晶圆出了波动、工程师当时怎么调的。IDC 在 2026 年 6 月的预测里估计，企业产生的数据占全球年度数据生成量的比例，会从 2025 年的 **70%** 升到 2030 年的 **83%**。

但现实里公司内网的边界也没有想象中那么死。现在闭源大模型公司在方方面面渗进企业日常办公，不少员工习惯把没加密、没脱敏的工作内容直接发给模型处理，某种程度上，一部分原本属于内网的经验和逻辑已经被闭源模型接触到了。纯文本和代码这块早晚会摸到天花板，往后卡住 **Physical AI** 的，主要是下面几层本身就不在互联网上的数据。

<p class="source"><a href="https://www.idc.com/resource-center/definitions/what-are-the-global-datasphere-and-global-storagesphere/" target="_blank" rel="noopener noreferrer">IDC Global DataSphere 与 Global StorageSphere</a></p>

## 2. 没存下来的瞬时信号

现实里还有很大一块数据不是被权限锁住了，而是产生之后根本没留下来。街上的监控会循环覆盖，工厂传感器往往只存出故障前后一小段，车队也只挑特定场景的激光雷达数据回传。欧洲核子研究中心的 ATLAS 实验就是个例子，Run 2 期间触发系统每秒要面对约 **4,000 万次**束团交叉，最后平均每秒只记录下来大约 **1,000 个**物理碰撞事件。

IDC 估计全球年度数据生成量会从 2025 年的 **218.4 ZB** 涨到 2030 年的 **718.5 ZB**，而 2030 年已安装的存储容量预计超过 **26 ZB**。这两个数口径不同，前者算的是创建、采集、复制和消费的年度总流量，后者是可反复使用的硬件容量，不能直接拿来相除得出有多少原始数据被丢掉。不过对文本模型来说丢了过程影响不大，对要在现场跑的 Physical AI 来说，没触发警报前那段微弱波动其实最有用，现在大多直接清掉了。

说到底，这卡住的不只是存储，更是触发器问题。不只是 ATLAS，人脑平时也没法把每毫秒的视觉和触觉原始流全盘存下来，同样是在做高强度过滤。工厂传感器现在的尴尬，往往不在于没全量落盘，而在于触发条件太钝——等到故障警报响了才开始录，错过了真正值钱的微弱前兆；可反过来真要把所有现场信号全量存下来，成本和信噪比又未必扛得住。所以往后更现实的做法，大概不是把水管无限加粗，而是给物理世界做更聪明的边缘端 trigger，靠轻量化模型在现场识别出“这会儿有点不对劲”，再把前因后果留下来。

<p class="source"><a href="https://arxiv.org/abs/2007.12539" target="_blank" rel="noopener noreferrer">ATLAS Run 2 触发系统论文</a> · <a href="https://www.idc.com/resource-center/definitions/what-are-the-global-datasphere-and-global-storagesphere/" target="_blank" rel="noopener noreferrer">IDC 数据生成量与存储容量口径</a></p>

## 3. 离线和屏幕之外的世界

地方档案馆里的旧账本、胶片、手写信件，很多到今天还得去现场看，就算目录上了网，原件也未必扫描过。根据 ITU《Facts and Figures 2026》，全球现在还有大约 **20 亿人**处于离线状态，差不多占总人口的 **24%**。

就算在网络很普及的地方，生活里照样有大量动作和交流根本不经过屏幕，比如村子里怎么判断播种时机、方言在家里怎么用、线下现金交易时的口头约定，或者工人进车间习惯先看哪几个表盘。这些信息本来就不是为了上网而存在的。

<p class="source"><a href="https://www.itu.int/itu-d/reports/statistics/facts-figures-2026/" target="_blank" rel="noopener noreferrer">ITU《Facts and Figures 2026》</a></p>

## 4. 手感、经验与失败记录

老师傅听异响判断机器哪里出了问题，厨师听声音和闻气味决定什么时候收火，人手抓一个薄塑料杯时知道用多大劲才不会捏扁。这些隐性经验在现场带人可以示范出来，但很难写成单靠读文字就能复现的说明。

另外公开记录本来就偏爱成功结果。Franco、Malhotra 和 Simonovits 追踪了 **221 项**社会科学实验，发现结果越显著的研究越容易写成论文发表。工程和科研里大体都一样，发出来的多半是跑通的结果和标准流程，中间试错、搞砸和放弃的路线很少留下来。对需要跟物理世界交互的 Physical AI 来说，光看“正确步骤”是不够的，它还得知道哪里容易出错、用力过猛会怎么坏，而这种失败边界恰恰最缺记录。

更拧巴的是，这些失败边界既没法靠等，也没法随便造。除了大家只爱发成功结果，工业和现实场景里还有一个更实际的障碍：试错成本太高了。没人愿意为了给模型攒负样本，故意在晶圆产线上多废几批货，或者让真机反复去撞坏设备。就算真把老师傅的动作和力度完整录下来，人手和机械手的自由度、触觉传感器形态差异不小，数据本身还隔着一道跨本体迁移的坎。这大概也是为什么现在做 Physical AI 往往会在两条路上拉扯：一条靠第一视角穿戴设备、遥操作和数据工厂硬啃真实采集；另一条寄希望于世界模型和仿真环境，在虚拟里低成本地“摔够一万次”，再用少量真机数据去对齐物理缝隙。

<p class="source"><a href="https://doi.org/10.1126/science.1255484" target="_blank" rel="noopener noreferrer">Franco、Malhotra 与 Simonovits，<i>Science</i>，2014</a></p>

## 5. 压根没有被观测到的细节

深海生态、大气里的小尺度湍流、细胞内的分子变化，或者机械臂接触物体瞬间的微小形变，很多都超出了现有传感器的覆盖范围或采样率。温度传感器每分钟记一次读数，写进表里的只是那个位置和时刻的一个点，两次采样之间发生了什么只能靠其他测量或模型去推。

## 未来数据的来源

整体捋下来，公网上的网页和书基本吃得差不多了，付费墙靠花钱和人工能绕过去，公司内网也在日常工具的使用里透出一部分，留在纯数字文本里的增量确实快见顶了。

往后尤其是对 **Physical AI** 来说，真正缺的还是水线下面这些跟互联网没太多关系的数据：来不及存下来的物理信号、离线和屏幕外的现场记录、很难写清楚的手感与失败边界，以及还没装传感器去测的物理过程。这些数据不会自己出现在网页上等人去爬，要补齐它们，只能靠在真实环境里铺更多传感器、用更聪明的触发器把关键过程留下来、尽量记录现场经验，或者借着仿真环境和可控的真机交互把失败边界补齐。

下次看到讨论训练数据还能撑多久，或者自己检索某件事找不到答案时，可以先分清楚这件事是被权限挡住了，还是在物理世界里根本没人测过、没人留下来。
</div>

<div class="copy" data-i18n="en" lang="en" markdown="1">
## 1. Paywalls and company intranets

Outside open webpages there are still paywalls, login gates, and sites with anti-scraping protections. Even if automated crawlers bounce off them, subscribing, licensing, or collecting the material manually still works, so those are mostly cost barriers rather than hard data walls.

What actually sits behind permissions is private data inside companies: real-time bank ledgers, semiconductor fab settings, jet-engine test logs, electronic medical records, and internal code or chats. You can look up a chip’s public specs without ever seeing which batch of wafers went out of tolerance or how engineers brought it back. In its June 2026 forecast, IDC put the enterprise share of annual global data generation at **70%** in 2025 and projected **83%** by 2030.

In practice, though, corporate boundaries are not completely sealed. As closed-model AI providers integrate deeper into everyday work, employees routinely paste unencrypted, unredacted business context into models, giving closed systems exposure to parts of internal workflows. Pure digital text and code will eventually hit a ceiling, leaving **Physical AI** constrained mainly by the non-internet layers below.

<p class="source"><a href="https://www.idc.com/resource-center/definitions/what-are-the-global-datasphere-and-global-storagesphere/" target="_blank" rel="noopener noreferrer">IDC Global DataSphere and Global StorageSphere</a></p>

## 2. Transient signals that never get saved

A large share of real-world data is not gated by permissions; it simply is not kept. Security footage overwrites on a loop, factory sensors often retain only short windows around faults, and vehicle fleets upload lidar logs selectively. CERN’s ATLAS experiment is a concrete case: during Run 2, its trigger system handled roughly **40 million bunch crossings per second** and recorded about **1,000 physics events per second** on average.

IDC estimates annual global data generation will grow from **218.4 ZB** in 2025 to **718.5 ZB** in 2030, while installed storage capacity in 2030 is projected at just over **26 ZB**. Because the first figure measures yearly flow (creation, capture, copying, consumption) and the second measures reusable hardware capacity, dividing one by the other does not tell you how much raw data was discarded. Still, while missing background streams rarely matter for text models, the subtle fluctuations before an alarm trips are often the most useful signals for Physical AI, and most of them are cleared away.

At bottom, this is not just a storage bottleneck—it is a trigger problem. It is not only ATLAS: the human brain cannot keep every millisecond of raw visual and tactile input either, and relies on heavy filtering. The awkward reality with factory sensors is rarely that they fail to save everything, but that their triggers are too blunt—recording only after an alarm trips, once the subtle warning signs that actually matter have passed. Yet storing every raw signal on the floor is hard to justify on cost or signal-to-noise ratio. The more realistic path forward is probably not to widen the pipe indefinitely, but to build smarter edge triggers for the physical world: lightweight models running on site that spot when something feels off and keep the context leading up to and following it.

<p class="source"><a href="https://arxiv.org/abs/2007.12539" target="_blank" rel="noopener noreferrer">ATLAS Run 2 trigger paper</a> · <a href="https://www.idc.com/resource-center/definitions/what-are-the-global-datasphere-and-global-storagesphere/" target="_blank" rel="noopener noreferrer">IDC’s definitions for data generation and storage capacity</a></p>

## 3. The offline and off-screen world

Old ledgers in local archives, film reels, and handwritten letters often still require an in-person visit, and online catalogs frequently point to originals that have not been scanned. According to the ITU’s *Facts and Figures 2026*, roughly **2 billion people**—around **24%** of the world’s population—remain offline.

Even in heavily connected places, plenty of actions and communication never go through a screen, from how a village decides when to plant or how a local dialect is spoken at home to verbal terms in a cash deal or which gauges a technician checks first upon walking onto a floor. None of this exists for the web.

<p class="source"><a href="https://www.itu.int/itu-d/reports/statistics/facts-figures-2026/" target="_blank" rel="noopener noreferrer">ITU, <i>Facts and Figures 2026</i></a></p>

## 4. Feel, know-how, and unrecorded failures

An experienced technician hears a slight off-sound in a machine, a cook tells when to pull a pan off the heat by sound and smell, and a person knows how much grip a thin plastic cup can take without crushing. That tacit know-how can be demonstrated in person, but is hard to turn into written instructions someone can follow from text alone.

Public records also skew toward successful outcomes. Franco, Malhotra, and Simonovits followed **221 social science experiments** and found that studies with stronger results were more likely to be written up and published. Engineering and research work similarly: working demos and final procedures get shared, while dead ends, broken setups, and abandoned paths rarely get documented. For Physical AI interacting with the real world, reading the happy path is not enough; it also needs failure boundaries and warning signs, which are the hardest records to find.

Worse, those failure boundaries can neither be waited for passively nor cheaply manufactured. Beyond the bias toward publishing successes, industrial and real-world settings run into a more practical barrier: trial and error is expensive. Nobody wants to scrap a few extra batches of wafers on a fab line, or keep crashing real hardware, just to collect negative examples for a model. Even when a veteran’s motions and forces are recorded in full, human hands and robotic hands differ enough in degrees of freedom and tactile sensing that the data still has to clear a cross-embodiment transfer gap. That is largely why teams building Physical AI tend to pull in two directions: one grinds through real-world capture with egocentric wearables, teleoperation, and data factories; the other bets on world models and simulation to “fall ten thousand times” cheaply in virtual environments, then bridges the physical gap with a small amount of real-robot data.

<p class="source"><a href="https://doi.org/10.1126/science.1255484" target="_blank" rel="noopener noreferrer">Franco, Malhotra, and Simonovits, <i>Science</i>, 2014</a></p>

## 5. Details that were never measured

Deep-sea ecosystems, small-scale atmospheric turbulence, molecular changes inside cells, or fine contact forces during robotic grasping often fall outside existing sensor coverage or sampling rates. A thermometer logging once a minute gives one reading at one location per tick, leaving everything between samples to be inferred from other measurements or models.

## Where future data comes from

Taken together, public webpages and digitized books are mostly spoken for, paywalls can be crossed with licensing or manual collection, and even corporate intranets leak context as AI tools spread through daily work. Gains from pure digital text and code are approaching their limit.

Going forward—especially for **Physical AI**—the real shortage lies below the waterline in data unrelated to the internet: transient physical signals that are never stored, offline and off-screen reality, tacit feel and failure boundaries, and physical processes without sensors on them. None of that shows up on webpages waiting to be scraped. Filling those gaps depends on deploying more sensors in real environments, using smarter triggers to keep the operational context that matters, capturing hands-on experience, and pairing simulation with controlled real-world interaction to map out failure boundaries.

When assessing how long training data can last—or why a search comes up empty—it helps to separate what is merely behind an access gate from what nobody in the physical world ever measured or saved.
</div>
