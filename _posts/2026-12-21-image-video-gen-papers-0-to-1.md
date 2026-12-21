---
layout: post
title: "图像与视频生成模型的论文：从 0 到 1"
title_en: "Image & Video Generation Papers: From 0 to 1"
description: "按六类整理从 VAE、DDPM、LDM、DiT、Sora 到 LTX-2、MeanFlow 和 BAGEL 的图像与视频生成代表作，每篇一句话。"
description_en: "Key image and video generation papers from VAE, DDPM, LDM, DiT, and Sora through LTX-2, MeanFlow, and BAGEL, one sentence each."
lang: zh-Hans
date: 2026-12-21 04:03:00 -0500
---
<div data-i18n="zh" lang="zh-Hans" markdown="1">
## 1. 奠基：VAE、GAN 与扩散模型

- [VAE (Auto-Encoding Variational Bayes)](https://arxiv.org/abs/1312.6114)（ICLR 2014 Oral）：引入变分自编码器和重参数化技巧，奠定了后续几乎所有潜空间生成模型的压缩底座。
- [GAN (Generative Adversarial Nets)](https://arxiv.org/abs/1406.2661)（NeurIPS 2014）：用生成器和判别器对抗训练，开启了早期高画质图像生成的浪潮。
- [DDPM](https://arxiv.org/abs/2006.11239)（NeurIPS 2020）：把图像生成写成逐步加噪再反向去噪的过程，让扩散模型真正跑通并压倒 GAN 的稳定性。
- [Score-Based SDE](https://arxiv.org/abs/2011.13456)（ICLR 2021）：用随机微分方程统一了扩散模型和分数匹配，也为后来的连续时间采样器铺了路。

## 2. 现代生图主力：对齐、潜空间扩散、Flow 与 DiT

- [CLIP](https://arxiv.org/abs/2103.00020)（ICML 2021）：通过对比学习打通图文共享表征空间，成了后续文生图模型“听懂文字”的底层桥梁。
- [Classifier-Free Guidance](https://arxiv.org/abs/2207.12598)（NeurIPS 2021 Workshop）：不用额外训练分类器，只靠有条件和无条件预测的差值就能稳稳控制生成质量和文本贴合度。
- [Latent Diffusion Models (Stable Diffusion)](https://arxiv.org/abs/2112.10752)（CVPR 2022）：把扩散搬到 VAE 压缩后的潜空间里做，大幅降本并引爆了开源文生图生态。
- [Imagen](https://arxiv.org/abs/2205.11487)（NeurIPS 2022）：证明冻结的大语言模型（T5）作为文本编码器能显著提升文生图的语义对齐与构图能力。
- [Rectified Flow](https://arxiv.org/abs/2209.03003)（ICLR 2023 Oral）：把噪声到数据的传输路径尽量拉成直线，为 SD3、FLUX 和 Wan 等新一代模型奠定了采样理论基础。
- [Flow Matching](https://arxiv.org/abs/2210.02747)（ICLR 2023）：直接学习把噪声拉向数据的概率流速度场，训练和采样都比传统扩散更简洁高效。
- [DiT](https://arxiv.org/abs/2212.09748)（ICCV 2023）：用 Transformer 替换掉传统 U-Net 做扩散骨干，证明了视觉生成也能吃下 Scaling Law。
- [SD3 (Scaling Rectified Flow Transformers)](https://arxiv.org/abs/2403.03206)（ICML 2024 Best Paper）：把 MMDiT 和 Rectified Flow 大规模训起来，确立了新一代文生图主干范式。

## 3. 可控生成与编辑

- [DreamBooth](https://arxiv.org/abs/2208.12242)（CVPR 2023）：只需几张照片微调，就能把特定主体绑定到自定义词上并在新场景里复现。
- [InstructPix2Pix](https://arxiv.org/abs/2211.09800)（CVPR 2023）：用合成的图文编辑数据训出直接听自然语言指令改图的模型。
- [ControlNet](https://arxiv.org/abs/2302.05543)（ICCV 2023）：给预训练扩散模型外挂可训练分支，用边缘图、姿态和深度等条件精确控图。
- [IP-Adapter](https://arxiv.org/abs/2308.06721)（2023）：用轻量解耦的交叉注意力注入图像提示，不用微调主干就能参考画风和主体。
- [FLUX.1 Kontext](https://arxiv.org/abs/2506.15742)（2025）：把参考图和待生成内容放进同一条 Flow Matching 序列里做原生上下文生成与编辑，取代了不少外挂插件。
- [Qwen-Image](https://arxiv.org/abs/2508.02324)（2025）：基于 VL 编码器与 MMDiT 的开源基座，把多语言文字渲染和图文编辑做到了新标杆。

## 4. 视频生成（从 U-Net 到 Sora / DiT 与音画同步）

- [Video Diffusion Models](https://arxiv.org/abs/2204.03458)（NeurIPS 2022）：最早把 2D 扩散 U-Net 扩成带时间注意力的 3D 结构，跑通了基础文生视频。
- [Make-A-Video](https://arxiv.org/abs/2209.14792)（ICLR 2023）：不用成对的文本-视频数据，直接借用文生图模型叠加无监督视频运动来生成视频。
- [Stable Video Diffusion](https://arxiv.org/abs/2311.15127)（2023）：系统展示了数据清洗和多阶段训练对潜空间视频扩散的影响，并开源了图生视频基线。
- [Sora: Video generation models as world simulators](https://openai.com/index/video-generation-models-as-world-simulators)（OpenAI, 2024）：把视频统一成时空 patch 序列并交给 DiT 大规模训练，打开了长时长、多分辨率视频生成的新上限。
- [CogVideoX](https://arxiv.org/abs/2408.06072)（ICLR 2025）：用 3D 因果 VAE 配合专家 Transformer，做出了连贯运动很强的开源文生视频底座。
- [HunyuanVideo](https://arxiv.org/abs/2412.03603)（2024）：把开源视频扩散模型推到 13B 参数量级，统一了图文联合训练和 Dual/Single Stream 架构。
- [Wan](https://arxiv.org/abs/2503.20314)（2025）：覆盖文生视频、图生视频与编辑等全套任务的开源大模型套件（后续 Wan 2.2 进一步引入了 MoE 架构）。
- [LTX-2](https://arxiv.org/abs/2601.03233)（2026）：非对称双流音视频 DiT 开源基座，标志着开源视频生成从“默片”迈向原生音画同步联合生成。

## 5. 加速、自回归与统一多模态

- [Consistency Models](https://arxiv.org/abs/2303.01469)（ICML 2023）：把扩散轨迹上的任意点直接映射到同一起点，实现一步或少步高速生成。
- [MeanFlow](https://arxiv.org/abs/2505.13447)（NeurIPS 2025 Oral）：用“平均速度”替代瞬时速度，无需蒸馏就能从头训出高质量的一步生成模型。
- [VAR (Visual Autoregressive Modeling)](https://arxiv.org/abs/2404.02905)（NeurIPS 2024 Best Paper）：把图像自回归从“预测下一个像素块”改成“预测下一尺度”，首次在画质上追平甚至压过部分扩散模型。
- [Transfusion](https://arxiv.org/abs/2408.11039)（ICLR 2025）：在同一个 Transformer 里混训离散文本的 Next-Token 预测和连续图像的扩散损失，打通理解和生成。
- [BAGEL](https://arxiv.org/abs/2505.14683)（2025）：采用 MoT 架构的开源统一多模态模型，把理解、生图、编辑与世界建模装进了同一个底座。

## 6. 评测基准

- [FID](https://arxiv.org/abs/1706.08500)（NeurIPS 2017）：用特征分布的 Fréchet 距离衡量生成图像质量与多样性，长期是生图领域的基础指标。
- [VBench](https://arxiv.org/abs/2311.17982)（CVPR 2024）与 [VBench-2.0](https://arxiv.org/abs/2503.21755)（2025）：把视频生成拆解成画质、一致性、物理合理性等细粒度维度，成了视频模型横向对比的常用基准。

---

**VAE → DDPM → CLIP → CFG → LDM → Imagen → Rectified Flow → DiT → ControlNet → SD3 → FLUX.1 Kontext → Sora → Wan → LTX-2 → MeanFlow → BAGEL**
</div>

<div data-i18n="en" lang="en" markdown="1">
## 1. Foundations: VAE, GAN & Diffusion

- [VAE (Auto-Encoding Variational Bayes)](https://arxiv.org/abs/1312.6114) (ICLR 2014 Oral): Introduces the variational autoencoder and reparameterization trick, laying the compression foundation for nearly all later latent generative models.
- [GAN (Generative Adversarial Nets)](https://arxiv.org/abs/1406.2661) (NeurIPS 2014): Trains a generator against a discriminator, sparking the first major wave of high-fidelity image synthesis.
- [DDPM](https://arxiv.org/abs/2006.11239) (NeurIPS 2020): Frames image generation as gradual noising and iterative denoising, making diffusion models practical and far more stable than GANs.
- [Score-Based SDE](https://arxiv.org/abs/2011.13456) (ICLR 2021): Unifies diffusion and score matching through stochastic differential equations, paving the way for continuous-time samplers.

## 2. Modern Image Backbones: Alignment, Latent Diffusion, Flow & DiT

- [CLIP](https://arxiv.org/abs/2103.00020) (ICML 2021): Connects images and text in a shared contrastive embedding space, forming the bridge that lets text-to-image models follow prompts.
- [Classifier-Free Guidance](https://arxiv.org/abs/2207.12598) (NeurIPS 2021 Workshop): Steers sample quality and prompt adherence using the gap between conditional and unconditional predictions without a separate classifier.
- [Latent Diffusion Models (Stable Diffusion)](https://arxiv.org/abs/2112.10752) (CVPR 2022): Moves diffusion into a compressed VAE latent space, slashing compute cost and catalyzing the open-source image generation ecosystem.
- [Imagen](https://arxiv.org/abs/2205.11487) (NeurIPS 2022): Shows that a frozen large language model (T5) as text encoder markedly boosts semantic alignment and compositionality.
- [Rectified Flow](https://arxiv.org/abs/2209.03003) (ICLR 2023 Oral): Straightens transport paths between noise and data, establishing the sampling theory behind SD3, FLUX, and Wan.
- [Flow Matching](https://arxiv.org/abs/2210.02747) (ICLR 2023): Directly regresses probability-flow velocity fields from noise to data, simplifying both training and sampling over classic diffusion.
- [DiT](https://arxiv.org/abs/2212.09748) (ICCV 2023): Replaces the diffusion U-Net with a Transformer backbone, demonstrating scaling laws for visual generation.
- [SD3 (Scaling Rectified Flow Transformers)](https://arxiv.org/abs/2403.03206) (ICML 2024 Best Paper): Scales MMDiT with Rectified Flow, defining the modern text-to-image backbone paradigm.

## 3. Controllable Generation & Editing

- [DreamBooth](https://arxiv.org/abs/2208.12242) (CVPR 2023): Fine-tunes on just a few photos to bind a specific subject to a token and render it across new scenes.
- [InstructPix2Pix](https://arxiv.org/abs/2211.09800) (CVPR 2023): Trains a model on synthetic image-editing pairs to follow plain natural-language editing instructions.
- [ControlNet](https://arxiv.org/abs/2302.05543) (ICCV 2023): Attaches trainable side branches to pretrained diffusion models for precise spatial conditioning via edges, pose, or depth.
- [IP-Adapter](https://arxiv.org/abs/2308.06721) (2023): Injects image prompts through lightweight decoupled cross-attention, transferring style and subject without fine-tuning the backbone.
- [FLUX.1 Kontext](https://arxiv.org/abs/2506.15742) (2025): Places reference images and targets inside a single Flow Matching sequence for native in-context generation and editing, replacing many plug-in adapters.
- [Qwen-Image](https://arxiv.org/abs/2508.02324) (2025): Pairs a VL encoder with MMDiT to set a strong open-source benchmark for multilingual text rendering and image editing.

## 4. Video Generation: From U-Net to Sora, DiT & Native Audio-Video

- [Video Diffusion Models](https://arxiv.org/abs/2204.03458) (NeurIPS 2022): Extends 2D diffusion U-Nets with temporal attention into 3D architectures to make foundational text-to-video work.
- [Make-A-Video](https://arxiv.org/abs/2209.14792) (ICLR 2023): Generates video without paired text-video data by layering unsupervised video motion onto a text-to-image prior.
- [Stable Video Diffusion](https://arxiv.org/abs/2311.15127) (2023): Details the impact of data curation and multi-stage training for latent video diffusion and releases an open image-to-video baseline.
- [Sora: Video generation models as world simulators](https://openai.com/index/video-generation-models-as-world-simulators) (OpenAI, 2024): Unifies video into spacetime patches trained at scale with DiT, resetting expectations for duration, resolution, and coherence.
- [CogVideoX](https://arxiv.org/abs/2408.06072) (ICLR 2025): Combines a 3D causal VAE with an expert Transformer to produce an open text-to-video base with strong motion continuity.
- [HunyuanVideo](https://arxiv.org/abs/2412.03603) (2024): Scales open video diffusion to 13B parameters with joint image-video training and a Dual/Single Stream architecture.
- [Wan](https://arxiv.org/abs/2503.20314) (2025): An open-source suite covering text-to-video, image-to-video, and editing (later Wan 2.2 further introduces MoE).
- [LTX-2](https://arxiv.org/abs/2601.03233) (2026): An asymmetric dual-stream audio-video DiT that pushes open video generation from silent clips to native joint audio-video synthesis.

## 5. Acceleration, Autoregression & Unified Multimodal

- [Consistency Models](https://arxiv.org/abs/2303.01469) (ICML 2023): Maps any point along a diffusion trajectory directly back to its origin for one-step or few-step generation.
- [MeanFlow](https://arxiv.org/abs/2505.13447) (NeurIPS 2025 Oral): Models average velocity instead of instantaneous velocity to train strong one-step generators from scratch without distillation.
- [VAR (Visual Autoregressive Modeling)](https://arxiv.org/abs/2404.02905) (NeurIPS 2024 Best Paper): Replaces next-token prediction with next-scale prediction, matching or surpassing strong diffusion baselines in image quality.
- [Transfusion](https://arxiv.org/abs/2408.11039) (ICLR 2025): Mixes discrete next-token text prediction and continuous image diffusion loss inside a single Transformer.
- [BAGEL](https://arxiv.org/abs/2505.14683) (2025): An open Mixture-of-Transformers multimodal model unifying understanding, image generation, editing, and world modeling.

## 6. Evaluation Benchmarks

- [FID](https://arxiv.org/abs/1706.08500) (NeurIPS 2017): Measures image generation quality and diversity via Fréchet distance in feature space, serving as a foundational metric.
- [VBench](https://arxiv.org/abs/2311.17982) (CVPR 2024) & [VBench-2.0](https://arxiv.org/abs/2503.21755) (2025): Breaks video generation down into fine-grained dimensions such as visual quality, consistency, and physical plausibility for standardized comparisons.

---

**VAE → DDPM → CLIP → CFG → LDM → Imagen → Rectified Flow → DiT → ControlNet → SD3 → FLUX.1 Kontext → Sora → Wan → LTX-2 → MeanFlow → BAGEL**
</div>
