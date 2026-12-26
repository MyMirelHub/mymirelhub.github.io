---
title: "An incident that keeps coming back isn't fixed"
description: "If a restart keeps fixing it, something is still broken. Here's one I followed all the way down."
date: 2026-12-24
weight: 13
---

A workaround is a perfectly good thing to have at two in the morning. It becomes a problem when it's still there three months later and everyone has learned to live with it.

The most common one is the restart. Something gets slow or stuck, somebody restarts it, and it's fine again. After the third time it goes in the runbook, and after a year nobody remembers it was ever a question.

## One I liked

A good example is a bug I worked on in Dapr, the open source project, in how it reads messages from Redis.

When an app asks Redis for new messages, it can say how long it's willing to wait. The documentation said three seconds by default. In the code, if you hadn't set anything, that zero was sent along as it was, and to Redis zero means "wait forever".

Most of the time you wouldn't notice. But if the app stopped listening and started again while things were quiet, the old connection was still sitting there waiting, and a new one was opened next to it. One connection leaked each time, for every quiet topic, until there were none left. Restart the whole thing and you'd get a fresh set, so a restart would look like it had fixed it.

[The fix](https://github.com/dapr/components-contrib/pull/4776) was mostly to use the three seconds the docs had promised all along. Finding out why took far longer than changing it. In the end there was a test that recreates the situation with a real Redis, runs out of connections without the change and doesn't with it.

## When I call it fixed

That test is the bit I look for. If it fails without the change and passes with it, I believe we understood the problem. If all we have is that it hasn't happened again for a week, maybe it was a quiet week.

I also want the change to be in the real project if that's where the bug lives. A private patch works until the next upgrade, and then somebody has to remember it exists. And if the docs were part of the confusion, they need fixing as well, or the next person will trust them as I did.

I was an SRE before I started working with customers, and it looks much the same from both sides. The first time something breaks, you want to know how to get it back. The second time, I'd like to stop and ask why it was able to happen again.

It's slower than closing the ticket. But if it's fixed in the open, the next team never has to find out about it.
