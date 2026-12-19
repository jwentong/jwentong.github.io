---
layout: archive
author_profile: true
lang: zh-CN
translation_url: /monitor/
title: 网站监测
permalink: /zh/monitor/
description: 私有监测看板入口及访客隐私说明。
analytics: false
---
## 网站监测

网站访问统计、内容更新和运行状态仅供站点管理员登录后查看。

{% if site.monitor_url and site.monitor_url != '' %}
[打开私有监测看板]({{ site.monitor_url }}){: .btn .btn--primary}
{% else %}
监测服务尚未连接。
{% endif %}

### 访客隐私

启用监测后，本站记录页面路径、访问时间、来源域名、国家代码、浏览器与设备类别，以及匿名浏览器标识。同时记录页面加载耗时和有限的技术错误信息。监测数据库不保存完整 IP 地址、网址查询参数、表单内容或错误原文。

访问记录保留 180 天，服务日志保留 90 天。浏览器的 Do Not Track 和 Global Privacy Control 设置可禁用采集。你也可以通过拦截采集脚本或禁用浏览器存储来退出统计，退出统计不影响访问本站。
