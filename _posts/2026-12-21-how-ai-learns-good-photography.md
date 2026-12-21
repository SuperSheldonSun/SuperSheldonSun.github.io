---
layout: post
title: "AI 是怎么学着分辨一张好照片的"
title_en: "How AI Learns to Tell a Good Photograph"
description: "从 56 个手工摄影特征到多模态大模型评语，顺着二十年演进看看 AI 怎么给照片打分，以及这些代理指标又怎么反过来塑形品味。"
description_en: "From 56 handcrafted features to multimodal LLM critiques: twenty years of AI scoring photography, and how proxy metrics end up shaping taste."
lang: zh-Hans
date: 2026-12-21 04:39:00 -0500
---
<div data-i18n="zh" lang="zh-Hans" markdown="1">
手机相册帮你从连拍里挑一张封面，摄影社区给新传的照片排个名，文生图团队从几十亿张网页图里筛训练集。干这些活的后台模型，其实都在回答同一个不好回答的问题：这张照片到底好不好看。

过去二十年（2006–2026），研究者大概走了四步：手工凑规则、抄大众打分分布、塞进生成模型当筛子和偏好裁判，再到最近交给多模态大模型学评语。手段越换越重，但每往前迈一步，好像都在撞同一堵墙。

<figure class="post-figure">
  <img src="{{ '/assets/images/ai-photo-aesthetics/contact-sheet.jpg' | relative_url }}" alt="暗房灯台上的胶片接触印样，部分画面被红笔圈出或划掉，右下角放着一只黑色放大镜。" loading="lazy">
  <figcaption>同一组胶片小样摆上灯台，哪一张该留下、哪一张该划掉，本身就很少有标准答案。</figcaption>
</figure>

## 1. 从三分法到“抄大众打分”

最早的路子很直白，把摄影课本翻译成数字。2006 年，Datta 等人（ECCV 2006）从 Photo.net 抓来一批照片，手工设计了 **56 个**特征——色彩分布、三分法、景深、对比度，再丢给 SVM 和回归模型去猜哪张分高。

问题是好构图经常打破规则。主体居中、刻意欠曝、前景糊成一片，按课本全该扣分，放进具体的画面里却偏偏成立。手工规则能挡住明显拍糊的废片，往高处走就够不着了。

写不出规则，就干脆抄大众的打分。2012 年的 AVA 数据集（CVPR 2012）从 DPChallenge.com 收集了 **25.5 万+ 张**比赛照，留下每张图完整的 1–10 分投票分布——单张照片有 **78–549 票**，平均大约 **210 票**。

可数据一摊开，第一个拧巴的地方就露出来了：全库均分分布大致呈钟形，中心落在 **5.38–5.4** 附近，单张照片投票的标准差平均约 **1.43**。反倒是极端高分（>6.6）或低分（<4.5）的作品，大家的投票争议更大。平时拿均分当标签训练，模型最省力的做法就是往中间猜，最后学会的往往不是好品味，而是不犯错的安全牌。

后来的工作试着把这张“大众均分”拆细。ECCV 2016 的 AADB 挑了 **10,000 张** Flickr 照片，补上 11 个摄影属性，还把标注员 ID 一并记下来，承认打分的人自己带着偏好。IEEE TIP 2018 的 NIMA 则不再只吐一个均值，而是预测 1–10 分的**概率分布**，配上 **EMD（推土机距离）**损失函数。这算不上真懂美学，但至少不再假装每张图都有唯一正确的分数，把人群里的分歧留了下来。

<p class="source"><a href="https://arxiv.org/abs/1606.01621" target="_blank" rel="noopener noreferrer">AADB (ECCV 2016)</a> · <a href="https://arxiv.org/abs/1709.05424" target="_blank" rel="noopener noreferrer">NIMA (IEEE TIP 2018)</a></p>

## 2. “清楚”不等于“好看”，而且尺子不止一把

往后聊之前，还得先划清一条界线：图像质量评价（IQA）和图像美学评价（IAA）不是同一个口径。像包含 **10,073 张**真实自然失真图、攒了 **120 万+ 条**评分的 KonIQ-10k（或者后来的 TOPIQ），盯的主要是噪点、模糊和压缩伪影这类画质毛病。一张锐得发亮的晴天大楼，画质分很高，但未必算好照片。

就算只谈美学，早年模型也容易先犯一个工程毛病：把所有图强制 resize 或裁剪成正方形再喂进 CNN。ICCV 2021 的 MUSIQ 算把这块坑填上了，支持原生分辨率和宽高比，免得打分之前先把人家的构图毁掉。

更麻烦的是尺子混用。构图、题材和观看者，少算哪一维都会乱套。BMVC 2021 的 CADB 专门挑了 9,497 张照片抠构图；IJCAI 2022 的 TANet / TAD66K 直接拉到 66,000 张图、47 个主题——说白了，风光大片和街头人像压根不能用同一把尺子量。

CVPR 2022 的 PARA 又往前挪了半步。它收集了 31,220 张图和 438 名打分者，把“谁在看”显式建模了进来。到这里，学术界至少承认了不同题材和不同人各看各的；只是到了实际落地时，大部分产品为了省事，还是习惯掏出一把总分尺子一量到底。

<p class="source"><a href="https://arxiv.org/abs/1910.06180" target="_blank" rel="noopener noreferrer">KonIQ-10k</a> · <a href="https://arxiv.org/abs/2308.03060" target="_blank" rel="noopener noreferrer">TOPIQ (IEEE TIP 2024)</a> · <a href="https://arxiv.org/abs/2108.05997" target="_blank" rel="noopener noreferrer">MUSIQ (ICCV 2021)</a> · <a href="https://arxiv.org/abs/2203.16754" target="_blank" rel="noopener noreferrer">PARA (CVPR 2022)</a></p>

<figure class="post-figure">
  <img src="{{ '/assets/images/ai-photo-aesthetics/postcard-vs-street.jpg' | relative_url }}" alt="双联对比图：左侧是高度对称、锐利饱满的雪山湖面倒影日落风景；右侧是略带粗颗粒与失焦的雨夜街头行人抓拍。" loading="lazy">
  <figcaption>左：构图对称、锐利饱满的明信片风景，最容易拿到稳定的高分；右：略带粗颗粒与失焦的雨夜街头，争议往往更大，也更让人多停两秒。</figcaption>
</figure>

## 3. 从打分器，变成生成模型的筛子

2022 年之后，美学打分从学术角落变成了基础设施。LAION-Aesthetics Predictor 没有重新训练 CLIP，而是直接冻结 CLIP ViT-L/14 提取的 **768 维**向量，只在外面套了一个轻量回归头。早期 V1 只是个线性层，只用了 5,000 条 SAC 评分对；后来更常用的 V2 换成了 MLP，训练数据才把三块拼到了一起：AVA、扩充后的 SAC（176k 评分对；整个 SAC 项目收集了 238k+ 早期生成图），再加上 LAION-Logos（15k）。就这么个轻量头，被用来从 LAION-5B 里筛高分训练集子集，间接决定了后来一批文生图模型“见过什么”。

不过把审美压成一个浮点数，丢掉的信息还是太多。CVPR 2023 的 VILA 换了条路，改用摄影社区里用户的自然语言评论来做视觉-语言预训练，让模型顺带读懂大家具体在夸哪里、嫌哪里。

同一年，文生图这边冒出了一批偏好模型：ImageReward 和 PickScore（均发表于 NeurIPS 2023），还有 HPS v2。这时候评价目标其实已经悄悄滑偏了——以前问的是“摄影作品好不好”，现在问的是“结合提示词看，用户更愿意点哪一张”。

这一滑偏看着不起眼，后果却挺实际。摄影社区里打分，多少还会给留白、克制和情绪留点位置；放到生成图的二选一界面上，大家手指停得最多的，往往是第一眼更满、更亮、更抢眼的那一张。好看和讨喜，从这里开始分岔。

<p class="source"><a href="https://laion.ai/blog/laion-aesthetics/" target="_blank" rel="noopener noreferrer">LAION-Aesthetics (2022)</a> · <a href="https://arxiv.org/abs/2303.14302" target="_blank" rel="noopener noreferrer">VILA (CVPR 2023)</a> · <a href="https://arxiv.org/abs/2304.05977" target="_blank" rel="noopener noreferrer">ImageReward (NeurIPS 2023)</a> · <a href="https://arxiv.org/abs/2305.01569" target="_blank" rel="noopener noreferrer">PickScore (NeurIPS 2023)</a> · <a href="https://arxiv.org/abs/2306.09341" target="_blank" rel="noopener noreferrer">HPS v2</a></p>

## 4. 大模型学会了写评语，但还没学会“动心”

等视线切到多模态大模型，大家最先解决的是怎么把话翻译成分。Q-Align（ICML 2024）先用离散文本等级做加权读分，绕开了大模型直接吐连续小数时的别扭；后一年的 DeQA-Score 再推一步，改用软标签分布，算是把当年 NIMA 保留不确定性的思路又接上了。

能打分、能说话，不代表真看懂了。像 AesBench（2024）把审美能力拆成“感知 → 共情 → 评估 → 解读”四层，实测下来，大模型在共情和深度解读上远落后于人类。CVPR 2025 的 PhotoEye / PhotoCritique 干脆喂进了约 263 万条摄影师讨论指令——普通物体识别看到的是“蓝天”，摄影师看到的往往是“纯净的蓝色块面”。

就算学会了写长评，打分偏向也还在。CVPR 2026 的 ArtiMuse 建了 ArtiMuse-10K 和 8 维属性标注，用来对冲现有美学数据集和自动评估里的“正向偏置”——分数容易整体往高处漂，拍得一般的图也难得给低分。

至于把推理接进来之后，ICLR 2026 的 Aes-R1 用 AesCoT 加 RAPO 强化学习推理，相对其基座模型，把平均 PLCC 提升了 **47.9%**、SRCC 提升了 **34.8%**。数字确实好看，但得说清楚限定条件：它提升的是与现有数据集人类标注的相关性，不代表突破了数据集本身的品味边界。

<p class="source"><a href="https://arxiv.org/abs/2312.17090" target="_blank" rel="noopener noreferrer">Q-Align (ICML 2024)</a> · <a href="https://arxiv.org/abs/2501.11561" target="_blank" rel="noopener noreferrer">DeQA-Score (CVPR 2025)</a> · <a href="https://arxiv.org/abs/2401.08276" target="_blank" rel="noopener noreferrer">AesBench (2024)</a> · <a href="https://arxiv.org/abs/2509.18582" target="_blank" rel="noopener noreferrer">PhotoEye / PhotoCritique (CVPR 2025)</a> · <a href="https://arxiv.org/abs/2507.14533" target="_blank" rel="noopener noreferrer">ArtiMuse (CVPR 2026)</a> · <a href="https://arxiv.org/abs/2509.21871" target="_blank" rel="noopener noreferrer">Aes-R1 (ICLR 2026)</a></p>

## 5. 最尴尬的一步：打分器开始反过来塑形品味

整条线走到最尴尬的地方，是代理指标开始反噬。打分器只当评估工具的时候，偏一点也就偏一点；一旦拿去筛十亿级训练池、再当强化学习的奖励信号，它就反过来决定下一代模型默认长出什么样子。

2026 年的 *The Algorithmic Gaze of Image Quality Assessment* 审计了约 **12 亿张** LAION-Aesthetics 图像，并用这套打分器给两个艺术数据集里的约 **33 万张**作品打分，发现它系统性偏好西方与日本艺术家，题材上倾向写实风光、城市和肖像。在文本描述统计里，它也更多保留了提到女性的图片，更多过滤了提到男性或 LGBTQ+ 群体的图片。单看样本分布，这更像是旧数据和大众偏好被放大之后留下的倾斜。

另一个更直观的问题是 Reward Hacking。UCLA 在 CVPR 2026 Findings 的 *Understanding Reward Hacking in Text-to-Image Reinforcement Learning* 里发现，用 HPS 等审美或偏好奖励做文生图 RL 后训练时，模型很快就会把分数刷向过饱和、过度鲜艳的高分图，还容易冒出结构畸变。更头疼的是，就算把多个奖励模型集成到一起，也会因为共享盲区而继续产生这类结构伪影。

<p class="source"><a href="https://arxiv.org/abs/2601.09896" target="_blank" rel="noopener noreferrer">The Algorithmic Gaze of Image Quality Assessment (2026)</a> · <a href="https://arxiv.org/abs/2601.03468" target="_blank" rel="noopener noreferrer">Understanding Reward Hacking in T2I RL (CVPR 2026 Findings)</a></p>

<figure class="post-figure">
  <img src="{{ '/assets/images/ai-photo-aesthetics/reward-hacking-still-life.jpg' | relative_url }}" alt="双联静物对比图：左侧是柔和自然窗光下的白百合与柠檬；右侧是同样构图，但被推向过饱和、塑料反光、过度锐化和轻微玻璃边缘变形。" loading="lazy">
  <figcaption>同样的构图与光位，左图停在克制的自然影调里；右图模拟把偏好奖励一路拉高后的失控状态——更艳、更亮、更锐，也更假。</figcaption>
</figure>

## 最后

二十年兜兜转转看下来，从 56 个手工特征到会写思维链的多模态大模型，机器确实把人类留下来的打分、偏好和评语学得越来越像了。可每修好一块漏风的地方，新的偏移又会冒出来：抄大众会滑向安全牌，追偏好会刷出过度艳丽的高分图，用大模型打分也容易整体往高处漂。

给机器补齐评语和推理越来越顺手，难的还是承认好照片本来就没有一把能通吃的尺子。
</div>

<div data-i18n="en" lang="en" markdown="1">
Your phone picks a cover frame out of a burst, photography platforms rank new uploads, and image-generation teams filter billions of scraped web images. Behind all of them, models are trying to answer the same awkward question: is this actually a good photograph?

Over the past twenty years (2006–2026), researchers have mostly gone through four stages: handcrafting rules, copying crowd score distributions, wiring scorers into generative models as filters and preference judges, and asking multimodal LLMs to write critiques. The tools kept getting heavier, yet each step seems to run into the same wall.

<figure class="post-figure">
  <img src="{{ '/assets/images/ai-photo-aesthetics/contact-sheet.jpg' | relative_url }}" alt="Overhead view of 35mm film contact sheets on a white light table, with three frames circled in red pencil, one crossed out in black, and a matte black loupe in the lower right corner." loading="lazy">
  <figcaption>Lay the same roll of frames on a light table and decide which ones stay and which get crossed out—there is rarely a single right answer.</figcaption>
</figure>

## 1. From the rule of thirds to copying crowd scores

The earliest approach was straightforward: translate photography textbooks into numbers. In 2006, Datta et al. (ECCV 2006) scraped photos from Photo.net, engineered **56 handcrafted features**—color distribution, rule of thirds, depth of field, contrast—and fed them to SVMs and regression models to guess which photos scored higher.

The trouble is that good composition breaks rules all the time. A dead-center subject, deliberate underexposure, or a heavily blurred foreground would lose points in a textbook, yet work completely inside the right frame. Handcrafted rules can filter out obvious duds, but they top out well below great photography.

When rules fall short, you copy human ratings instead. The 2012 AVA dataset (CVPR 2012) gathered **255,000+** competition photos from DPChallenge.com and preserved the full 1–10 vote distribution for each image—**78–549 votes** per photo, averaging around **210**.

Once the numbers were laid out, the first catch showed up: the distribution of mean scores is roughly bell-shaped, centered around **5.38–5.4**, with an average per-image voting standard deviation of about **1.43**. The most polarized reactions actually show up at the extremes (above 6.6 or below 4.5). Train a model solely on the mean score, and the easiest strategy is to guess safe toward the middle—learning not strong taste, but inoffensive average.

Later work tried to unpack that single average. AADB (ECCV 2016) curated **10,000** Flickr photos with 11 photography attributes and kept annotator IDs, acknowledging that taste varies by rater. NIMA (IEEE TIP 2018) stopped predicting one mean and instead output a **probability distribution** over scores 1–10 using **Earth Mover’s Distance (EMD)** loss. That did not teach machines to understand aesthetics, but at least it stopped pretending every photo has one true score and preserved crowd disagreement.

<p class="source"><a href="https://arxiv.org/abs/1606.01621" target="_blank" rel="noopener noreferrer">AADB (ECCV 2016)</a> · <a href="https://arxiv.org/abs/1709.05424" target="_blank" rel="noopener noreferrer">NIMA (IEEE TIP 2018)</a></p>

## 2. Sharpness is not beauty, and one ruler cannot fit all

Before going further, it helps to separate two things that get conflated constantly: image quality assessment (IQA) and image aesthetics assessment (IAA). Benchmarks like KonIQ-10k—**10,073** authentically distorted photos with **1.2M+** ratings—or later TOPIQ mainly track technical flaws like noise, blur, and compression artifacts. A razor-sharp office building on a sunny day scores high on quality, which does not make it a great photograph.

Even when focused on aesthetics, early pipelines introduced a practical blunder: forcing every photo to resize or crop into a square before feeding it to a CNN. MUSIQ (ICCV 2021) patched that gap by supporting native resolution and aspect ratios, avoiding destroying composition before scoring even begins.

The harder problem is mixing up rulers. Composition, subject, and viewer all shift the standard. CADB (BMVC 2021) focused on composition across 9,497 photos; TANet / TAD66K (IJCAI 2022) scaled to 66,000 images across 47 themes, making the obvious point that a sweeping landscape and a street portrait should not be judged on the same scale.

PARA (CVPR 2022) pushed a half-step further by gathering 31,220 images and 438 raters to explicitly model *who* is looking. In academia, people at least accept that different subjects and different viewers use different standards. In production, most products still reach for one universal score because it is simpler.

<p class="source"><a href="https://arxiv.org/abs/1910.06180" target="_blank" rel="noopener noreferrer">KonIQ-10k</a> · <a href="https://arxiv.org/abs/2308.03060" target="_blank" rel="noopener noreferrer">TOPIQ (IEEE TIP 2024)</a> · <a href="https://arxiv.org/abs/2108.05997" target="_blank" rel="noopener noreferrer">MUSIQ (ICCV 2021)</a> · <a href="https://arxiv.org/abs/2203.16754" target="_blank" rel="noopener noreferrer">PARA (CVPR 2022)</a></p>

<figure class="post-figure">
  <img src="{{ '/assets/images/ai-photo-aesthetics/postcard-vs-street.jpg' | relative_url }}" alt="Photography diptych: on the left, a hyper-sharp symmetrical mountain-lake sunset; on the right, a grainy, slightly soft rainy-night street shot of a lone pedestrian under a clear umbrella." loading="lazy">
  <figcaption>Left: a symmetrical, razor-sharp postcard landscape—the kind that scores high reliably. Right: a grainy, slightly soft rainy street frame—more divisive, and more likely to hold your eye for an extra second.</figcaption>
</figure>

## 3. From scorer to generative filter

After 2022, aesthetic scoring moved from a quiet research corner into infrastructure. The LAION-Aesthetics Predictor did not retrain CLIP; it froze CLIP ViT-L/14’s **768-dimensional** embeddings and put a tiny regression head on top. The early V1 was a linear layer trained on 5,000 SAC rating pairs. The far more widely used V2 switched to an MLP trained on three combined sources: AVA, the expanded SAC ratings (176k pairs from a project totaling 238k+ early generated images), and LAION-Logos (15k). That lightweight head filtered subsets out of LAION-5B, quietly shaping what a generation of text-to-image models ever saw.

Still, collapsing taste into a single float throws away too much context. VILA (CVPR 2023) tried something closer to how people actually talk about photos, pretraining vision-language representations on user comments so the model could pick up *what* people praised or disliked.

That same year, text-to-image brought a wave of preference models: ImageReward and PickScore (both NeurIPS 2023), plus HPS v2. By this point the target had subtly drifted. Instead of asking “is this a good photograph?”, these models ask “given the prompt, which image is a user more likely to click?”

That shift looks minor until you see the output. Photo communities still leave room for negative space, restraint, and mood. Inside a side-by-side picker for generated images, people tend to click the fuller, brighter, punchier frame first. What is *good* and what is *immediately clickable* start pulling apart right here.

<p class="source"><a href="https://laion.ai/blog/laion-aesthetics/" target="_blank" rel="noopener noreferrer">LAION-Aesthetics (2022)</a> · <a href="https://arxiv.org/abs/2303.14302" target="_blank" rel="noopener noreferrer">VILA (CVPR 2023)</a> · <a href="https://arxiv.org/abs/2304.05977" target="_blank" rel="noopener noreferrer">ImageReward (NeurIPS 2023)</a> · <a href="https://arxiv.org/abs/2305.01569" target="_blank" rel="noopener noreferrer">PickScore (NeurIPS 2023)</a> · <a href="https://arxiv.org/abs/2306.09341" target="_blank" rel="noopener noreferrer">HPS v2</a></p>

## 4. Multimodal LLMs learned to critique, not yet to feel

Once multimodal LLMs entered the picture, the first fix was translating words back into scores. Q-Align (ICML 2024) trained models on discrete text rating levels and computed a weighted score, sidestepping how awkwardly LLMs regress raw floats. The next year, DeQA-Score moved to soft-label distributions—picking up NIMA’s thread on preserving uncertainty.

Scoring and writing fluently still do not equal understanding. AesBench (2024) split aesthetic ability into four layers—perception, empathy, assessment, and interpretation—and found LLMs still lag far behind humans on empathy and deeper interpretation. PhotoEye / PhotoCritique (CVPR 2025) fed roughly 2.63M photographer discussion instructions into training, highlighting a gap that object recognition misses: a generic vision model sees “blue sky,” while a photographer sees “a flat field of pure blue.”

Even long critiques carry rating skew. ArtiMuse (CVPR 2026) introduced ArtiMuse-10K with eight-dimensional attribute annotations to counter the “positivity bias” built into existing aesthetic datasets and automated evaluation—scores drift upward, and mediocre photos rarely receive low marks.

Adding explicit reasoning helps numbers jump: Aes-R1 (ICLR 2026) uses AesCoT and RAPO reinforcement learning to raise average PLCC by **47.9%** and SRCC by **34.8%** over its backbone model. Those are real gains, with one necessary caveat: they measure tighter correlation with *existing dataset annotations*, not a breakthrough past the taste ceiling of those datasets.

<p class="source"><a href="https://arxiv.org/abs/2312.17090" target="_blank" rel="noopener noreferrer">Q-Align (ICML 2024)</a> · <a href="https://arxiv.org/abs/2501.11561" target="_blank" rel="noopener noreferrer">DeQA-Score (CVPR 2025)</a> · <a href="https://arxiv.org/abs/2401.08276" target="_blank" rel="noopener noreferrer">AesBench (2024)</a> · <a href="https://arxiv.org/abs/2509.18582" target="_blank" rel="noopener noreferrer">PhotoEye / PhotoCritique (CVPR 2025)</a> · <a href="https://arxiv.org/abs/2507.14533" target="_blank" rel="noopener noreferrer">ArtiMuse (CVPR 2026)</a> · <a href="https://arxiv.org/abs/2509.21871" target="_blank" rel="noopener noreferrer">Aes-R1 (ICLR 2026)</a></p>

## 5. The awkward turn: when the scorer starts shaping taste

The most uncomfortable turn happens when proxy metrics bite back. When a scorer only sits on the sidelines as a benchmark, a bit of bias is manageable. Once it filters billion-image training pools and serves as an RL reward signal, it decides what the next wave of models defaults to making.

In 2026, *The Algorithmic Gaze of Image Quality Assessment* audited roughly **1.2 billion** LAION-Aesthetics images and scored around **330,000** works from two art datasets with that same predictor. It found systematic preferences for Western and Japanese artists and for realistic landscapes, cityscapes, and portraits; in caption statistics, it also retained more images mentioning women and filtered out more mentioning men or LGBTQ+ people. Looking at the sample distributions, it reads like old datasets and crowd habits amplified at web scale.

A more visible symptom is reward hacking. In *Understanding Reward Hacking in Text-to-Image Reinforcement Learning* (UCLA, CVPR 2026 Findings), optimizing text-to-image models via RL against preference rewards like HPS quickly pushed outputs toward oversaturated, overly vivid frames—and introduced structural distortions. Even ensembling multiple reward models kept producing those artifacts because they share the same blind spots.

<p class="source"><a href="https://arxiv.org/abs/2601.09896" target="_blank" rel="noopener noreferrer">The Algorithmic Gaze of Image Quality Assessment (2026)</a> · <a href="https://arxiv.org/abs/2601.03468" target="_blank" rel="noopener noreferrer">Understanding Reward Hacking in T2I RL (CVPR 2026 Findings)</a></p>

<figure class="post-figure">
  <img src="{{ '/assets/images/ai-photo-aesthetics/reward-hacking-still-life.jpg' | relative_url }}" alt="Minimalist diptych of a white lily in a glass vase and a half-peeled lemon: calm overcast window light on the left; oversaturated neon yellow, waxy sheen, harsh HDR contrast, and subtle distortion on the right." loading="lazy">
  <figcaption>Same framing and lighting setup: restrained natural tones on the left, versus a simulation of pushing preference rewards too far on the right—brighter, louder, sharper, and noticeably faker.</figcaption>
</figure>

## Closing

Stepping back over twenty years, from 56 handcrafted features to multimodal models writing chains of thought, machines have gotten remarkably good at mimicking the scores, clicks, and critiques humans leave behind. Yet every time one leak gets patched, a new skew pops up: averaging the crowd drifts toward safe bets, chasing preference clicks breeds loud oversaturated frames, and LLM scoring still drifts gently upward.

Giving models sharper critiques and reasoning is getting easier. The harder part is accepting that good photography never had a single ruler to begin with.
</div>
