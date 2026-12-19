---
layout: archive
lang: en
translation_url: /zh/monitor/
author_profile: true
title: Website Monitor
permalink: /monitor/
analytics: false
---

## Website Monitor

Website traffic, content updates, and service health are available to the site administrator after signing in.

{% if site.monitor_url and site.monitor_url != '' %}
[Open the private dashboard]({{ site.monitor_url }}){: .btn .btn--primary}
{% else %}
The monitoring service is not connected yet.
{% endif %}

### Visitor Privacy

When monitoring is enabled, this website records page paths, visit times, referring domains, country codes, browser and device categories, and anonymous browser identifiers. It also records page-load timing and limited technical error information. Full IP addresses, URL query parameters, form contents, and error messages are not stored in the monitoring database.

Visit records are retained for 180 days and service logs for 90 days. Browser Do Not Track and Global Privacy Control preferences disable collection. You can also block the collection script or disable browser storage to opt out. Blocking collection does not prevent access to the website.
