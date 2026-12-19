---
layout: archive
author_profile: true
lang: zh-CN
translation_url: /mab/
title: 课题组
permalink: /zh/mab/
description: 课题组成员与三维无线电地图、大语言模型智能体和序贯决策研究。
---
## 课题组

{: .text-justify}
深圳大学课题组致力于研究面向智能无线网络的学习与决策方法，结合多臂老虎机、大语言模型智能体和三维高斯泼溅技术，开展无线环境建模与网络智能研究。

{: .text-justify}
我们关注无线系统如何利用有限观测、领域知识和计算工具进行学习，并根据环境与用户需求的变化调整决策。研究将在线资源分配、智能体驱动的网络智能与无线传播的空间建模相结合，连接网络对环境的观测与实际决策。

{: .text-justify}
课题组研究涵盖网络侧资源管理和终端侧个性化服务，代表性应用包括 WiFi 7 多链路信道分配、协同资源分配、无线智能体评测和无线电地图重建。下文列出了代表论文、已公开的研究代码和 WirelessAgent 平台。

### 团队消息

{: .text-justify}
- **2026 级** — 欢迎硕士研究生 **黄彦超** 和 **刘菲** 于 2026 年加入课题组，期待共同探索无线通信与人工智能！

---

### 研究生

- **黄彦超**<br>
  2026 级硕士研究生（本科毕业于深圳大学）。

- **刘菲**<br>
  2026 级硕士研究生（本科毕业于中南民族大学）。

---



### 研究方向

#### 三维无线电地图构建

{: .text-justify}
无线电地图描述无线信号在环境中的空间变化，为信道表征、网络规划和环境感知通信提供支持。密集测量的成本较高，尤其是在发射机或接收机位置变化，或需要考虑多个频段时。

{: .text-justify}
我们研究如何利用三维高斯泼溅（3D-GS）及借鉴辐射场的重建方法，构建高精度三维无线电地图。研究基于已有测量对无线传播的空间结构进行建模，预测其他位置的无线特征，并支持高效无线环境建模。

{: .text-justify}
研究从 WRF-GS 的无线辐射场重建，扩展到融合视觉与无线感知的三维无线电地图构建。同时，通过 XFreq-GS 探索跨频率重建，结合共享场景结构与频率相关的传播特征，为信道表征、网络规划和视觉与无线融合感知提供支持。

{: .text-justify}
WRF-GS 利用空间高斯基元和学习得到的传播模型表征无线辐射场，并在新位置合成空间频谱，将场重建与无线环境信息的高效查询相结合。

**代表作**

{: .text-justify}
- [WRF-GS — Wireless Radiation Field Reconstruction with 3D Gaussian Splatting](https://arxiv.org/abs/2412.04832). [代码](https://github.com/wenchaozheng/WRF-GSplus).
- [Bridging Visual and Wireless Sensing via a Unified Radiation Field for 3D Radio Map Construction](https://www.nature.com/articles/s44459-026-00067-6).
- [XFreq-GS — Cross-Frequency Wireless Radiation Field Reconstruction with 3D Gaussian Splatting](https://arxiv.org/abs/2605.11432).

#### 大语言模型智能体

{: .text-justify}
我们探索如何利用大语言模型（LLM）支持智能体工作流，使其理解无线任务、检索领域知识、调用计算工具并根据反馈采取行动。重点关注无线网络中的自动化决策与资源管理，包括意图驱动的网络切片及个性化终端服务。

{: .text-justify}
WirelessLLM 研究大语言模型适配无线智能的基础，WirelessAgent 构建面向无线领域的智能体工作流。WirelessAgent++ 研究自动化工作流设计，WirelessBench 通过容差感知评分评测知识推理、工具使用和多步决策。Wireless Personal Agent 将研究拓展到用户偏好与终端侧资源管理，同时探索通过专用网络切片为 LLM 服务提供无线网络支持。

{: .text-justify}
我们将知识对齐、知识融合和知识演化作为 LLM 适配无线任务的基本原则。完整工作流的质量十分重要，因为任务理解或工具使用中的错误可能影响后续决策。容差感知评测考虑数值误差与任务约束，终端侧个性化则将用户行为观测与长期资源偏好相联系。

**代表作**

{: .text-justify}
- [WirelessLLM — Empowering Large Language Models Towards Wireless Intelligence](https://arxiv.org/abs/2405.17053).
- [WirelessAgent — Large Language Model Agents for Intelligent Wireless Networks](https://arxiv.org/abs/2505.01074). [代码](https://github.com/jwentong/WirelessAgent_R1).
- [WirelessAgent++ — Automated Agentic Workflow Design and Benchmarking for Wireless Networks](https://arxiv.org/abs/2603.00501).
- [WirelessBench — A Tolerance-Aware LLM Agent Benchmark for Wireless Network Intelligence](https://arxiv.org/abs/2603.21251).
- [Wireless Personal Agent — Extending Wireless Intelligence from Networks to Terminals](https://arxiv.org/abs/2606.23255).

{: .text-justify}
欢迎体验 [WirelessAgent](https://wirelessagent.plus/)，使用无线通信 AI 助手学习通信概念、分析习题、检索标准文档并了解近期研究论文。

#### 序贯决策与资源分配

{: .text-justify}
多臂老虎机（MAB）为基于有限反馈的序贯决策提供建模框架。学习者在每一步选择一个动作并观察其结果，而未选择动作的结果通常无法获取。两个重要目标是降低次优决策带来的累积损失，以及在有限观测下识别优良动作。

{: .text-justify}
我们利用多臂老虎机与在线学习研究无线资源分配，其中收益、信道条件或用户需求可能起初未知，或随时间发生变化。核心问题是在有限反馈下平衡探索与利用，并控制测量和试探性决策的成本。

{: .text-justify}
研究涵盖 restless bandit 协同分配、水声通信中的频率与速率选择、WiFi 7 多链路信道分配、边缘资源分配和调度。我们也结合 LLM 引导与基于 bandit 的搜索，探索大规模配置空间，构建能够在不确定性下进行序贯决策、高效探索大规模动作空间，并在真实应用中具有稳健表现的学习系统。

**代表作**

{: .text-justify}
- [A Federated Online Restless Bandit Framework for Cooperative Resource Allocation](https://arxiv.org/abs/2406.07992).
- [Intelligent Channel Allocation for IEEE 802.11be Multi-Link Operation — When MAB Meets LLM](https://arxiv.org/abs/2506.04594). [代码](https://github.com/Lianshumin576/MLOandMCTS).
- [Model-Based Thompson Sampling for Frequency and Rate Selection in Underwater Acoustic Communications](https://ieeexplore.ieee.org/document/10061446).
