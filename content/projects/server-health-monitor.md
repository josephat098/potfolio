---
title: "Automated Server Health Monitor"
slug: "server-health-monitor"
status: "In Development."
category: "Scripting & Automation - Group Project."
techStack: ["Python", "Bash", "Linux", "Telegram API"]
featured: true
thumbnail: "/images/projects/server-health-monitor/thumb.png"
screenshots: []
repository: "https://github.com/josephat098"
liveDemo: ""
startDate: "2026-09"
summary: "A lightweight Linux server monitoring daemon that alerts system administrators via Telegram upon critical resource spikes."
---

## The Problem

Small lab servers and development VPS instances often go down or experience runaway CPU/memory processes undetected until users experience complete outages, especially when expensive enterprise monitoring tools are out of reach.

## The Solution

A lightweight Python and Bash background daemon that polls core server metrics (CPU usage, RAM consumption, disk partition thresholds, and uptime) and dispatches instant alert notifications directly to a private Telegram channel when metrics exceed defined thresholds.

## My Contribution

- Wrote shell script probes to extract real-time Linux metrics from `/proc` and system utility outputs.
- Developed Python daemon script to parse metrics and evaluate warning/critical alarm states.
- Integrated Telegram Bot API with token authorization and message formatting.
- Configured Linux systemd service for automatic reboot recovery and silent background execution.

## Key Challenge & Resolution

**Challenge:** Preventing "alert fatigue" caused by brief, transient spikes in CPU load sending dozens of notifications.

**Resolution:** Implemented an alert debounce threshold requiring high load to persist across three consecutive polling cycles before triggering an alert message.

## Current Progress

- Fully functional and tested on Linux Ubuntu server instances.
- Systemd service unit configured and verified for auto-restart.
- *Built Features:* Metric polling, Telegram bot alert integration, configurable threshold config file.

## Lessons Learned

- Hands-on mastery of Linux system metrics and background process management using systemd.
- Efficient REST API interaction from command-line scripts without heavy third-party framework dependencies.

## What's Next

- Add disk I/O and network bandwidth telemetry.
- Support optional webhook notifications to Discord or Slack.
