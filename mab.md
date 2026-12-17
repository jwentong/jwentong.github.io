---
layout: archive
author_profile: true
title: Group
permalink: /mab/
---

## Group

Our group at Shenzhen University studies learning and decision-making for intelligent wireless networks. Our research brings together multi-armed bandits, LLM-based agents, and 3D Gaussian splatting for wireless environment modeling.

We are interested in how wireless systems can learn from limited observations, use domain knowledge and computational tools, and adapt their decisions to changing environments and user needs. Our work connects online resource allocation, agent-based network intelligence, and spatial models of radio propagation. Together, these directions link the information a network observes with the decisions it makes.

Our projects span network-side resource management and terminal-side personalized services. Representative applications include WiFi 7 multi-link channel allocation, cooperative resource allocation, wireless agent evaluation, and radio map reconstruction. We share representative papers, available research code, and the WirelessAgent platform below.

### Group News

- **2026 intake** — Welcome to **Yanchao Huang** and **Fei Liu**, who joined our group as master's students in 2026! We look forward to exploring wireless communications and AI together.

---

### Students

- **Yanchao Huang**<br>
  Master's student, enrolled in 2026.<br>
  B.S., Shenzhen University.

- **Fei Liu**<br>
  Master's student, enrolled in 2026.<br>
  B.S., South-Central Minzu University.

---

### Research

#### Multi-Armed Bandits for Wireless Decision-Making

Multi-armed bandits (MABs) provide a framework for learning to make sequential decisions from limited feedback. At each step, a learner selects an action and observes its outcome, while the outcomes of unselected actions are generally unavailable. The learner balances exploring uncertain actions with exploiting actions that have performed well. Two important objectives are limiting the cumulative loss from suboptimal decisions and identifying a good action with a limited number of observations.

Wireless systems provide a natural setting for these questions. A device may need to select a channel, choose a transmission rate, or allocate resources without knowing every link's current quality. Measurements and trial transmissions consume time and resources, and the underlying conditions can change as users move or traffic varies. These constraints motivate algorithms that learn efficiently while making useful operational decisions.

Our work studies cooperative resource allocation with restless bandits, frequency and rate selection in underwater acoustic communications, and channel allocation in WiFi 7 multi-link networks. We also investigate how LLM guidance can support bandit-based search, combining domain knowledge with learning from network observations. This connects statistical exploration with structured search over large sets of possible network configurations.

**Representative work**

- [A Federated Online Restless Bandit Framework for Cooperative Resource Allocation](https://arxiv.org/abs/2406.07992).
- [Intelligent Channel Allocation for IEEE 802.11be Multi-Link Operation — When MAB Meets LLM](https://arxiv.org/abs/2506.04594). [Code](https://github.com/Lianshumin576/MLOandMCTS).
- [Model-Based Thompson Sampling for Frequency and Rate Selection in Underwater Acoustic Communications](https://ieeexplore.ieee.org/document/10061446).

#### LLM Agents for Wireless Networks

LLM-based agents combine language understanding and reasoning with access to tools, domain knowledge, and feedback from their environment. For wireless networks, an agent may interpret a user's request, retrieve relevant technical information, formulate a sequence of steps, and use computational tools to obtain observations or evaluate candidate decisions. The quality of the complete workflow matters because an error in task interpretation or tool use can affect subsequent decisions.

Our research addresses the foundations, construction, and evaluation of these systems. WirelessLLM discusses knowledge alignment, knowledge fusion, and knowledge evolution as principles for adapting LLMs to wireless tasks. WirelessAgent develops the use of LLM-based agents and domain-specific workflows for wireless networks. WirelessAgent++ further explores automated workflow design, reducing reliance on manually selected prompts and fixed sequences of operations.

Evaluation is another focus. WirelessBench examines wireless agents across domain knowledge reasoning, tool-assisted resource allocation, and multi-step decisions. Its tolerance-aware evaluation accounts for the meaning of numerical errors and the engineering constraints of a task. This helps connect benchmark performance with the requirements of wireless applications.

We also study personalized intelligence on user terminals. Wireless Personal Agent explores how observations of terminal-side behavior and user preferences can inform resource management. This direction connects longer-term learning about a user's needs with the resource decisions made during everyday network use.

**Representative work**

- [WirelessLLM — Empowering Large Language Models Towards Wireless Intelligence](https://arxiv.org/abs/2405.17053).
- [WirelessAgent — Large Language Model Agents for Intelligent Wireless Networks](https://arxiv.org/abs/2505.01074). [Code](https://github.com/jwentong/WirelessAgent_R1).
- [WirelessAgent++ — Automated Agentic Workflow Design and Benchmarking for Wireless Networks](https://arxiv.org/abs/2603.00501).
- [WirelessBench — A Tolerance-Aware LLM Agent Benchmark for Wireless Network Intelligence](https://arxiv.org/abs/2603.21251).
- [Wireless Personal Agent — Extending Wireless Intelligence from Networks to Terminals](https://arxiv.org/abs/2606.23255).

Explore [WirelessAgent](https://wirelessagent.plus/), our wireless communications AI assistant for learning communication concepts, working through exercises, searching standards, and discovering research papers.

#### 3D Gaussian Splatting for Radio Maps

Radio maps describe how wireless signals vary across an environment and support channel characterization, network planning, and environment-aware communications. Building these maps from dense measurements can be expensive, especially when the transmitter or receiver location changes or several frequency bands need to be considered. We study representations that learn spatial structure from available observations and predict radio characteristics at additional locations.

Our work uses 3D Gaussian splatting (3D-GS) to represent wireless radiation fields through spatial Gaussian primitives and learned models of signal propagation. WRF-GS investigates reconstructing these fields from wireless measurements and synthesizing spatial spectra at new locations. The aim is to capture useful propagation structure while making field reconstruction and subsequent queries efficient.

We extend this direction in two ways. Our work on unified visual and wireless sensing investigates how observations from both modalities can contribute to a shared representation for 3D radio map construction. XFreq-GS studies cross-frequency field reconstruction, connecting shared scene structure with frequency-dependent radio characteristics. These studies address how a learned representation can remain useful across locations, sensing modalities, and frequency bands.

**Representative work**

- [WRF-GS — Wireless Radiation Field Reconstruction with 3D Gaussian Splatting](https://arxiv.org/abs/2412.04832). [Code](https://github.com/wenchaozheng/WRF-GSplus).
- [Bridging Visual and Wireless Sensing via a Unified Radiation Field for 3D Radio Map Construction](https://www.nature.com/articles/s44459-026-00067-6).
- [XFreq-GS — Cross-Frequency Wireless Radiation Field Reconstruction with 3D Gaussian Splatting](https://arxiv.org/abs/2605.11432).
