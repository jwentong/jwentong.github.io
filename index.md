---
layout: archive
author_profile: true
---

**Assistant Professor**

{: .text-justify}
Shenzhen University (SZU) 

{: .text-justify}
College of Electronics and Information Engineering


---
### Biography

{: .text-justify}
Hello! I am Jingwen Tong, an Assistant Professor in the College of Electronics and Information Engineering at Shenzhen University. Before that, I was a Post-Doctoral Fellow in the Department of Electronic and Computer Engineering at The Hong Kong University of Science and Technology (HKUST). Also, I was a visiting scholar at the University of Houston, USA, in 2020. I obtained my Ph.D. degree from the School of Informatics at Xiamen University in 2022, and the M.Phil. in Electrical Engineering from Ningbo University in 2018, and the B.E. in Communication Engineering from China Jiliang University in 2015.

{: .text-justify}
My research focuses on 3D radio map construction, large language model-based agents, and sequential decision-making for wireless networks. I am interested in connecting wireless environment understanding with learning and resource management under uncertainty.


---
### Research Topics

#### 3D Radio Map Construction

{: .text-justify}
We study how 3D Gaussian Splatting (3D-GS) and radiance-field-inspired reconstruction can be used to build high-precision 3D radio maps. Our research models the spatial structure of wireless propagation from available measurements, with the goal of predicting radio characteristics at additional locations and supporting efficient wireless environment modeling.

{: .text-justify}
Our work progresses from wireless radiation field reconstruction in WRF-GS to unified visual and wireless sensing for 3D radio map construction. We also investigate cross-frequency reconstruction through XFreq-GS, connecting shared scene structure with frequency-dependent propagation characteristics. These directions support channel characterization, network planning, and vision-wireless integrated sensing.

#### Large Language Model-based Agent

{: .text-justify}
We explore how large language models (LLMs) can support agent workflows that interpret wireless tasks, retrieve domain knowledge, use computational tools, and act on feedback. We are particularly interested in automating decision-making and resource management in wireless networks, including intent-driven network slicing and personalized terminal-side services.

{: .text-justify}
WirelessLLM examines the foundations of adapting LLMs to wireless intelligence, while WirelessAgent develops domain-specific agent workflows. WirelessAgent++ studies automated workflow design, and WirelessBench evaluates knowledge reasoning, tool use, and multi-step decisions with tolerance-aware scoring. Wireless Personal Agent extends this direction toward user preferences and terminal-side resource management. We also study wireless support for LLM services through dedicated network slicing.

#### Sequential Decision-Making and Resource Allocation

{: .text-justify}
We use Multi-Armed Bandits (MAB) and online learning to study wireless resource allocation when rewards, channel conditions, or user demands are initially unknown or evolve over time. The central challenge is to balance exploration and exploitation while learning from limited feedback and managing the cost of measurements and trial decisions.

{: .text-justify}
Our work covers cooperative allocation with restless bandits, frequency and rate selection in underwater acoustic communications, WiFi 7 multi-link channel allocation, edge resource allocation, and scheduling. We also combine LLM guidance with bandit-based search to explore large configuration spaces. Our goal is to build learning systems that make sequential decisions under uncertainty, explore large action spaces efficiently, and achieve robust performance in real-world applications.

---
### Open Positions and Graduate Opportunities

I welcome motivated researchers and students interested in wireless communications and the intersection of AI and wireless networks.

- **Postdoctoral researchers — 1 opening per year.** Research in wireless communications.
- **Ph.D. students — 1 opening per year.** Research at the intersection of AI and wireless communications.
- **Master's students — 2–3 openings per year.** Research in LLM agents and wireless communications.

Interested candidates are welcome to contact me at [eejwentong@szu.edu.cn](mailto:eejwentong@szu.edu.cn) or [jwentong@foxmail.com](mailto:jwentong@foxmail.com) to discuss research interests and opportunities.

---
### Recent Projects

- **[WirelessAgent: Large Language Model Agents for Intelligent Wireless Networks (China Communications 2026)](https://wirelessagent.plus/)**
    <div class="highlight-box">
        <p style="text-align: justify;"> This work introduces WirelessAgent, a novel framework that harnesses large language models (LLMs) to create autonomous AI agents for diverse wireless network tasks. It first defines a general framework for WirelessAgent, supported by key components and principles in AI agents. Then, it introduces a basic usage to implement the WirelessAgent based on agentic workflows and the LangGraph architecture. </p>
        <a href="https://arxiv.org/pdf/2505.01074" class="button-link">Read Paper</a>
        <a href="https://github.com/jwentong/WirelessAgent_R1" class="button-link">Github Code</a>
        <a href="https://wirelessagent.plus/" class="button-link">Try WirelessAgent</a>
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
      title="YouTube video player"
      style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen
      referrerpolicy="strict-origin-when-cross-origin">
    </iframe>
  </div>

<div style="height:24px"></div>
- **[WRF-GS: Wireless Radiation Field Reconstruction with 3D Gaussian Splatting (INFOCOM 2025)](https://arxiv.org/pdf/2412.04832)** 
    <div class="highlight-box">
        <p style="text-align: justify;"> Wireless channel modeling plays a pivotal role in designing, analyzing, and optimizing wireless communication systems. Nevertheless, developing an effective channel modeling approach has been a longstanding challenge. This issue has been escalated due to the denser network deployment, larger antenna arrays, and wider bandwidth in 5G and beyond networks. To address this challenge, we put forth WRF-GS, a novel framework for channel modeling based on wireless radiation field (WRF) reconstruction using 3D Gaussian splatting. WRF-GS employs 3D Gaussian primitives and neural networks to capture the interactions between the environment and radio signals, enabling efficient WRF reconstruction and visualization of the propagation characteristics. The reconstructed WRF can then be used to synthesize the spatial spectrum for comprehensive wireless channel characterization. Notably, with a small number of measurements, WRF-GS can synthesize new spatial spectra within milliseconds for a given scene, thereby enabling latency-sensitive applications.</p>
        <a href="https://arxiv.org/pdf/2412.04832" class="button-link">Read Paper</a>
        <a href="https://github.com/wenchaozheng/WRF-GSplus" class="button-link">Github Code</a>
    </div>
    <p align="center"><img src="assets/images/spectra.png" width="800"></p>

<div style="height:24px"></div>
- **[Intelligent Channel Allocation for IEEE 802.11be Multi-Link Operation: When MAB Meets LLM (JSAC 2025)](https://www.arxiv.org/abs/2506.04594)** 
  <div class="highlight-box">
    <p style="text-align: justify;"> This work addresses the dynamic channel allocation problem in dense WiFi 7 networks with multi-link operation capabilities. It formulates this channel allocation problem as a combinatorial optimization problem, which then can be modeled as a Multi-Armed Bandit (MAB) framework. It proposes a Best-Arm Identification-enabled Monte Carlo Tree Search (BAI-MCTS) algorithm to solve this MAB problem. To further reduce sample complexity and enhance generalizability across diverse network scenarios, it put forth LLM-BAI-MCTS, an intelligent algorithm for the dynamic channel allocation problem by integrating the Large Language Model (LLM) into the BAI-MCTS algorithm.</p>
    <a href="https://www.arxiv.org/abs/2506.04594" class="button-link">Read Paper</a>
    <a href="https://github.com/Lianshumin576/MLOandMCTS" class="button-link">Github Code</a>
  </div>
  <p align="center"><img src="assets/images/MLO-JSAC.png" width="800"></p>

- **[WirelessLLM: Empowering Large Language Models Towards Wireless Intelligence (JCIN 2024)](https://arxiv.org/pdf/2405.17053)** — <strong style="color: #c62828;">JCIN Best Paper Award (Oct. 2026)</strong>
    <div class="highlight-box">
        <p style="text-align: justify;"> This paper proposes WirelessLLM, a comprehensive framework for adapting and enhancing LLMs to address the unique challenges and requirements of wireless communication networks. We first identify three foundational principles that underpin WirelessLLM: knowledge alignment, knowledge fusion, and knowledge evolution. Then, we investigate the enabling technologies to build WirelessLLM, including prompt engineering, retrieval augmented generation, tool usage, multi-modal pre-training, and domain-specific fine-tuning. Moreover, we present three case studies to demonstrate the practical applicability and benefits of WirelessLLM for solving typical problems in wireless networks. Finally, we conclude this paper by highlighting key challenges and outlining potential avenues for future research. </p>
        <a href="https://arxiv.org/pdf/2405.17053" class="button-link">Read Paper</a>
        <a href="https://youtu.be/1WuxhsNkD40" class="button-link">Watch Video</a>
  </div>
  <div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
    <iframe
      src="https://www.youtube-nocookie.com/embed/1WuxhsNkD40" 
      title="YouTube video player"
      style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen
      referrerpolicy="strict-origin-when-cross-origin">
    </iframe>
  </div>

---
### What's New

<div id="news-window" class="news-window" role="region" aria-label="What's New" tabindex="0" markdown="1">

{: .text-justify}
- [12/2026] Our paper, "*Wireless Personal Agent: Extending Wireless Intelligence from Networks to Terminals*," has been accepted by IEEE Wireless Communications. Congrats to Jiedan! [Paper](https://arxiv.org/abs/2606.23255).
- [12/2026] Explore [AgenticClassPilot](https://agenticclasspilot.com/), our AI education platform for teaching and learning, and [WirelessAgent](https://wirelessagent.plus/), our AI assistant for wireless communications. Course resources are available in the Teaching and AI Education section below.
- [10/2026] <strong style="color: #c62828;">Our paper "WirelessLLM: Empowering Large Language Models Towards Wireless Intelligence" received the JCIN Best Paper Award!</strong> [Paper](https://arxiv.org/abs/2405.17053).
- [09/2026] We are going to hold the 4th 6G wireless summit in Hong Kong on Dec. 3-4,  "[IEEE Hong Kong 6G Wireless Summit (IEEE HK6GWS 2026)](https://hk6gws2026.ieee-hk6gws.org/)". Warmly Welcome!
- [09/2026] We have launched WirelessAgent. You can try it on our website. [Try](https://wirelessagent.plus/)!
- [08/2026] One of our papers, "*XFreq-GS: Cross-Frequency Wireless Radiation Field Reconstruction with 3D Gaussian Splatting*," has been accepted by GLOBECOM 2026. Congrats to Sheng Wang! [Paper](https://arxiv.org/pdf/2605.11432).
- [07/2026] One of our papers, "*An LLM-Agent-Based Framework for Age of Information Optimization in Heterogeneous Multiple Access Networks*," has been accepted by OJ-COMS. Congrats to Prof. Liu! [Paper](https://ieeexplore.ieee.org/stamp/stamp.jsp?arnumber=11627917). <strong style="color: #c62828;">Top 5 Most Popular Papers in Large Language Models in Wireless Networks in IEEE Open Journal of the Communications Society (2026)</strong>
- [07/2026] One of our papers, "*Agentic Peer-to-Peer Networks: From Content Distribution to Capability and Action Sharing*," has been accepted by IEEE Communications Magazine. Congrats to Prof. Wang! [Paper](https://arxiv.org/pdf/2603.03753).
- [06/2026] One of our papers, "*Bridging Visual and Wireless Sensing via a Unified Radiation Field for 3D Radio Map Construction*," has been accepted by npj Wireless Technology. Congrats to Chaozhen! [Paper](https://www.nature.com/articles/s44459-026-00067-6).
- [06/2026] <strong style="color: #c62828;">We are organizing the third OPC-AI Agent training camp; you are welcome to visit our webpage and view the registration details. [Website](https://szu-opc-camp.github.io/index.html).</strong>
- [05/2026] I was invited to serve as a technical program committee member for IEEE GlobeCom 2026 SAC - SSC (2026 IEEE Global Communications Conference: Selected Areas in Communications: Satellite and Space Communications).
- [04/2026] We are organizating a workshop on IEEE GLOBECOM 2026 ([AI Flow: Towards Ubiquitous Intelligencein the Era of Large Foundation Models](https://teleai-ai-flow.github.io/globecom-2026-workshop/)). Welcome to submit your papers to this workshop！
- [03/2026] One of our papers, "*From Raw Data to Shared 3D Semantics: Task-Oriented Communication for Multi-Robot Collaboration*," has been accepted by ICMLCN 2026. Congrats to Ruibo! [Paper](https://arxiv.org/pdf/2602.08624).
- [03/2026] I was invited to serve on the technical program committee for IEEE GlobeCom 2026 CRAEN (2026 IEEE Global Communications Conference: Cognitive Radio and AI-Enabled Network).
- [01/2026] I joined Shenzhen University as an Assistant Professor, starting from Jan. 01, 2026.
- [01/2026] I was invited to serve as a technical program committee member for VTC-Spring 2026 (IoT, M2M, Sensor Networks, and Ad-Hoc Networking Section).
- [12/2025] I was invited to serve as a technical program committee member for INFOCOM 2026 ICCN (International Workshop on Intelligent Cloud Computing and Networking).
- [11/2025] One of our papers, "*WirelessAgent: Large language model agents for intelligent wireless networks*," has been accepted by China Communications 2025. [Paper](https://arxiv.org/pdf/2505.01074), [Code](https://github.com/jwentong/WirelessAgent_R1), [Canvas](https://poe.com/WirelessAgent-EN02), and [Video](https://youtu.be/4fqADkT_XMc)
- [10/2025] One of our papers, "*Neural Representation for Wireless Radiation Field Reconstruction: A 3D Gaussian Splatting Approach*," has been accepted by IEEE Transactions on Wireless Communications 2025. Congrats to Chaozheng! [Paper](https://arxiv.org/pdf/2412.04832) and [Code](https://github.com/wenchaozheng/WRF-GS)
- [09/2025] We are going to hold the 3rd 6G wireless summit in Hong Kong on Sept. 11-12, titled "[IEEE Hong Kong 6G Wireless Summit (IEEE HK6GWS 2025)](https://hk6gws2025.ieee-hk6gws.org/)". Welcome!
- [08/2025] I was invited to serve as a reviewer for the SPCOM area of ICSSP 2026.
- [07/2025] I was invited to serve as the technical program committee member for WCNC 2025 (Machine Learning and Optimization for Wireless Systems Track).
- [05/2025] One of our papers, "*Intelligent Channel Allocation for IEEE 802.11be Multi-Link Operation: When MAB Meets LLM*," has been accepted by JSAC 2025. Congrats to Shumin! [Paper](https://www.arxiv.org/abs/2506.04594), [Code](https://github.com/Lianshumin576/MLOandMCTS)
- [03/2025] I was invited to serve as the technical program committee member for Globecom 2025 (CRAEN Track).
- [02/2025] We have launched our group's Name ([iComAI Lab: The Integrated Communications and AI Lab](https://eejzhang.people.ust.hk/)) and Logo [iComAI Lab](https://github.com/jwentong/jwentong.github.io/blob/master/assets/images/Lab_Logo.pdf)!
- [12/2024] One of our papers, "*Dynamic Channel Allocation via Bandit Learning for WiFi 7 Networks With Multi-Link Operation*," has been accepted by WCNC 2025. Congrats to Shumin!
- [12/2024] One of our papers, "*WRF-GS: Wireless Radiation Field Reconstruction with 3D Gaussian Splatting*," has been accepted by INFOCOM 2025. Congrats to Chaozheng! [Paper](https://arxiv.org/pdf/2412.04832) and [Code](https://github.com/wenchaozheng/WRF-GS)
- [10/2024] I was invited to serve as a technical program committee member for WCNC 2025 (Track 3: Resource Allocation and Machine Learning).
- [10/2024] One of our papers, "*LLM-Slice: Dedicated Wireless Network Slicing for Large Language Models*," has been accepted by SenSys 2024. Congrats to Boyi! [Paper](https://arxiv.org/pdf/2410.18499)
- [09/2024] We successfully held the 2nd 6G wireless summit in the Sheraton Hong Kong Hotel & Towers, on Sept. 11-12. For more details, please see the conference [Website](https://hk6gws2024.ieee-hk6gws.org/) and [Image Gallery](https://6g-aoe.hkust.edu.hk/newsevents/).
- [08/2024] One of our papers, "*A Federated Online Restless Bandit Framework for Cooperative Resource Allocation*," has been accepted by the IEEE Transactions on Mobile Computing. [Paper](https://arxiv.org/pdf/2406.07992)
- [08/2024] One of our papers, "*Online Resource Allocation for User Experience Improvement in Heterogeneous MEC Systems*," has been accepted by Globecom 2024. Congrats to Weiya! 
- [06/2024] One of our papers, "*WirelessLLM: Empowering Large Language Models Towards Wireless Intelligence*," has been accepted by the Journal of Communications and Information Networks. [Paper](https://arxiv.org/pdf/2405.17053)
- [05/2024] One of our papers, "*Data-Driven Online Resource Allocation for User Experience Improvement in Mobile Edge Clouds*," has been accepted by the IEEE Transactions on Wireless Communications. [Paper](https://arxiv.org/pdf/2405.17053)
- [04/2024] I was invited to serve as a technical program committee member for Globecom 2024 (Cognitive Radio and AI-Enabled Network Symposium).
- [03/2024] One of our papers titled "*From Learning to Analytics: Improving Model Efficacy with Goal-Directed Client Selection*" has been accepted by the IEEE Transactions on Mobile Computing. [Paper](https://arxiv.org/pdf/2404.04482)
- [03/2024] We are going to hold the 2nd 6G wireless summit in Hong Kong on Sept. 11-12, titled "[IEEE Hong Kong 6G Wireless Summit (IEEE HK6GWS 2024)](https://hk6gws2024.ieee-hk6gws.org/)". Welcome!
- [02/2024] I was invited to serve as a technical program committee member for ICC 2024 WS06 (Task-Oriented and Generative Communications for 6G).
- [01/2024] I was invited to serve as a technical program committee member for WCNC 2024 WS-15 (Model-Driven Deep Learning for 6G).
- [09/2023] We successfully held the 6G wireless summit in the Hong Kong Shangri-La Hotel on Sept. 13-14. More details please see "[IEEE Hong Kong 6G Wireless Summit (IEEE HK6GWS 2023)](https://hk6gws2023.ieee-hk6gws.org/)".
- [07/2023] One of our papers titled "*Geo-perturbation for task allocation in 3D mobile crowdsourcing: an A3C-based Approach*" has been accepted by the IEEE Internet of Things Journal.
- [04/2023] I received the Reviewer Certificate from IET Communications for my review contributions to the journal. [PDF](https://github.com/jwentong/jwentong.github.io/tree/master/assets/documents/CMU2 Reviewer Certificate 2022.pdf)
- [03/2023] I was invited to serve as a technical program committee member for Globecom 2023 CRAEN (Cognitive Radio and AI-Enabled Networks Symposium).
- [03/2023] We published an article in the WeChat public account about ChatGPT meets Wireless. [Article](https://mp.weixin.qq.com/s/cA4UcqhLKBGJBLdsbt2GWA), [Slide](https://github.com/jwentong/jwentong.github.io/tree/master/assets/documents/ChatGPT_Wireless_FinalVerision.pdf)
- [02/2023] One of our papers titled "*Model-based Thompson sampling for frequency and rate selection in underwater acoustic communications*" has been accepted by IEEE Transactions on Wireless Communications.
- [09/2022] We successfully held a conference workshop with Huawei on Sept. 15-16  titled "[Huawei-HKUST Joint Workshop on Theory for Future Wireless](https://wireless-workshop-2022.hkust.edu.hk/)". 
- [09/2022] I established a new homepage powered by *Github Page* based on the theme of [mmistakes/minimal-mistakes](https://github.com/mmistakes/minimal-mistakes).
- [06/2022] I received the Ph.D. from Xiamen University, supervised by Prof. Liqun Fu and Zhu Han. [Thesis](https://github.com/jwentong/jwentong.github.io/tree/master/assets/documents/10384_081001_23320180155680_LW_童景文.pdf)
- [03/2022] I received a Postdoctoral Fellowship in the Department of ECE from the Hong Kong University of Science and Technology, supervised by Prof. Jun Zhang. 

</div>

---
### Teaching and AI Education

I teach undergraduate courses at Shenzhen University and explore how AI agents can support course preparation, interactive learning, and hands-on practice.

- **Modern Switching Principles (现代交换原理), Fall 2026.** Learn digital switching networks and call control through programming experiments. Course labs cover [switching fundamentals](https://github.com/jwentong/modern-switching-experiment-01), [digital switching and bidirectional speech paths](https://github.com/jwentong/Experimenet02-DSNetwork-Bidirectional-Speech), and [user events, number analysis, and call control](https://github.com/jwentong/Experience03-Event-Analysis-Control).
- **Wireless Communication Technology (无线通信技术), Spring 2026.** Undergraduate teaching in wireless communication principles with practical coursework and project-based learning.
- **[AgenticClassPilot — AI Education Platform](https://agenticclasspilot.com/).** AI-assisted course preparation and learning, connecting course materials, lesson design, interactive teaching resources, exercises, and student agents. [Visit AgenticClassPilot](https://agenticclasspilot.com/).
- **[WirelessAgent — Wireless Communications AI Assistant](https://wirelessagent.plus/).** Explore communication concepts, work through exercises, search standards with source references, and discover recent research papers. [Try WirelessAgent](https://wirelessagent.plus/).

---
### Selected Publications

For the complete publication list, please visit [Publications]({{ '/honor/' | relative_url }}).

#### 3D Radio Map Construction

{: .text-justify}
1.  C. Wen, J. Tong, Z. Lin, C. Bian, and J. Zhang, "Bridging Visual and Wireless Sensing via a Unified Radiation Field for 3D Radio Map Construction," npj Wireless Technology, vol. 2, article 59, 2026. [Paper](https://www.nature.com/articles/s44459-026-00067-6).
1.  S. Wang, H. He, C. Wen, J. Tong, X. Li, X. Li, J. Zhang, and S. Jin, "XFreq-GS: Cross-Frequency Wireless Radiation Field Reconstruction with 3D Gaussian Splatting," IEEE Global Communications Conference (GLOBECOM), 2026. [Paper](https://arxiv.org/abs/2605.11432).
1.  C. Wen, J. Tong, Y. Hu, Z. Lin, and J. Zhang. "Neural Representation for Wireless Radiation Field Reconstruction: A 3D Gaussian Splatting Approach", IEEE Transactions on Wireless Communications, Oct. 2025. [Paper](https://arxiv.org/pdf/2412.04832), [Code](https://github.com/wenchaozheng/WRF-GSplus)
1.  C. Wen, J. Tong, Y. Hu, Z. Lin, and J. Zhang. "WRF-GS: Wireless Radiation Field Reconstruction with 3D Gaussian Splatting", IEEE International Conference on Computer Communications (INFOCOM), London, UK, 2025. [Paper](https://arxiv.org/pdf/2412.04832), [Code](https://github.com/wenchaozheng/WRF-GSplus)

#### Large Language Model-based Agent

{: .text-justify}
1.  J. Tan, F. Liu, J. Tong, S. Zhang, J. Zhang, and W. S. Wong, "Wireless Personal Agent: Extending Wireless Intelligence from Networks to Terminals," IEEE Wireless Communications, accepted, 2026. [Paper](https://arxiv.org/abs/2606.23255).
1.  F. Liu, E. Zhu, J. Tan, J. Tong, T. Wang, and S. Zhang, "An LLM-Agent-Based Framework for Age of Information Optimization in Heterogeneous Multiple Access Networks," IEEE Open Journal of the Communications Society, 2026. [Paper](https://ieeexplore.ieee.org/document/11627917).
1.  T. Wang, L. You, J. Tong, C. Zhao, and S. Zhang, "Agentic Peer-to-Peer Networks: From Content Distribution to Capability and Action Sharing," IEEE Communications Magazine, early access, pp. 1–7, Oct. 2026. [Paper](https://arxiv.org/abs/2603.03753).
1.  J. Tong, W. Guo, J. Shao, Q. Wu, Z. Li, Z. Lin, and J. Zhang, "WirelessAgent: Large Language Model Agents for Intelligent Wireless Networks," China Communications, vol. 23, no. 3, pp. 265–285, 2026. [Paper](https://arxiv.org/abs/2505.01074), [Code](https://github.com/jwentong/WirelessAgent_R1), [Platform](https://wirelessagent.plus/), and [Video](https://youtu.be/4fqADkT_XMc).
1.  E. Zhu, J. Tan, F. Liu, J. Tong, T. Wang, and S. Zhang, "LLM-Agent-Based Energy-Neutral Random Access for Low-Altitude UAV Localization," IEEE Sensor Array and Multichannel Signal Processing Workshop (SAM), pp. 1–5, 2026. [Paper](https://doi.org/10.1109/SAM68950.2026.11687959).
1.  J. Tong, F. Liu, L. Xv, S. Lu, K. Li, Y. Zhang, Y. Song, Z. Xue, and J. Zhang, "WirelessBench: A Tolerance-Aware LLM Agent Benchmark for Wireless Network Intelligence," arXiv:2603.21251, 2026. [Paper](https://arxiv.org/abs/2603.21251).
1.  J. Tong, Z. Li, F. Liu, W. Guo, and J. Zhang, "WirelessAgent++: Automated Agentic Workflow Design and Benchmarking for Wireless Networks," arXiv:2603.00501, 2026. [Paper](https://arxiv.org/abs/2603.00501).
1.  J. Shao, J. Tong, Q. Wu, W. Guo, Z. Li, Z. Lin, and J. Zhang, "WirelessLLM: Empowering Large Language Models Towards Wireless Intelligence" in Journal of Communications and Information Networks, 2024. [Paper](https://arxiv.org/pdf/2405.17053) <strong style="color: #c62828;">JCIN Best Paper Award (Oct. 2026)</strong>
1.   B. Liu, J. Tong, and J. Zhang. LLM-Slice: Dedicated 5G Wireless Network Slicing for Large Language Models, ACM Conference on Embedded Networked Sensor Systems (SenSys), Hangzhou, China, 2024.

#### Sequential Decision-Making and Resource Allocation

{: .text-justify}
1.  S. Lian, J. Tong, J. Zhang, and L. Fu, "Intelligent Channel Allocation for IEEE 802.11be Multi-Link Operation: When MAB Meets LLM" in IEEE Journal on Selected Areas in Communications, May 2025. [Paper](https://www.arxiv.org/abs/2506.04594), [Code](https://github.com/Lianshumin576/MLOandMCTS)
1.  J. Tong, X. Li, L. Fu, J. Zhang, and K. Letaief, "A Federated Online Restless Bandit Framework for Cooperative Resource Allocation" in IEEE Transactions on Mobile Computing, doi: 10.1109/TMC.2024.3453250, 2024. [Paper](https://arxiv.org/pdf/2406.07992)
1.  L. Fu, J. Tong, T. Lin, and J. Zhang,  "Data-Driven Online Resource Allocation for User Experience Improvement in Mobile Edge Clouds," in IEEE Transactions on Wireless Communications, doi: 10.1109/TWC.2024.3403996, 2024. [Paper](https://arxiv.org/pdf/2405.17053)
1.  J. Tong, Z. Chen, L. Fu, J. Zhang, and Z. Han,  "From Learning to Analytics: Improving Model Efficacy With Goal-Directed Client Selection," in IEEE Transactions on Mobile Computing, doi: 10.1109/TMC.2024.3383038, 2024. [Paper](https://arxiv.org/pdf/2404.04482)
1.  J. Tong, L. Fu, Y. Wang, and Z. Han, "Model-Based Thompson Sampling for Frequency and Rate Selection in Underwater Acoustic Communications," in IEEE Transactions on Wireless Communications, vol. 22, no. 10, pp. 6946-6961, Oct. 2023. [Paper](https://ieeexplore.ieee.org/document/10061446)
1.  J. Tong, L. Fu, and Z. Han, "Age-of-Information Oriented Scheduling for Multi-Channel IoT Systems with Correlated Sources," in IEEE Transactions on Wireless Communications, vol. 21, no. 11, pp. 9775-9790, Nov. 2022. [Paper](https://ieeexplore.ieee.org/document/9791123)
1.  J. Tong, H. Zhang, L. Fu, A. Leshem, and Z. Han, "Two-Stage Resource Allocation in Reconfigurable Intelligent Surface Assisted Hybrid Networks via Multi-player Bandits," in IEEE Transactions on Communications, vol. 70, no. 5, pp. 3526-3541, May 2022. [Paper](https://arxiv.org/abs/2406.05780)
1.  J. Tong, L. Fu, and Z. Han, "Throughput Enhancement of Full-Duplex CSMA Networks Using Multiplayer Bandits," in IEEE Internet of Things Journal, vol. 8, no. 15, pp. 11807-11821, 1 Aug. 2021. [Paper](https://github.com/jwentong/jwentong.github.io/tree/master/assets/documents/2021_Throughput_IoT01.pdf)
1.   W. Ni, J. Tong, and L. Fu, "Online Resource Allocation for User Experience Improvement in Heterogeneous MEC Systems" GC 2024 - IEEE Global Communications Conference (GLOBECOM), Cape Town, South Africa, 2024.
1.   Z. Chen, J. Tong, L. Fu, and Z. Han, "Over-the-Air Computing Aided Federated Learning and Analytics via Belief Propagation Based Stochastic Bandits," ICC 2022 - IEEE International Conference on Communications (ICC), 2022, pp. 2804-2809, doi: 10.1109/ICC45855.2022.9839106.
1.   J. Tong, S. Lai, L. Fu, and Z. Han, "Optimal Frequency and Rate Selection Using Unimodal Objective Based Thompson Sampling Algorithm," ICC 2020 - IEEE International Conference on Communications (ICC), 2020, pp. 1-7, doi: 10.1109/ICC40277.2020.9148988.
1.   J. Tong, L. Fu, and Z. Han, "Throughput Enhancement of Full-Duplex CSMA Networks via Adversarial Multi-Player Multi-Armed Bandit," GC 2019 - IEEE Global Communications Conference (GLOBECOM), 2019, pp. 1-6, doi: 10.1109/GLOBECOM38437.2019.9013810.

