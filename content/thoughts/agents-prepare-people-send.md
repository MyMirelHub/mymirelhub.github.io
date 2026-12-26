---
title: "Let the agent prepare, and let a person press send"
description: "I use AI agents for a lot of my customer work. They read, remember and draft, and none of them get to talk to a customer."
date: 2026-12-24
weight: 5
home: true
---

A lot of looking after customers is remembering things. What did we promise on the last call, who has left the company, which bug were they waiting for, when is the renewal. It's spread over tickets, notes, recordings and chat, and before a busy day of meetings it's the first thing you skip.

So that's where I use agents. I built one that goes through support tickets, account notes and meeting history and puts together one picture of how an account is doing. I'm working on another that looks into a support ticket before I do. It reads the history, checks the code and leaves me a note with an answer, where it got it from and a draft reply. It's not glamorous work and it's exactly what I want a machine to do, because it never gets bored of reading old notes and I do.

## Where I stop it

It doesn't write to customers. It can draft something, and then a person reads it, changes it and sends it, with their own name on it. People can tell when nobody has read the message they've just received, and somebody with a broken system deserves better than that.

The other thing I'm careful with is scores. An agent will happily tell you that an account is 82 out of 100, and it looks so official that you stop asking where it came from. A wrong number that people act on is worse than no number at all, so I treat it as a reason to go and look.

I also want it to say what it couldn't see or couldn't confirm. If it had no access to the tickets that day, "no problems found" is a very misleading sentence.

{{< fig-agents >}}

## What it's good for

What I get back is time, and I'd like to spend it on the bits that need a person, like the difficult call, the relationship, or working out what somebody is really asking for. If I used that time to send three times as many emails, I think I'd have missed the point.

It also helps with the main job. I spend my days with teams who are putting agents into production, and they worry about the same things. What happens when it stops halfway, who approved this, how do we know what it did. I have to answer the same questions about my own, so at least we can compare notes.

If you want to see the idea running, I built a [public demo](https://github.com/diagrid-labs/diagrid-agent-factory) of it for code. One agent writes a fix and another reviews it, and then the whole thing stops and waits for a person to approve before a pull request opens. It can wait a whole day, and nothing goes out in the meantime.
