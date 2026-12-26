---
title: "Pick one thing to do your tracing"
description: "Monitoring agents that work everything out by themselves are lovely until two of them look at the same app. I'd rather have one boring pipeline."
date: 2026-12-24
weight: 10
---

I've spent a lot of time getting traces out of Dapr and into whatever monitoring tool a team already pays for, first Dynatrace and later Elastic, and I keep ending up with the same advice, which is to let one thing do the tracing and make sure you know which one it is.

Most of the big monitoring tools have an agent you install once, and it finds your apps and starts drawing pictures of them without anybody touching the code. I understand why people love that. For an ordinary app it can save you weeks.

It gets messy when the app already describes itself. Dapr runs as a small helper next to your app, called a sidecar, and it already knows which calls it made and how long they took, and it can send all of that out in OpenTelemetry, which is the open standard most tools now understand. If an agent is also watching that sidecar from the outside and working out what it thinks is happening, you have two witnesses, and one of them is guessing. It may even work, but I couldn't tell you exactly what you'll get, and I don't like recommending something I can't explain.

## What I'd do instead

I'd send everything to an OpenTelemetry collector, and let the collector pass it on to the tool. The app's job is to say what happened, and the collector's job is to get it to the right place. If you change tools next year, you change the collector and leave the apps alone.

{{< fig-trace >}}

You can keep the agent for your own code if you like it, just tell it to leave the sidecar out. That's the setup in the [Dynatrace guide](https://docs.dapr.io/operations/observability/tracing/otel-collector/open-telemetry-collector-dynatrace/) I wrote for the Dapr docs, and it's one line of configuration.

## The gaps are the annoying part

A trace is only useful if it survives the whole trip, and messages are where it tends to get lost. When a message arrived from outside Dapr, or came back from the queue where failed messages go, it often had no trace details on it, and Dapr then recorded nothing at all for that step. The message was delivered and everything worked, but in the trace it had never happened, and neither had anything after it.

[The fix](https://github.com/dapr/dapr/pull/10511) was to start a new trace when there isn't one to continue. A bit later I found that [raw messages](https://github.com/dapr/dapr/pull/11120) lost theirs on the way out too, so that one got fixed as well.

For the record, it still isn't perfect. The sidecar's own logs don't carry the trace number, so you can't jump from a trace to the matching log line, and you're back to comparing timestamps like it's 2009. I'd sooner tell people that at the start than have them find out in the middle of an incident.
