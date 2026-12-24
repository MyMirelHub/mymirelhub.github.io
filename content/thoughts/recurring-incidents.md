---
title: "An incident that keeps coming back isn't fixed"
description: "A workaround gets you through the night. The fix is the change that means the next team never meets the problem."
date: 2026-12-24
weight: 14
---

A workaround is a perfectly good thing to have at two in the morning. It becomes a problem when it's still there three months later and everyone has learned to live with it.

I spent years as an SRE before I moved to working with customers, and the view is the same from both sides. The second time you see an incident, the interesting question is no longer how to recover. It's why it was possible again.

## What counts as fixed

- The change is in the code, upstream if that's where the bug lives. A private patch is a workaround with better manners.
- There's a test that fails without it, run against the real database or broker. Fakes are useful, but they only misbehave in the ways you thought of.
- The docs say what the thing really does. Plenty of incidents start with someone trusting a default that was documented wrongly.

It's slower than closing the ticket. But I'd rather fix something once in the open than explain it to ten teams, one at a time.
