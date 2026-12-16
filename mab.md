---
layout: archive
author_profile: true
title: Group
permalink: /mab/
---

## Group

Our group at Shenzhen University studies learning and decision-making for intelligent wireless networks. Our research brings together multi-armed bandits, LLM-based agents, and 3D Gaussian splatting for wireless environment modeling.

### Group News

- **2026 intake** — Welcome to our new master's students, **黄彦超** and **刘菲**! We look forward to exploring wireless communications and AI together.

---

### Students

| Name | Program | Undergraduate University |
| --- | --- | --- |
| 黄彦超 | Master's student, 2026 intake | 深圳大学 |
| 刘菲 | Master's student, 2026 intake | 中南民族大学 |

---

### Research

#### Multi-Armed Bandits for Wireless Decision-Making

Multi-armed bandits (MABs) provide a framework for learning to make sequential decisions from limited feedback. A learner balances exploring uncertain actions with exploiting actions that have performed well. This framework is useful for wireless systems, where channel conditions and user demands change and evaluating every possible decision can be costly.

Our work studies bandit learning for wireless resource allocation, including cooperative allocation with restless bandits, frequency and rate selection, and channel allocation in WiFi 7 multi-link networks. We also investigate how LLM guidance can support bandit-based search, combining domain knowledge with learning from network observations.

- [A Federated Online Restless Bandit Framework for Cooperative Resource Allocation](https://arxiv.org/abs/2406.07992).
- [Intelligent Channel Allocation for IEEE 802.11be Multi-Link Operation — When MAB Meets LLM](https://arxiv.org/abs/2506.04594). [Code](https://github.com/Lianshumin576/MLOandMCTS).
- [Model-Based Thompson Sampling for Frequency and Rate Selection in Underwater Acoustic Communications](https://ieeexplore.ieee.org/document/10061446).

#### LLM Agents for Wireless Networks

LLM-based agents combine language understanding and reasoning with access to tools, domain knowledge, and feedback from their environment. For wireless networks, this means translating a communication task into a sequence of steps, retrieving relevant information, using computational tools, and checking the resulting decisions.

Our research spans the foundations of wireless intelligence in WirelessLLM, the design of wireless agents in WirelessAgent, and automated workflow design in WirelessAgent++. WirelessBench studies how to evaluate wireless agents across knowledge reasoning, tool use, and multi-step decisions. Wireless Personal Agent extends this research toward personalized terminal-side resource management.

- [WirelessLLM — Empowering Large Language Models Towards Wireless Intelligence](https://arxiv.org/abs/2405.17053).
- [WirelessAgent — Large Language Model Agents for Intelligent Wireless Networks](https://arxiv.org/abs/2505.01074). [Code](https://github.com/jwentong/WirelessAgent_R1).
- [WirelessAgent++ — Automated Agentic Workflow Design and Benchmarking for Wireless Networks](https://arxiv.org/abs/2603.00501).
- [WirelessBench — A Tolerance-Aware LLM Agent Benchmark for Wireless Network Intelligence](https://arxiv.org/abs/2603.21251).
- [Wireless Personal Agent — Extending Wireless Intelligence from Networks to Terminals](https://arxiv.org/abs/2606.23255).

Explore [WirelessAgent](https://wirelessagent.plus/), our wireless communications AI assistant for learning communication concepts, working through exercises, searching standards, and discovering research papers.

#### 3D Gaussian Splatting for Radio Maps

Radio maps describe how wireless signals vary across an environment and support channel characterization, network planning, and environment-aware communications. We study how 3D Gaussian splatting (3D-GS) can represent wireless radiation fields using spatial Gaussian primitives and learned models of signal propagation.

Starting from WRF-GS, our work investigates reconstructing wireless radiation fields from measurements and synthesizing spatial spectra at new locations. We further explore unified visual and wireless sensing for 3D radio map construction, as well as cross-frequency reconstruction through XFreq-GS. These directions aim to make wireless environment modeling more efficient and useful across locations, sensing modalities, and frequency bands.

- [WRF-GS — Wireless Radiation Field Reconstruction with 3D Gaussian Splatting](https://arxiv.org/abs/2412.04832). [Code](https://github.com/wenchaozheng/WRF-GSplus).
- [Bridging Visual and Wireless Sensing via a Unified Radiation Field for 3D Radio Map Construction](https://www.nature.com/articles/s44459-026-00067-6).
- [XFreq-GS — Cross-Frequency Wireless Radiation Field Reconstruction with 3D Gaussian Splatting](https://arxiv.org/abs/2605.11432).
