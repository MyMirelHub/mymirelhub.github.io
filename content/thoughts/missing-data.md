---
title: "Missing data isn't evidence"
description: "A gap in a graph means you don't know what happened. It doesn't mean there was an outage."
date: 2026-12-24
weight: 11
---

There's a gap in the metrics for four days. The easy story is that something went down and nobody noticed. The boring story is that someone switched the environment off. The graph looks the same either way.

Incidents make people want a cause, quickly, and the first neat explanation tends to stick. Once "root cause" is written in a message, it gets repeated as fact, and then you spend a week defending something you guessed.

## What I try to do

- Say what the data shows, and stop there.
- Keep guesses separate and call them guesses. "This is a lead" is a perfectly good update.
- Remember that one healthy snapshot doesn't mean it has been stable since.
- Ask the person who was there. It's often the fastest check you have.

Sometimes there's no magic bullet, just a few small things that lined up. "We don't know yet" is uncomfortable to write, but people trust you more for it than for a confident answer you take back on Friday.
