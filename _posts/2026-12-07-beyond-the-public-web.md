---
layout: post
title: "公开互联网之外，还有多少信息？"
title_en: "How Much Information Lies Beyond the Public Web?"
description: "从私有数据到未被观测的世界，看看公开互联网遗漏了什么。"
description_en: "From private data to the unobserved world, looking at what the public web leaves out."
lang: zh-Hans
date: 2026-12-07 20:40:00 -0500
---
<div data-i18n="zh" lang="zh-Hans" markdown="1">
搜索引擎能找到开源代码、新闻和论文。它找不到工厂昨晚的原始监测记录，也找不到老师傅听出机器故障时捕捉到的那点异响。它们都是真实世界里有用的信息，只是很少以能被搜索的方式留下来。

公开互联网像露出水面的冰山一角。我把水线以下的信息分成五类，看看它们在记录、保存、公开和检索的过程中，分别在哪里被漏掉。
</div>

<div data-i18n="en" lang="en" markdown="1">
A search engine can find open-source code, news stories, and papers. It is unlikely to find the raw readings from a factory last night or the slight change in sound that told an experienced technician a machine was about to fail. Both are useful pieces of information. Both rarely survive in a form you can search.

The public web is the tip of the iceberg. Below the waterline are five kinds of information that show what can drop out as we record it, keep it, share it, and make it searchable.
</div>

<figure class="diagram" aria-labelledby="public-web-figure-heading">
  <h2 id="public-web-figure-heading">
    <span data-i18n="zh" lang="zh-Hans">从公开网页往下看</span>
    <span data-i18n="en" lang="en">Below the public web</span>
  </h2>
  <section class="diagram-row surface" aria-labelledby="public-web-layer-0">
    <h3 class="layer" id="public-web-layer-0" style="--width:60%;--shade:7%">
      <span data-i18n="zh" lang="zh-Hans">公开网页</span>
      <span data-i18n="en" lang="en">Public web</span>
    </h3>
    <div class="detail">
      <div data-i18n="zh" lang="zh-Hans">
        <p>维基百科、公开论文和开源项目都能提供有用线索。能公开访问的网页，还要经过爬取和索引，才有机会出现在搜索结果里。</p>
        <p><strong>AI 盲区</strong>　搜索结果受抓取、索引和排序影响。模型从公开网页学到的内容，也受到谁愿意发布、用哪种语言发布的影响。</p>
      </div>
      <div data-i18n="en" lang="en">
        <p>Wikipedia, public papers, and open-source projects can all provide useful leads. A public page still needs to be crawled and indexed to appear in search results.</p>
        <p><strong>AI blind spot.</strong> Search results depend on crawling, indexing, and ranking. What a model learns from the public web also depends on who publishes and in which language.</p>
      </div>
    </div>
  </section>
  <div class="waterline">
    <span data-i18n="zh" lang="zh-Hans">公开互联网水线</span>
    <span data-i18n="en" lang="en">Public web waterline</span>
  </div>
  <section class="diagram-row" aria-labelledby="public-web-layer-1">
    <h3 class="layer" id="public-web-layer-1" style="--width:68%;--shade:10%">
      <span data-i18n="zh" lang="zh-Hans">私有数据</span>
      <span data-i18n="en" lang="en">Private data</span>
    </h3>
    <div class="detail">
      <div data-i18n="zh" lang="zh-Hans">
        <p>银行账本、晶圆厂工艺参数、医院病历和公司内部代码，都可能已经数字化，并有各自的访问权限。</p>
        <p><strong>AI 盲区</strong>　通用模型可以解释故障类型。要知道某条产线为什么停机，需要有权限查看那条产线的记录。</p>
      </div>
      <div data-i18n="en" lang="en">
        <p>Bank ledgers, semiconductor process settings, medical records, and internal code may all be digital and subject to access controls.</p>
        <p><strong>AI blind spot.</strong> A general model can explain types of equipment failure. Diagnosing why a particular production line stopped takes access to that line’s records.</p>
      </div>
    </div>
  </section>
  <section class="diagram-row" aria-labelledby="public-web-layer-2">
    <h3 class="layer" id="public-web-layer-2" style="--width:76%;--shade:13%">
      <span data-i18n="zh" lang="zh-Hans">瞬时数据</span>
      <span data-i18n="en" lang="en">Transient data</span>
    </h3>
    <div class="detail">
      <div data-i18n="zh" lang="zh-Hans">
        <p>监控录像会被覆盖，传感器可能只保留异常片段。ATLAS 则用触发系统筛选要记录的碰撞事件。</p>
        <p><strong>AI 盲区</strong>　留存的数据反映了当时的筛选规则。阈值以下的早期征兆可能已经随缓冲区一起消失。</p>
      </div>
      <div data-i18n="en" lang="en">
        <p>Surveillance footage can be overwritten. Sensors may save only segments around anomalies. ATLAS uses a trigger system to select collisions to record.</p>
        <p><strong>AI blind spot.</strong> The surviving records reflect the rules used to keep them. Early warning signs below a threshold may have vanished with the original buffer.</p>
      </div>
    </div>
  </section>
  <section class="diagram-row" aria-labelledby="public-web-layer-3">
    <h3 class="layer" id="public-web-layer-3" style="--width:84%;--shade:16%">
      <span data-i18n="zh" lang="zh-Hans">离线档案</span>
      <span data-i18n="en" lang="en">Offline archives</span>
    </h3>
    <div class="detail">
      <div data-i18n="zh" lang="zh-Hans">
        <p>纸质账本、胶片、手写信件和未录制的口述史，往往需要到现场查阅或访谈才能接触。</p>
        <p><strong>AI 盲区</strong>　馆藏目录可能只能告诉我们一份文件存在。要查它写了什么，还需要原件、扫描件或可靠转录。</p>
      </div>
      <div data-i18n="en" lang="en">
        <p>Paper ledgers, film, handwritten letters, and unrecorded oral histories may require an in-person visit or interview.</p>
        <p><strong>AI blind spot.</strong> A catalog may tell you that a document exists. Learning what it says still takes the original, a scan, or a reliable transcript.</p>
      </div>
    </div>
  </section>
  <section class="diagram-row" aria-labelledby="public-web-layer-4">
    <h3 class="layer" id="public-web-layer-4" style="--width:92%;--shade:19%">
      <span data-i18n="zh" lang="zh-Hans">经验与失败记录</span>
      <span data-i18n="en" lang="en">Know-how and failures</span>
    </h3>
    <div class="detail">
      <div data-i18n="zh" lang="zh-Hans">
        <p>老师傅听异响、厨师判断火候、研究者决定放弃一条路线，都依赖难以整理成文的细节。</p>
        <p><strong>AI 盲区</strong>　只看到成功论文和最终操作流程，容易低估那些被试过、失败过，最后没有公开的方法。</p>
      </div>
      <div data-i18n="en" lang="en">
        <p>Diagnosing a machine by sound, judging a pan by smell, and deciding to abandon a line of research all draw on details that are hard to put in writing.</p>
        <p><strong>AI blind spot.</strong> Published papers and final procedures can hide the approaches that people tried, found wanting, and never shared.</p>
      </div>
    </div>
  </section>
  <section class="diagram-row" aria-labelledby="public-web-layer-5">
    <h3 class="layer" id="public-web-layer-5" style="--width:100%;--shade:22%">
      <span data-i18n="zh" lang="zh-Hans">未被观测的世界</span>
      <span data-i18n="en" lang="en">The unobserved world</span>
    </h3>
    <div class="detail">
      <div data-i18n="zh" lang="zh-Hans">
        <p>深海现场、大气微尺度变化和细胞内过程，只能在特定地点和时间被有限的仪器采到。</p>
        <p><strong>AI 盲区</strong>　测量点之间发生了什么，需要额外观测或带着不确定性推断。再多网页也无法补齐一次从未做过的测量。</p>
      </div>
      <div data-i18n="en" lang="en">
        <p>Our instruments sample deep-sea environments, small-scale atmospheric changes, and cellular processes at specific times and places.</p>
        <p><strong>AI blind spot.</strong> What happened between measurements still takes more observation or uncertain inference. More webpages cannot recover a measurement no one made.</p>
      </div>
    </div>
  </section>
  <figcaption>
    <span data-i18n="zh" lang="zh-Hans">各层宽度仅用于示意。</span>
    <span data-i18n="en" lang="en">Layer widths are illustrative.</span>
  </figcaption>
</figure>

<div class="copy" data-i18n="zh" lang="zh-Hans" markdown="1">
## 1. 数据已经记录，但访问受限

银行的实时交易账本、晶圆厂的工艺参数、航空发动机的试车日志、医院的电子病历，以及团队的内部代码和聊天记录，都有明确的用途和访问权限。你可能能读到一款芯片的公开规格，却看不到生产线上哪一批晶圆出现了波动，以及工程师当时怎么处理。

IDC 在 2026 年 6 月的预测中估计，企业在全球年度数据生成量中的占比由 2025 年的 **70%** 升至 2030 年的 **83%**。这个分类按数据生成主体划分，公开程度还要看具体数据和权限。

<p class="source"><a href="https://www.idc.com/resource-center/definitions/what-are-the-global-datasphere-and-global-storagesphere/" target="_blank" rel="noopener noreferrer">IDC Global DataSphere 与 Global StorageSphere</a></p>

## 2. 信号产生了，但只留下一部分

监控录像可以循环覆盖，工业传感器可以只留异常片段，车辆也可以只把特定场景的激光雷达数据存下来。欧洲核子研究中心的 ATLAS 实验提供了一个具体例子。在 Run 2 中，其触发系统面对每秒约 **4,000 万次束团交叉**，平均每秒记录约 **1,000 个物理碰撞事件**。

IDC 估计，全球年度数据生成量将从 2025 年的 **218.4 ZB** 增至 2030 年的 **718.5 ZB**，而 2030 年已安装的存储容量预计超过 **26 ZB**。前者是包含创建、采集、复制和消费的年度流量，后者是设备容量。存储可以反复使用，这两个数字无法直接算出有多少原始数据被丢弃。

<p class="source"><a href="https://arxiv.org/abs/2007.12539" target="_blank" rel="noopener noreferrer">ATLAS Run 2 触发系统论文</a> · <a href="https://www.idc.com/resource-center/definitions/what-are-the-global-datasphere-and-global-storagesphere/" target="_blank" rel="noopener noreferrer">IDC 数据生成量与存储容量口径</a></p>

## 3. 有记录，但还留在离线世界

地方档案馆的旧账本、家庭照片和手写信件，有些至今只能在现场翻阅。即使目录已经上线，原件也可能还没有扫描。人口统计能提供另一种视角。根据 ITU《Facts and Figures 2026》，全球仍有约 **20 亿人**处于离线状态，约占全球人口的 **24%**。

这也提醒我注意一些难以从网页了解的东西，比如一个村子怎么判断播种时机、一种地方语言在家里怎么用，或者一笔现金交易背后的口头约定。互联网普及的地方，同样有大量交流发生在屏幕之外。

<p class="source"><a href="https://www.itu.int/itu-d/reports/statistics/facts-figures-2026/" target="_blank" rel="noopener noreferrer">ITU《Facts and Figures 2026》</a></p>

## 4. 有些经验和失败过程很少被写下来

老师傅凭异响判断机器哪里出了问题，厨师凭声音和气味决定什么时候收火。这些隐性知识可以通过示范传递，要写成别人单靠阅读就能复现的说明却很难。

科研中的发表偏倚也会让一些经验从公开记录里消失。Franco、Malhotra 和 Simonovits 追踪了 **221 项**社会科学实验，发现结果较强的研究更容易写成论文并发表。只看最终发表的文章，就很难知道还试过哪些方法，以及哪些没有得到预期结果。

<p class="source"><a href="https://doi.org/10.1126/science.1255484" target="_blank" rel="noopener noreferrer">Franco、Malhotra 与 Simonovits，<i>Science</i>，2014</a></p>

## 5. 更多细节，从一开始就没有被观测

深海生态、大气中的小尺度湍流、细胞内的分子变化，都有仪器无法连续观测的细节。温度传感器每分钟记录一次读数，写进表格的是那个位置和那个时刻的温度。两次采样之间发生了什么，往往还要靠别的测量或模型来推断。

## 这对搜索和 AI 有什么影响？

模型可以从公开资料里学会解释工厂故障的常见原因。要判断昨晚那台机器到底出了什么问题，还需要它的工况、传感器记录和现场观察。公开网页提供的是经过记录、筛选和发布的一份样本。下一次搜索没有找到答案时，我更想先弄清有没有人测到这件事、留下记录，并让我有机会看到。
</div>

<div class="copy" data-i18n="en" lang="en" markdown="1">
## 1. Some data exists behind access controls

Bank ledgers, chip fabrication settings, aircraft engine test logs, electronic medical records, and internal code and chat histories all have defined uses and permissions. You might find a chip’s public specifications without ever seeing which batch of wafers went out of tolerance or how the engineers responded.

In its June 2026 forecast, IDC put the enterprise share of annual global data generation at **70%** in 2025 and projected **83%** by 2030. The share describes who generates the data. Whether any given record is public depends on its use and access controls.

<p class="source"><a href="https://www.idc.com/resource-center/definitions/what-are-the-global-datasphere-and-global-storagesphere/" target="_blank" rel="noopener noreferrer">IDC Global DataSphere and Global StorageSphere</a></p>

## 2. Some signals are captured and quickly discarded

Security cameras can overwrite old footage. Industrial monitoring systems can keep only the segments around an anomaly. A vehicle can save lidar data only for selected situations. CERN’s ATLAS experiment is a concrete example. During Run 2, its trigger system handled an initial rate of about **40 million bunch crossings per second** and recorded roughly **1,000 physics events per second** on average.

IDC estimates that annual global data generation will rise from **218.4 ZB** in 2025 to **718.5 ZB** in 2030. It projects more than **26 ZB** of installed storage capacity in 2030. The first number is a yearly flow that includes creation, capture, copying, and consumption. The second measures capacity that can be reused. Dividing one by the other cannot tell us how much original data was discarded.

<p class="source"><a href="https://arxiv.org/abs/2007.12539" target="_blank" rel="noopener noreferrer">ATLAS Run 2 trigger paper</a> · <a href="https://www.idc.com/resource-center/definitions/what-are-the-global-datasphere-and-global-storagesphere/" target="_blank" rel="noopener noreferrer">IDC’s definitions for data generation and storage capacity</a></p>

## 3. Some records still live offline

Old ledgers, family photographs, and handwritten letters may still be available only in person. A catalog can be online while the originals remain unscanned. The ITU’s *Facts and Figures 2026* offers another perspective. About **2 billion people**, or roughly **24%** of the world’s population, remain offline.

It’s easy for a web search to miss how a village decides when to plant, how a local language is used at home, or what people agreed to when they paid in cash. Even in highly connected places, plenty of conversations still happen away from a screen.

<p class="source"><a href="https://www.itu.int/itu-d/reports/statistics/facts-figures-2026/" target="_blank" rel="noopener noreferrer">ITU, <i>Facts and Figures 2026</i></a></p>

## 4. Some know-how and failures rarely get written down

An experienced technician can hear where a machine is going wrong. A cook can tell when to take a pan off the heat by the sound and smell. This kind of tacit knowledge can be demonstrated in person, but it is hard to write instructions that let someone reproduce it by reading alone.

Publication bias leaves gaps in the research record as well. Franco, Malhotra, and Simonovits followed **221 social science experiments** and found that studies with stronger results were more likely to be written up and published. Reading only the published papers makes it hard to see what else people tried and what failed to produce the expected result.

<p class="source"><a href="https://doi.org/10.1126/science.1255484" target="_blank" rel="noopener noreferrer">Franco, Malhotra, and Simonovits, <i>Science</i>, 2014</a></p>

## 5. Some of the world was never observed

Deep-sea ecosystems, small-scale turbulence in the atmosphere, and molecular changes inside cells all unfold at a level of detail we cannot continuously measure. A sensor that logs temperature once a minute gives us one reading from one location at each sampling time. What happened between the readings still has to be inferred from other measurements or a model.

## What does this mean for search and AI?

A model can learn the common causes of factory equipment failures from public sources. Figuring out what happened to a particular machine last night takes its operating conditions, sensor records, and observations from the floor. The public web is a sample of what people recorded, selected, and shared. When a search comes up empty, the first question I want to ask is whether anyone measured the thing, kept a record, and made it accessible to me.
</div>
