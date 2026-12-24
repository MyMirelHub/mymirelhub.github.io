---
title: "Alerts worth waking somebody up for"
description: "Two failures a minute can be nothing or a full outage. An alert has to know which before it rings anybody's phone."
date: 2026-12-24
weight: 6
---

The easiest alert to write is "tell me when there's an error", and it's also the one everybody has muted by the second week. Errors happen in healthy systems all the time. The network hiccups, something retries, it works the second time and nobody needed to know.

I set up on-call from scratch in an earlier job, and more recently I wrote a set of [starter alerts](https://diagrid-knowledge-base.help.usepylon.com/articles/6806670297-starter-alerts-for-the-dapr-control-plane) for people running Dapr, so I've had a while to form opinions about this.

## A number needs something to compare it to

Say something is failing twice a minute. If it's being asked to do a hundred things a minute, that's two percent and probably noise. If it's being asked to do two things a minute, everything is failing and you have an outage. It's the same number on the graph, so I nearly always alert on the share that fails and not on the count.

I also like the alert to name the culprit. If you add everything up into one figure, a single broken database disappears behind nine healthy ones, and whoever gets woken up has to start by finding out what you could have told them.

## Silence is confusing

Some measurements don't exist until the thing they measure happens for the first time. So a quiet panel can mean all is well, or that nothing has happened yet, or that you spelled the name wrong, and all three look the same. An alert that says "warn me when this reaches zero" may never fire, because there isn't a zero, there's nothing.

The sneaky failures are the ones where everything looks up. A service can be running and pass its health check while refusing to do any work. Or your scheduled jobs quietly stop while the rest of the app carries on as normal. I'd rather check that the work is getting done than that the process is alive.

## Break it and see

The only way I trust an alert is to cause the problem and watch. When I tested one of mine by removing the leader from a group of three, the count went up to two for about five seconds, because the old leader hadn't disappeared from the numbers yet. Without a short delay on it, that alert would have rung somebody on every ordinary restart, and I wouldn't have guessed that from reading it.

## Who gets the phone call

I'd wake somebody up when everything is affected and it won't fix itself. A disk that's nearly full and will take the service down with it, or a certificate with less than a week left. The same certificate with a month left is a ticket for the morning. Processor and memory use can stay on a dashboard, where they're handy during an incident and not much use as an alarm.

There's a person on the other end of all this, probably asleep. If I wouldn't get out of bed for it myself, I shouldn't be sending it to them.
