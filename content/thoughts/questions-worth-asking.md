---
title: "Only ask a customer questions that could change your next step"
description: "Asking for more logs feels like progress. Before I send a question, I check what I'd do with the answer."
date: 2026-12-24
weight: 10
---

When you're stuck on a support case, it's tempting to ask for things. Another log bundle, the version again, a config file. It feels like progress, and it buys you a day.

The person on the other end is usually having a bad week already. Every question costs them time, and often a favour from another team, because the person talking to you may not be the one with access to the server. So before I send a question, I ask myself what I'd do differently depending on the answer. If the answer is "nothing", I leave it out.

## Two versions of the same message

This is the kind of message I try not to send:

> Could you share your logs, your configuration, the version you're running and your deployment files?

Four people might have to get involved to answer that, and I haven't told them why. This is closer to what I aim for:

> You mentioned it started after last week's upgrade. We ran the same version here with your settings and it works, until we restart the message broker. Does yours restart overnight? If it does, I think I know what this is.

They can answer that from memory. They can also see that somebody has been working on it, which matters when you've been waiting. And both answers are useful to me. "Yes" means I probably have it, and "no" rules out the thing I was about to spend tomorrow on.

## Getting to the second one

Most of it is homework. I go back through what they've already told us, because the version number is often in the first email or somebody said it on a call. There's not much worse than being asked for something you've sent twice.

Then I try to make it break on my side. Even when I fail, I can say what I tried, and people will often spot the difference straight away: "ah, we don't use that setting".

And I say why I'm asking. If somebody knows what I'm trying to rule out, they might tell me about the thing I didn't know to ask for, like the change another team made on the same day.

I do still ask for logs. Sometimes you need them, and then I try to say which ones and from what time, so nobody has to send me four gigabytes of a quiet Sunday.
