---
layout: archive
author_profile: true
lang: zh-CN
translation_url: /
title: 首页
permalink: /zh/
description: 童景文的研究方向、招聘招生、近期成果与课程信息。
---
**助理教授**

{: .text-justify}
深圳大学（SZU） 

{: .text-justify}
电子与信息工程学院


---
### 个人简介

{: .text-justify}
您好！我是童景文，现任深圳大学电子与信息工程学院助理教授。此前，我在香港科技大学电子与计算机工程系从事博士后研究，并于 2020 年赴美国休斯敦大学访学。我于 2022 年获得厦门大学信息学院博士学位，2018 年获得宁波大学电气工程硕士学位，2015 年获得中国计量大学通信工程学士学位。

---
### 研究方向

{: .text-justify}
我的研究聚焦于三维无线电地图构建、大语言模型智能体，以及面向无线网络的序贯决策。我致力于构建能够在不确定性下进行序贯决策、高效探索大规模动作空间，并在真实网络环境中具有稳健表现的学习系统。

{: .text-justify}
- **三维无线电地图构建。** 利用三维高斯泼溅与场重建技术，构建高精度无线电地图，支持视觉与无线融合感知。
- **大语言模型智能体。** 研究大语言模型驱动的智能体工作流，实现无线决策、网络切片和资源管理的自动化。
- **序贯决策与资源分配。** 利用多臂老虎机方法在不确定性下学习，高效探索大规模动作空间，优化无线资源配置。

---
### 招聘与招生

{: .text-justify}
欢迎对无线通信以及人工智能与无线网络交叉研究感兴趣的研究人员和同学加入课题组。

{: .text-justify}
- **博士后。** 研究方向为无线通信。
- **博士研究生。** 研究方向为 AI 与无线通信交叉融合。
- **硕士研究生（每年 2–3 个名额）。** 研究方向为 LLM 智能体与无线通信。

{: .text-justify}
欢迎通过 [eejwentong@szu.edu.cn](mailto:eejwentong@szu.edu.cn) 或 [jwentong@foxmail.com](mailto:jwentong@foxmail.com) 联系我，交流研究兴趣与加入课题组的机会。

---
### 近期研究项目

- **[WirelessAgent: Large Language Model Agents for Intelligent Wireless Networks (China Communications 2026)](https://wirelessagent.plus/)**
    <div class="highlight-box">
        <p style="text-align: justify;"> 本研究提出 WirelessAgent 框架，利用大语言模型构建面向不同无线网络任务的自主智能体。工作首先给出通用框架及其核心组成和设计原则，随后基于智能体工作流与 LangGraph 架构介绍实现方法。 </p>
        <a href="https://arxiv.org/pdf/2505.01074" class="button-link">阅读论文</a>
        <a href="https://github.com/jwentong/WirelessAgent_R1" class="button-link">代码</a>
        <a href="https://wirelessagent.plus/" class="button-link">体验 WirelessAgent</a>
  </div>
  <style>
    .highlight-box {
      background-color: #fdfdfd;
      padding: 2px;
      margin: 3px 3px;
    }
    .button-link {
      background-color: #3498db;
      color: white;
      text-decoration: none;
      border-radius: 5px;
    }
    .button-link:hover {
      background-color: #2980b9;
    }
  </style>

  <div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
    <iframe
      src="https://www.youtube-nocookie.com/embed/4fqADkT_XMc"
      title="论文介绍视频"
      style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen
      referrerpolicy="strict-origin-when-cross-origin">
    </iframe>
  </div>

<div style="height:24px"></div>
- **[WRF-GS: Wireless Radiation Field Reconstruction with 3D Gaussian Splatting (INFOCOM 2025)](https://arxiv.org/pdf/2412.04832)** 
    <div class="highlight-box">
        <p style="text-align: justify;"> 无线信道建模是通信系统设计、分析与优化的重要基础。网络部署日益密集、天线规模增大和带宽拓展，使高效准确的建模更具挑战。WRF-GS 利用三维高斯泼溅重建无线辐射场，通过高斯基元和神经网络表征环境与无线信号之间的交互，支持高效重建和传播特性的可视化。重建后的辐射场可用于合成空间频谱，表征无线信道。在给定场景中，利用少量测量即可在毫秒级合成新的空间频谱，为时延敏感的应用提供支持。 </p>
        <a href="https://arxiv.org/pdf/2412.04832" class="button-link">阅读论文</a>
        <a href="https://github.com/wenchaozheng/WRF-GSplus" class="button-link">代码</a>
    </div>
    <p align="center"><img src="{{ '/assets/images/spectra.png' | relative_url }}" width="800"></p>

<div style="height:24px"></div>
- **[Intelligent Channel Allocation for IEEE 802.11be Multi-Link Operation: When MAB Meets LLM (JSAC 2025)](https://www.arxiv.org/abs/2506.04594)** 
  <div class="highlight-box">
    <p style="text-align: justify;"> 本研究关注密集 WiFi 7 网络中多链路操作的动态信道分配。我们将其表述为组合优化问题，并建立多臂老虎机模型，提出结合最优臂识别的蒙特卡洛树搜索方法 BAI-MCTS。进一步将大语言模型引入搜索过程，构建 LLM-BAI-MCTS，以降低样本需求，并提升在不同网络场景中的泛化能力。 </p>
    <a href="https://www.arxiv.org/abs/2506.04594" class="button-link">阅读论文</a>
    <a href="https://github.com/Lianshumin576/MLOandMCTS" class="button-link">代码</a>
  </div>
  <p align="center"><img src="{{ '/assets/images/MLO-JSAC.png' | relative_url }}" width="800"></p>

- **[WirelessLLM: Empowering Large Language Models Towards Wireless Intelligence (JCIN 2024)](https://arxiv.org/pdf/2405.17053)** — <strong style="color: #c62828;">JCIN 最佳论文奖（2026 年 10 月）</strong>
    <div class="highlight-box">
        <p style="text-align: justify;"> WirelessLLM 提出了面向无线智能的大语言模型适配与增强框架。工作总结知识对齐、知识融合和知识演化三项基本原则，并讨论提示工程、检索增强生成、工具使用、多模态预训练及领域微调等支撑技术。三个案例展示了该框架用于典型无线网络问题的可行性与优势，最后讨论主要挑战与未来研究方向。 </p>
        <a href="https://arxiv.org/pdf/2405.17053" class="button-link">阅读论文</a>
        <a href="https://youtu.be/1WuxhsNkD40" class="button-link">观看视频</a>
  </div>
  <div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
    <iframe
      src="https://www.youtube-nocookie.com/embed/1WuxhsNkD40" 
      title="论文介绍视频"
      style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen
      referrerpolicy="strict-origin-when-cross-origin">
    </iframe>
  </div>

---
### 最新消息

<div id="news-window" class="news-window" role="region" aria-label="最新消息" tabindex="0" markdown="1">

{: .text-justify}
- [12/2026] 论文《*LDCO: Evidence-Grounded Preference Transfer for User-Side Cold-Start Recommendation*》已被 ICLR 2027 接收。 祝贺 Tiance！ 
- [12/2026] 论文《*Wireless Personal Agent: Extending Wireless Intelligence from Networks to Terminals*》已被 IEEE Wireless Communications 接收。 祝贺 Jiedan！ [论文](https://arxiv.org/abs/2606.23255).
- [12/2026] 欢迎体验面向教学与学习的 AI 教育平台 [AgenticClassPilot](https://agenticclasspilot.com/)，以及无线通信 AI 助手 [WirelessAgent](https://wirelessagent.plus/)。课程资源见下方“课程与 AI 教育”栏目。
- [10/2026] <strong style="color: #c62828;">论文 “WirelessLLM: Empowering Large Language Models Towards Wireless Intelligence” 获得 JCIN 最佳论文奖！</strong> [论文](https://arxiv.org/abs/2405.17053)。
- [09/2026] 我们将于 12 月 3–4 日在香港举办第四届 [IEEE Hong Kong 6G Wireless Summit（IEEE HK6GWS 2026）](https://hk6gws2026.ieee-hk6gws.org/)，欢迎参加！
- [09/2026] WirelessAgent 平台已上线，欢迎[体验](https://wirelessagent.plus/)！
- [08/2026] 论文《*XFreq-GS: Cross-Frequency Wireless Radiation Field Reconstruction with 3D Gaussian Splatting*》已被 GLOBECOM 2026 接收。 祝贺 Sheng Wang！ [论文](https://arxiv.org/pdf/2605.11432).
- [07/2026] 论文《*An LLM-Agent-Based Framework for Age of Information Optimization in Heterogeneous Multiple Access Networks*》已被 OJ-COMS 接收。 祝贺 Liu 教授！ [论文](https://ieeexplore.ieee.org/stamp/stamp.jsp?arnumber=11627917). <strong style="color: #c62828;">入选 IEEE Open Journal of the Communications Society 2026 年无线网络大语言模型领域最受欢迎论文前五名</strong>
- [07/2026] 论文《*Agentic Peer-to-Peer Networks: From Content Distribution to Capability and Action Sharing*》已被 IEEE Communications Magazine 接收。 祝贺 Wang 教授！ [论文](https://arxiv.org/pdf/2603.03753).
- [06/2026] 论文《*Bridging Visual and Wireless Sensing via a Unified Radiation Field for 3D Radio Map Construction*》已被 npj Wireless Technology 接收。 祝贺 Chaozhen！ [论文](https://www.nature.com/articles/s44459-026-00067-6).
- [06/2026] <strong style="color: #c62828;">第三届 OPC-AI Agent 训练营正在筹备中，欢迎查看[活动网站](https://szu-opc-camp.github.io/index.html)和报名信息。</strong>
- [05/2026] 受邀担任 IEEE GlobeCom 2026 SAC - SSC (2026 IEEE Global Communications Conference: Selected Areas in Communications: Satellite and Space Communications) 的技术程序委员会委员。
- [04/2026] 我们将在 IEEE GLOBECOM 2026 举办研讨会 [AI Flow: Towards Ubiquitous Intelligencein the Era of Large Foundation Models](https://teleai-ai-flow.github.io/globecom-2026-workshop/)，欢迎投稿！
- [03/2026] 论文《*From Raw Data to Shared 3D Semantics: Task-Oriented Communication for Multi-Robot Collaboration*》已被 ICMLCN 2026 接收。 祝贺 Ruibo！ [论文](https://arxiv.org/pdf/2602.08624).
- [03/2026] 受邀担任 IEEE GlobeCom 2026 CRAEN (2026 IEEE Global Communications Conference: Cognitive Radio and AI-Enabled Network) 的技术程序委员会委员。
- [01/2026] 我于 2026 年 1 月 1 日加入深圳大学，担任助理教授。
- [01/2026] 受邀担任 VTC-Spring 2026 (IoT, M2M, Sensor Networks, and Ad-Hoc Networking Section) 的技术程序委员会委员。
- [12/2025] 受邀担任 INFOCOM 2026 ICCN (International Workshop on Intelligent Cloud Computing and Networking) 的技术程序委员会委员。
- [11/2025] 论文《*WirelessAgent: Large language model agents for intelligent wireless networks*》已被 China Communications 2025 接收。 [论文](https://arxiv.org/pdf/2505.01074), [代码](https://github.com/jwentong/WirelessAgent_R1), [体验入口](https://poe.com/WirelessAgent-EN02)，以及 [视频](https://youtu.be/4fqADkT_XMc)
- [10/2025] 论文《*Neural Representation for Wireless Radiation Field Reconstruction: A 3D Gaussian Splatting Approach*》已被 IEEE Transactions on Wireless Communications 2025 接收。 祝贺 Chaozheng！ [论文](https://arxiv.org/pdf/2412.04832) 和 [代码](https://github.com/wenchaozheng/WRF-GS)
- [09/2025] 我们将于 9 月 11–12 日在香港举办第三届 [IEEE Hong Kong 6G Wireless Summit（IEEE HK6GWS 2025）](https://hk6gws2025.ieee-hk6gws.org/)，欢迎参加！
- [08/2025] 受邀担任 ICSSP 2026 SPCOM 领域审稿人。
- [07/2025] 受邀担任 WCNC 2025 (Machine Learning and Optimization for Wireless Systems Track) 的技术程序委员会委员。
- [05/2025] 论文《*Intelligent Channel Allocation for IEEE 802.11be Multi-Link Operation: When MAB Meets LLM*》已被 JSAC 2025 接收。 祝贺 Shumin！ [论文](https://www.arxiv.org/abs/2506.04594), [代码](https://github.com/Lianshumin576/MLOandMCTS)
- [03/2025] 受邀担任 Globecom 2025 (CRAEN Track) 的技术程序委员会委员。
- [02/2025] 课题组名称 [iComAI Lab（通信与人工智能融合实验室）](https://eejzhang.people.ust.hk/)及[标志](https://github.com/jwentong/jwentong.github.io/blob/master/assets/images/Lab_Logo.pdf)正式发布！
- [12/2024] 论文《*Dynamic Channel Allocation via Bandit Learning for WiFi 7 Networks With Multi-Link Operation*》已被 WCNC 2025 接收。 祝贺 Shumin！
- [12/2024] 论文《*WRF-GS: Wireless Radiation Field Reconstruction with 3D Gaussian Splatting*》已被 INFOCOM 2025 接收。 祝贺 Chaozheng！ [论文](https://arxiv.org/pdf/2412.04832) 和 [代码](https://github.com/wenchaozheng/WRF-GS)
- [10/2024] 受邀担任 WCNC 2025 (Track 3: Resource Allocation and Machine Learning) 的技术程序委员会委员。
- [10/2024] 论文《*LLM-Slice: Dedicated Wireless Network Slicing for Large Language Models*》已被 SenSys 2024 接收。 祝贺 Boyi！ [论文](https://arxiv.org/pdf/2410.18499)
- [09/2024] 第二届 6G 无线峰会于 9 月 11–12 日在香港喜来登酒店成功举办。详情见[会议网站](https://hk6gws2024.ieee-hk6gws.org/)及[图片集](https://6g-aoe.hkust.edu.hk/newsevents/)。
- [08/2024] 论文《*A Federated Online Restless Bandit Framework for Cooperative Resource Allocation*》已被 IEEE Transactions on Mobile Computing 接收。 [论文](https://arxiv.org/pdf/2406.07992)
- [08/2024] 论文《*Online Resource Allocation for User Experience Improvement in Heterogeneous MEC Systems*》已被 Globecom 2024 接收。 祝贺 Weiya！ 
- [06/2024] 论文《*WirelessLLM: Empowering Large Language Models Towards Wireless Intelligence*》已被 Journal of Communications and Information Networks 接收。 [论文](https://arxiv.org/pdf/2405.17053)
- [05/2024] 论文《*Data-Driven Online Resource Allocation for User Experience Improvement in Mobile Edge Clouds*》已被 IEEE Transactions on Wireless Communications 接收。 [论文](https://arxiv.org/pdf/2405.17053)
- [04/2024] 受邀担任 Globecom 2024 (Cognitive Radio and AI-Enabled Network Symposium) 的技术程序委员会委员。
- [03/2024] 论文《*From Learning to Analytics: Improving Model Efficacy with Goal-Directed Client Selection*》已被 IEEE Transactions on Mobile Computing 接收。 [论文](https://arxiv.org/pdf/2404.04482)
- [03/2024] 我们将于 9 月 11–12 日在香港举办第二届 [IEEE Hong Kong 6G Wireless Summit（IEEE HK6GWS 2024）](https://hk6gws2024.ieee-hk6gws.org/)，欢迎参加！
- [02/2024] 受邀担任 ICC 2024 WS06 (Task-Oriented and Generative Communications for 6G) 的技术程序委员会委员。
- [01/2024] 受邀担任 WCNC 2024 WS-15 (Model-Driven Deep Learning for 6G) 的技术程序委员会委员。
- [09/2023] 6G 无线峰会于 9 月 13–14 日在香港香格里拉酒店成功举办。详情见 [IEEE Hong Kong 6G Wireless Summit（IEEE HK6GWS 2023）](https://hk6gws2023.ieee-hk6gws.org/)。
- [07/2023] 论文《*Geo-perturbation for task allocation in 3D mobile crowdsourcing: an A3C-based Approach*》已被 IEEE Internet of Things Journal 接收。
- [04/2023] 获得 IET Communications 颁发的审稿贡献证书。[PDF](https://github.com/jwentong/jwentong.github.io/tree/master/assets/documents/CMU2 Reviewer Certificate 2022.pdf)
- [03/2023] 受邀担任 Globecom 2023 CRAEN (Cognitive Radio and AI-Enabled Networks Symposium) 的技术程序委员会委员。
- [03/2023] 我们在微信公众号发布了 ChatGPT 与无线通信相关的文章。[文章](https://mp.weixin.qq.com/s/cA4UcqhLKBGJBLdsbt2GWA)、[幻灯片](https://github.com/jwentong/jwentong.github.io/tree/master/assets/documents/ChatGPT_Wireless_FinalVerision.pdf)
- [02/2023] 论文《*Model-based Thompson sampling for frequency and rate selection in underwater acoustic communications*》已被 IEEE Transactions on Wireless Communications 接收。
- [09/2022] 我们于 9 月 15–16 日与华为成功举办 [Huawei-HKUST Joint Workshop on Theory for Future Wireless](https://wireless-workshop-2022.hkust.edu.hk/)。
- [09/2022] 基于 [mmistakes/minimal-mistakes](https://github.com/mmistakes/minimal-mistakes) 主题，使用 GitHub Pages 建立了新的个人主页。
- [06/2022] 获得厦门大学博士学位，导师为 Liqun Fu 教授和 Zhu Han 教授。[博士论文](https://github.com/jwentong/jwentong.github.io/tree/master/assets/documents/10384_081001_23320180155680_LW_童景文.pdf)
- [03/2022] 获得香港科技大学电子与计算机工程系博士后研究机会，合作导师为 Jun Zhang 教授。
</div>

---
### 课程与 AI 教育

我在深圳大学承担本科课程教学，并探索如何利用 AI 智能体支持课程准备、交互式学习和实践教学。

- **现代交换原理，2026 年秋季。** 通过编程实验学习数字交换网络与呼叫控制，实验涵盖[交换基础](https://github.com/jwentong/modern-switching-experiment-01)、[数字交换与双向话路](https://github.com/jwentong/Experimenet02-DSNetwork-Bidirectional-Speech)，以及[用户事件、号码分析与呼叫控制](https://github.com/jwentong/Experience03-Event-Analysis-Control)。
- **无线通信技术，2026 年春季。** 面向本科生讲授无线通信原理，结合实践作业与项目式学习。
- **[AgenticClassPilot — AI 教育平台](https://agenticclasspilot.com/)。** 连接课程材料、教学设计、互动教学资源、习题和学生智能体，支持 AI 辅助备课与学习。[访问平台](https://agenticclasspilot.com/)。
- **[WirelessAgent — 无线通信 AI 助手](https://wirelessagent.plus/)。** 学习通信概念、分析习题、检索带来源的标准文档，并了解近期研究论文。[体验 WirelessAgent](https://wirelessagent.plus/)。

---
### 精选论文

完整论文列表请见[论文成果]({{ '/zh/honor/' | relative_url }}).

#### 三维无线电地图构建

{: .text-justify}
1.  C. Wen, J. Tong, Z. Lin, C. Bian, and J. Zhang, "Bridging Visual and Wireless Sensing via a Unified Radiation Field for 3D Radio Map Construction," npj Wireless Technology, vol. 2, article 59, 2026. [论文](https://www.nature.com/articles/s44459-026-00067-6).
1.  S. Wang, H. He, C. Wen, J. Tong, X. Li, X. Li, J. Zhang, and S. Jin, "XFreq-GS: Cross-Frequency Wireless Radiation Field Reconstruction with 3D Gaussian Splatting," IEEE Global Communications Conference (GLOBECOM), 2026. [论文](https://arxiv.org/abs/2605.11432).
1.  C. Wen, J. Tong, Y. Hu, Z. Lin, and J. Zhang. "Neural Representation for Wireless Radiation Field Reconstruction: A 3D Gaussian Splatting Approach", IEEE Transactions on Wireless Communications, Oct. 2025. [论文](https://arxiv.org/pdf/2412.04832), [代码](https://github.com/wenchaozheng/WRF-GSplus)
1.  C. Wen, J. Tong, Y. Hu, Z. Lin, and J. Zhang. "WRF-GS: Wireless Radiation Field Reconstruction with 3D Gaussian Splatting", IEEE International Conference on Computer Communications (INFOCOM), London, UK, 2025. [论文](https://arxiv.org/pdf/2412.04832), [代码](https://github.com/wenchaozheng/WRF-GSplus)

#### 大语言模型智能体

{: .text-justify}
1.  J. Tan, F. Liu, J. Tong, S. Zhang, J. Zhang, and W. S. Wong, "Wireless Personal Agent: Extending Wireless Intelligence from Networks to Terminals," IEEE Wireless Communications, 已接收, 2026. [论文](https://arxiv.org/abs/2606.23255).
1.  F. Liu, E. Zhu, J. Tan, J. Tong, T. Wang, and S. Zhang, "An LLM-Agent-Based Framework for Age of Information Optimization in Heterogeneous Multiple Access Networks," IEEE Open Journal of the Communications Society, 2026. [论文](https://ieeexplore.ieee.org/document/11627917).
1.  T. Wang, L. You, J. Tong, C. Zhao, and S. Zhang, "Agentic Peer-to-Peer Networks: From Content Distribution to Capability and Action Sharing," IEEE Communications Magazine, 在线发表, pp. 1–7, Oct. 2026. [论文](https://arxiv.org/abs/2603.03753).
1.  J. Tong, W. Guo, J. Shao, Q. Wu, Z. Li, Z. Lin, and J. Zhang, "WirelessAgent: Large Language Model Agents for Intelligent Wireless Networks," China Communications, vol. 23, no. 3, pp. 265–285, 2026. [论文](https://arxiv.org/abs/2505.01074), [代码](https://github.com/jwentong/WirelessAgent_R1), [平台](https://wirelessagent.plus/), and [视频](https://youtu.be/4fqADkT_XMc).
1.  E. Zhu, J. Tan, F. Liu, J. Tong, T. Wang, and S. Zhang, "LLM-Agent-Based Energy-Neutral Random Access for Low-Altitude UAV Localization," IEEE Sensor Array and Multichannel Signal Processing Workshop (SAM), pp. 1–5, 2026. [论文](https://doi.org/10.1109/SAM68950.2026.11687959).
1.  J. Tong, F. Liu, L. Xv, S. Lu, K. Li, Y. Zhang, Y. Song, Z. Xue, and J. Zhang, "WirelessBench: A Tolerance-Aware LLM Agent Benchmark for Wireless Network Intelligence," arXiv:2603.21251, 2026. [论文](https://arxiv.org/abs/2603.21251).
1.  J. Tong, Z. Li, F. Liu, W. Guo, and J. Zhang, "WirelessAgent++: Automated Agentic Workflow Design and Benchmarking for Wireless Networks," arXiv:2603.00501, 2026. [论文](https://arxiv.org/abs/2603.00501).
1.  J. Shao, J. Tong, Q. Wu, W. Guo, Z. Li, Z. Lin, and J. Zhang, "WirelessLLM: Empowering Large Language Models Towards Wireless Intelligence" in Journal of Communications and Information Networks, 2024. [论文](https://arxiv.org/pdf/2405.17053) <strong style="color: #c62828;">JCIN 最佳论文奖（2026 年 10 月）</strong>
1.   B. Liu, J. Tong, and J. Zhang. LLM-Slice: Dedicated 5G Wireless Network Slicing for Large Language Models, ACM Conference on Embedded Networked Sensor Systems (SenSys), Hangzhou, China, 2024.

#### 序贯决策与资源分配

{: .text-justify}
1.  S. Lian, J. Tong, J. Zhang, and L. Fu, "Intelligent Channel Allocation for IEEE 802.11be Multi-Link Operation: When MAB Meets LLM" in IEEE Journal on Selected Areas in Communications, May 2025. [论文](https://www.arxiv.org/abs/2506.04594), [代码](https://github.com/Lianshumin576/MLOandMCTS)
1.  J. Tong, X. Li, L. Fu, J. Zhang, and K. Letaief, "A Federated Online Restless Bandit Framework for Cooperative Resource Allocation" in IEEE Transactions on Mobile Computing, doi: 10.1109/TMC.2024.3453250, 2024. [论文](https://arxiv.org/pdf/2406.07992)
1.  L. Fu, J. Tong, T. Lin, and J. Zhang,  "Data-Driven Online Resource Allocation for User Experience Improvement in Mobile Edge Clouds," in IEEE Transactions on Wireless Communications, doi: 10.1109/TWC.2024.3403996, 2024. [论文](https://arxiv.org/pdf/2405.17053)
1.  J. Tong, Z. Chen, L. Fu, J. Zhang, and Z. Han,  "From Learning to Analytics: Improving Model Efficacy With Goal-Directed Client Selection," in IEEE Transactions on Mobile Computing, doi: 10.1109/TMC.2024.3383038, 2024. [论文](https://arxiv.org/pdf/2404.04482)
1.  J. Tong, L. Fu, Y. Wang, and Z. Han, "Model-Based Thompson Sampling for Frequency and Rate Selection in Underwater Acoustic Communications," in IEEE Transactions on Wireless Communications, vol. 22, no. 10, pp. 6946-6961, Oct. 2023. [论文](https://ieeexplore.ieee.org/document/10061446)
1.  J. Tong, L. Fu, and Z. Han, "Age-of-Information Oriented Scheduling for Multi-Channel IoT Systems with Correlated Sources," in IEEE Transactions on Wireless Communications, vol. 21, no. 11, pp. 9775-9790, Nov. 2022. [论文](https://ieeexplore.ieee.org/document/9791123)
1.  J. Tong, H. Zhang, L. Fu, A. Leshem, and Z. Han, "Two-Stage Resource Allocation in Reconfigurable Intelligent Surface Assisted Hybrid Networks via Multi-player Bandits," in IEEE Transactions on Communications, vol. 70, no. 5, pp. 3526-3541, May 2022. [论文](https://arxiv.org/abs/2406.05780)
1.  J. Tong, L. Fu, and Z. Han, "Throughput Enhancement of Full-Duplex CSMA Networks Using Multiplayer Bandits," in IEEE Internet of Things Journal, vol. 8, no. 15, pp. 11807-11821, 1 Aug. 2021. [论文](https://github.com/jwentong/jwentong.github.io/tree/master/assets/documents/2021_Throughput_IoT01.pdf)
1.   W. Ni, J. Tong, and L. Fu, "Online Resource Allocation for User Experience Improvement in Heterogeneous MEC Systems" GC 2024 - IEEE Global Communications Conference (GLOBECOM), Cape Town, South Africa, 2024.
1.   Z. Chen, J. Tong, L. Fu, and Z. Han, "Over-the-Air Computing Aided Federated Learning and Analytics via Belief Propagation Based Stochastic Bandits," ICC 2022 - IEEE International Conference on Communications (ICC), 2022, pp. 2804-2809, doi: 10.1109/ICC45855.2022.9839106.
1.   J. Tong, S. Lai, L. Fu, and Z. Han, "Optimal Frequency and Rate Selection Using Unimodal Objective Based Thompson Sampling Algorithm," ICC 2020 - IEEE International Conference on Communications (ICC), 2020, pp. 1-7, doi: 10.1109/ICC40277.2020.9148988.
1.   J. Tong, L. Fu, and Z. Han, "Throughput Enhancement of Full-Duplex CSMA Networks via Adversarial Multi-Player Multi-Armed Bandit," GC 2019 - IEEE Global Communications Conference (GLOBECOM), 2019, pp. 1-6, doi: 10.1109/GLOBECOM38437.2019.9013810.

