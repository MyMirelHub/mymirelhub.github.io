---
title: "Missing data isn't evidence"
description: "A gap in a graph can mean an outage, or that somebody switched the thing off. I try to find out which before I write anything down."
date: 2026-12-24
aliases: ["/thoughts/questions-worth-asking.html"]
weight: 11
---

There's a gap in the metrics for four days. The easy story is that something went down and nobody noticed. The boring story is that someone switched the environment off. The graph looks the same either way.

During an incident everybody wants a cause, and the first neat explanation tends to stick. Somebody writes "root cause" in a message, it gets copied into the next update, and a week later you're defending something that started as a guess.

## The numbers can be wrong too

It also happens the other way round, where the data is there and it's telling you something untrue.

I once fixed a small bug in Dapr where the part that adds the sidecar to your app logged ["succeeded injection"](https://github.com/dapr/dapr/pull/9268) for apps it had never touched. Nothing had gone wrong, so the code called it a success and counted it in the metrics. Anybody looking at that number would have thought it was doing far more work than it was.

Another one was a command that reported [almost every failure](https://github.com/dapr/cli/pull/1682) as "your runtime is too old". The real error was thrown away. You could easily lose an afternoon upgrading things because of that message, and still have the same problem at the end of it.

So now I ask what had to happen for this line to be printed. Often it's less than the message suggests.

## What I do about it

I try to write down what the data shows and stop there. "No metrics between Monday and Thursday" is a fact. "It was down between Monday and Thursday" is a guess, and I label it as one. Saying "this is a lead, I haven't confirmed it" is a perfectly good update.

Then I look for a second source that doesn't depend on the first. If the metrics stopped, did the logs stop as well? Did anything get written to the database that week? If the database was busy the whole time, the thing was running and it was the monitoring that broke.

And I ask the person who was there. It feels too simple when you have six dashboards open, but "did anyone turn this off on Monday?" has a good chance of being the quickest check you have.

## Asking a question that helps

Asking for things feels like progress when you're stuck. Every question costs somebody time though, and often a favour from another team, so before I send one I ask myself what I'd do differently depending on the answer. If the answer is "nothing", I leave it out.

"Could you share your logs, your configuration and your deployment files?" might take four people to answer, and I haven't told them why. This is closer to what I aim for:

> You mentioned it started after last week's upgrade. We ran the same version here with your settings and it works, until we restart the message broker. Does yours restart overnight? If it does, I think I know what this is.

They can answer that from memory, and both answers are useful to me. "Yes" means I probably have it, and "no" rules out the thing I was about to spend tomorrow on. It also helps to say why I'm asking, because then they might tell me about the thing I didn't know to ask for, like the change another team made on the same day.

## When you still don't know

Sometimes there's no single cause at all, only a few small things that lined up. "We don't know yet" is an uncomfortable thing to write to somebody whose system is broken. I'd still rather send that than a confident answer I have to take back on Friday.
