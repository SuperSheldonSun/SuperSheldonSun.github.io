---
layout: post
title: "世界模型的论文：从 0 到 1"
title_en: "World Model Papers: From 0 to 1"
description: "按五类整理从 MBRL、JEPA、WFM 到 WAM 的世界模型代表作与综述基准，每篇一句话。"
description_en: "Key world model papers and benchmarks across MBRL, JEPA, WFM, and WAM, one sentence each."
lang: zh-Hans
date: 2026-12-21 03:55:00 -0500
---
<div data-i18n="zh" lang="zh-Hans" markdown="1">
## 1. 奠基与 MBRL（“脑内想象”的起点）

- [World Models](https://arxiv.org/abs/1803.10122)（2018）：把环境压缩进潜空间并预测未来，让智能体直接先在自己“做梦”出来的环境里学会控制。
- [MuZero](https://arxiv.org/abs/1911.08265)（Nature 2020）：证明规划不需要重建像素或事先知道规则，只要潜空间能准确预测 reward、value 和 policy 就够了。
- [DreamerV3](https://arxiv.org/abs/2301.04104)（Nature 2025）：显式潜空间想象（RSSM）路线的集大成者，用一套固定超参稳住了多种离散和连续控制任务。
- [A Path Towards Autonomous Machine Intelligence](https://openreview.net/forum?id=BZ5a1r-kVsf)（LeCun, 2022）：给潜空间预测路线立下了理论纲领，也埋下了后来 JEPA 和生成式视频两大阵营的分歧。

## 2. 潜空间预测与可规划几何（JEPA 系）

- [DINO-WM](https://arxiv.org/abs/2411.04983)（2024/2025）：直接冻结 DINOv2 特征来学环境动力学，不用奖励信号就能靠目标图做零样本规划。
- [V-JEPA 2](https://arxiv.org/abs/2506.09985)（2025）：先在大规模无标注视频上预训练，再用少量机器人视频微调出动作条件分支，直接上真机做抓取放置。
- [LeWorldModel (LeWM)](https://arxiv.org/abs/2603.19312)（2026）：不靠庞大的冻结视觉编码器，只用两个损失项就把 15M 参数的 JEPA 世界模型从像素端到端训稳了，规划也快很多。
- [What Drives Success in Physical Planning with Joint-Embedding Predictive World Models?](https://arxiv.org/abs/2512.24497)（2025）：把 JEPA 物理规划里的编码器、上下文窗口、多步 rollout 和动作注入方式挨个拆开做消融，定位到底什么真正管用。
- [Temporal Straightening for Latent Planning](https://arxiv.org/abs/2603.12231)（ICML 2026）：点破“预测准不等于规划稳”，通过拉直潜空间轨迹曲率，让基于梯度的规划不再那么容易卡死。

## 3. 生成式视频与世界基础模型（WFM）

- [UniPi](https://arxiv.org/abs/2302.00111)（NeurIPS 2023）：把决策问题变成文生视频，先生成执行画面，再用逆动力学模型把视频帧翻译成动作。
- [Genie](https://arxiv.org/abs/2402.15391)（DeepMind, 2024）：从没有动作标签的互联网视频里无监督学出潜动作，造出单张图就能开玩的可交互世界（后续 Genie 2–4 则一路往 3D、实时交互、音频和机器人接入演进）。
- [Cosmos](https://arxiv.org/abs/2501.03575)（NVIDIA, 2025）：用工业级数据流水线训出面向物理世界的基础视频模型，同时坦诚指出了“视觉逼真不等于物理可靠”。
- [Cosmos 3](https://arxiv.org/abs/2606.02800)（2026）：升级成推理与图像/视频/音频/动作联合建模的全模态世界模型，并开源了权重和评测。

## 4. 世界动作模型（WAM）

- [Unified World Models (UWM)](https://arxiv.org/abs/2504.02792)（RSS 2025）：在同一个扩散模型里给视频和动作分配独立时间步，既能混入无动作标签的视频，也能在推理时切换策略和正逆动力学。
- [UniVLA](https://arxiv.org/abs/2505.06111)（RSS 2025）：在 DINOv2 特征空间里提取与任务相关的离散潜动作，低成本地利用人类操作视频做跨本体迁移。
- [DreamZero](https://arxiv.org/abs/2602.15922)（2026）：在预训练视频扩散底座上做联合视频-动作建模，以约 7Hz 跑通实时闭环控制，并能用少量数据迁到新机器人上。
- [PointWorld](https://arxiv.org/abs/2601.03782)（2026）：绕开容易产生幻觉的 2D 像素预测，直接在 3D 点云和 DINOv3 特征里做动作条件预测。

## 5. 综述与评测基准

- [World Model for Robot Learning: A Comprehensive Survey](https://arxiv.org/abs/2605.00080)（2026）：围绕机器人策略梳理了世界模型怎么和 VLA、仿真、数据生成及评测配合，也列清了开放难题。
- [World Action Models: The Next Frontier in Embodied AI](https://arxiv.org/abs/2605.12090)（2026）：系统界定了 WAM，并把级联式和联合式两条主流架构线拆得很清楚。
- [stable-worldmodel-v1](https://arxiv.org/abs/2602.08968)（2026）：把环境、规划器和可控物理/视觉变量统一起来的开源评测库，适合自己复现和做消融。

---

**World Models → DreamerV3 → DINO-WM → V-JEPA 2 → LeWorldModel → Temporal Straightening → Genie → Cosmos → UWM → DreamZero**
</div>

<div data-i18n="en" lang="en" markdown="1">
## 1. Foundations & MBRL (Imagination in Latent Space)

- [World Models](https://arxiv.org/abs/1803.10122) (2018): Compresses the environment into a latent space and predicts future states so an agent can learn control inside its own imagined rollouts.
- [MuZero](https://arxiv.org/abs/1911.08265) (Nature 2020): Shows planning needs neither pixel reconstruction nor known rules, as long as the latent model predicts reward, value, and policy accurately.
- [DreamerV3](https://arxiv.org/abs/2301.04104) (Nature 2025): The culmination of explicit latent imagination (RSSM), stabilizing diverse discrete and continuous control tasks with one fixed set of hyperparameters.
- [A Path Towards Autonomous Machine Intelligence](https://openreview.net/forum?id=BZ5a1r-kVsf) (LeCun, 2022): Lays out the manifesto for latent predictive modeling and sets up the long-running split between JEPA and generative video approaches.

## 2. Latent Prediction & Plannable Geometry (JEPA)

- [DINO-WM](https://arxiv.org/abs/2411.04983) (2024/2025): Freezes DINOv2 features to model dynamics and achieves zero-shot planning from goal images without reward signals.
- [V-JEPA 2](https://arxiv.org/abs/2506.09985) (2025): Pretrains on massive unlabeled video and fine-tunes an action-conditioned branch on a small amount of robot data for real-world pick-and-place.
- [LeWorldModel (LeWM)](https://arxiv.org/abs/2603.19312) (2026): Trains a 15M-parameter JEPA world model stably end-to-end from pixels using just two loss terms, without a giant frozen encoder, enabling much faster planning.
- [What Drives Success in Physical Planning with Joint-Embedding Predictive World Models?](https://arxiv.org/abs/2512.24497) (2025): Systematically ablates encoders, context windows, multi-step rollouts, and action conditioning to pinpoint what actually drives JEPA planning performance.
- [Temporal Straightening for Latent Planning](https://arxiv.org/abs/2603.12231) (ICML 2026): Highlights that “predictive ≠ plannable” and straightens latent trajectories to make gradient-based planning far more stable.

## 3. Generative Video & World Foundation Models (WFM)

- [UniPi](https://arxiv.org/abs/2302.00111) (NeurIPS 2023): Casts decision-making as text-to-video generation, synthesizing a visual plan and turning frames into actions via an inverse dynamics model.
- [Genie](https://arxiv.org/abs/2402.15391) (DeepMind, 2024): Learns discrete latent actions unsupervised from unlabeled internet videos to turn a single image into a playable world (later Genie 2–4 extend this toward 3D, real-time interaction, audio, and robotics).
- [Cosmos](https://arxiv.org/abs/2501.03575) (NVIDIA, 2025): Builds industrial-scale video foundation models for the physical world while candidly noting that visual realism does not guarantee physical reliability.
- [Cosmos 3](https://arxiv.org/abs/2606.02800) (2026): Expands into an omnidirectional multimodal world model jointly modeling reasoning, image, video, audio, and action tokens with open weights and benchmarks.

## 4. World Action Models (WAM)

- [Unified World Models (UWM)](https://arxiv.org/abs/2504.02792) (RSS 2025): Assigns independent diffusion timesteps to video and actions in one model, allowing action-free video in training and switching between policy and forward/inverse dynamics at inference.
- [UniVLA](https://arxiv.org/abs/2505.06111) (RSS 2025): Extracts task-centric discrete latent actions in DINOv2 space for low-cost cross-embodiment transfer from human videos.
- [DreamZero](https://arxiv.org/abs/2602.15922) (2026): Jointly models video and actions on a pretrained video diffusion backbone for ~7Hz real-time closed-loop control and fast adaptation to new robots.
- [PointWorld](https://arxiv.org/abs/2601.03782) (2026): Sidesteps 2D pixel hallucinations by predicting action-conditioned dynamics directly over 3D point clouds with DINOv3 features.

## 5. Surveys & Benchmarks

- [World Model for Robot Learning: A Comprehensive Survey](https://arxiv.org/abs/2605.00080) (2026): Surveys how world models connect to VLAs, simulation, data generation, and evaluation for robot policies, along with open challenges.
- [World Action Models: The Next Frontier in Embodied AI](https://arxiv.org/abs/2605.12090) (2026): Defines the WAM paradigm and contrasts cascaded versus joint architectures.
- [stable-worldmodel-v1](https://arxiv.org/abs/2602.08968) (2026): An open evaluation suite standardizing environments, planners, and controllable physical/visual factors for reproducible ablations.

---

**World Models → DreamerV3 → DINO-WM → V-JEPA 2 → LeWorldModel → Temporal Straightening → Genie → Cosmos → UWM → DreamZero**
</div>
