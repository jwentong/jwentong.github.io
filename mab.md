---
layout: archive
lang: en
translation_url: /zh/mab/
author_profile: true
title: Group
permalink: /mab/
---

## Group

{: .text-justify}
Our group at Shenzhen University studies learning and decision-making for intelligent wireless networks. Our research brings together multi-armed bandits, LLM-based agents, and 3D Gaussian splatting for wireless environment modeling.

{: .text-justify}
We are interested in how wireless systems can learn from limited observations, use domain knowledge and computational tools, and adapt their decisions to changing environments and user needs. Our work connects online resource allocation, agent-based network intelligence, and spatial models of radio propagation. Together, these directions link the information a network observes with the decisions it makes.

{: .text-justify}
Our projects span network-side resource management and terminal-side personalized services. Representative applications include WiFi 7 multi-link channel allocation, cooperative resource allocation, wireless agent evaluation, and radio map reconstruction. We share representative papers, available research code, and the WirelessAgent platform below.

### Group News

{: .text-justify}
- **2026 intake** — Welcome to **Yanchao Huang** and **Fei Liu**, who joined our group as master's students in 2026! We look forward to exploring wireless communications and AI together.

---

### Graduate Students

- **Yanchao Huang**<br>
  Master's student, enrolled in 2026 (B.S., Shenzhen University).

- **Fei Liu**<br>
  Master's student, enrolled in 2026 (B.S., South-Central Minzu University).

---



### Research

#### 3D Radio Map Construction

{: .text-justify}
Radio maps describe how wireless signals vary across an environment and support channel characterization, network planning, and environment-aware communications. Building these maps from dense measurements can be expensive, especially when the transmitter or receiver location changes or several frequency bands need to be considered.

{: .text-justify}
We study how 3D Gaussian Splatting (3D-GS) and radiance-field-inspired reconstruction can be used to build high-precision 3D radio maps. Our research models the spatial structure of wireless propagation from available measurements, with the goal of predicting radio characteristics at additional locations and supporting efficient wireless environment modeling.

{: .text-justify}
Our work progresses from wireless radiation field reconstruction in WRF-GS to unified visual and wireless sensing for 3D radio map construction. We also investigate cross-frequency reconstruction through XFreq-GS, connecting shared scene structure with frequency-dependent propagation characteristics. These directions support channel characterization, network planning, and vision-wireless integrated sensing.

{: .text-justify}
In WRF-GS, spatial Gaussian primitives and learned propagation models represent the wireless radiation field and support spatial spectrum synthesis at new locations. This connects field reconstruction with efficient queries of wireless environment information.

**Representative work**

{: .text-justify}
- [WRF-GS — Wireless Radiation Field Reconstruction with 3D Gaussian Splatting](https://arxiv.org/abs/2412.04832). [Code](https://github.com/wenchaozheng/WRF-GSplus).
- [Bridging Visual and Wireless Sensing via a Unified Radiation Field for 3D Radio Map Construction](https://www.nature.com/articles/s44459-026-00067-6).
- [XFreq-GS — Cross-Frequency Wireless Radiation Field Reconstruction with 3D Gaussian Splatting](https://arxiv.org/abs/2605.11432).

#### Large Language Model-based Agent

{: .text-justify}
We explore how large language models (LLMs) can support agent workflows that interpret wireless tasks, retrieve domain knowledge, use computational tools, and act on feedback. We are particularly interested in automating decision-making and resource management in wireless networks, including intent-driven network slicing and personalized terminal-side services.

{: .text-justify}
WirelessLLM examines the foundations of adapting LLMs to wireless intelligence, while WirelessAgent develops domain-specific agent workflows. WirelessAgent++ studies automated workflow design, and WirelessBench evaluates knowledge reasoning, tool use, and multi-step decisions with tolerance-aware scoring. Wireless Personal Agent extends this direction toward user preferences and terminal-side resource management. We also study wireless support for LLM services through dedicated network slicing.

{: .text-justify}
We study knowledge alignment, knowledge fusion, and knowledge evolution as principles for adapting LLMs to wireless tasks. The quality of the complete agent workflow matters because errors in task interpretation or tool use can affect subsequent decisions. Tolerance-aware evaluation accounts for numerical errors and task constraints, while terminal-side personalization connects observations of user behavior with longer-term resource preferences.

**Representative work**

{: .text-justify}
- [WirelessLLM — Empowering Large Language Models Towards Wireless Intelligence](https://arxiv.org/abs/2405.17053).
- [WirelessAgent — Large Language Model Agents for Intelligent Wireless Networks](https://arxiv.org/abs/2505.01074). [Code](https://github.com/jwentong/WirelessAgent_R1).
- [WirelessAgent++ — Automated Agentic Workflow Design and Benchmarking for Wireless Networks](https://arxiv.org/abs/2603.00501).
- [WirelessBench — A Tolerance-Aware LLM Agent Benchmark for Wireless Network Intelligence](https://arxiv.org/abs/2603.21251).
- [Wireless Personal Agent — Extending Wireless Intelligence from Networks to Terminals](https://arxiv.org/abs/2606.23255).

{: .text-justify}
Explore [WirelessAgent](https://wirelessagent.plus/), our wireless communications AI assistant for learning communication concepts, working through exercises, searching standards, and discovering research papers.

#### Sequential Decision-Making and Resource Allocation

{: .text-justify}
Multi-armed bandits (MABs) provide a framework for learning to make sequential decisions from limited feedback. At each step, a learner selects an action and observes its outcome, while the outcomes of unselected actions are generally unavailable. Two important objectives are limiting the cumulative loss from suboptimal decisions and identifying a good action with a limited number of observations.

{: .text-justify}
We use Multi-Armed Bandits (MAB) and online learning to study wireless resource allocation when rewards, channel conditions, or user demands are initially unknown or evolve over time. The central challenge is to balance exploration and exploitation while learning from limited feedback and managing the cost of measurements and trial decisions.

{: .text-justify}
Our work covers cooperative allocation with restless bandits, frequency and rate selection in underwater acoustic communications, WiFi 7 multi-link channel allocation, edge resource allocation, and scheduling. We also combine LLM guidance with bandit-based search to explore large configuration spaces. Our goal is to build learning systems that make sequential decisions under uncertainty, explore large action spaces efficiently, and achieve robust performance in real-world applications.

**Representative work**

{: .text-justify}
- [A Federated Online Restless Bandit Framework for Cooperative Resource Allocation](https://arxiv.org/abs/2406.07992).
- [Intelligent Channel Allocation for IEEE 802.11be Multi-Link Operation — When MAB Meets LLM](https://arxiv.org/abs/2506.04594). [Code](https://github.com/Lianshumin576/MLOandMCTS).
- [Model-Based Thompson Sampling for Frequency and Rate Selection in Underwater Acoustic Communications](https://ieeexplore.ieee.org/document/10061446).
