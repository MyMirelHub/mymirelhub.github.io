---
title: "The next unit of work is an agent run"
description: "Soon the hard part won't be building an agent. It'll be running a thousand of them and knowing they did the right thing. I think durable execution is where that starts."
date: 2026-12-26
weight: 2
home: true
---

I was talking to a colleague about support agents a few weeks ago, and I said that in two years we could have a thousand of them running at the same time. Then I asked how you'd check that they were all doing a decent job, and neither of us had a proper answer.

I think that's the next big engineering problem. We've got used to thinking in requests, jobs and containers. I think we'll soon be thinking in agent runs, where each one is given a goal, makes some decisions, uses some tools, maybe waits for a person, and finishes or doesn't. Somebody has to start them, keep track of them and clean up after them.

## Why I'd bet on durable execution

An agent run is slow, it costs money at every step, and it can go wrong anywhere. If it dies at step nine of ten, starting again means paying for nine steps twice. It might also decide something different the second time, because models do that.

Durable execution means every finished step is saved, so after a crash the run carries on from where it was. For an agent, the saved step includes what the model decided, so nobody has to ask it again and hope for the same answer.

{{< fig-run >}}

It also makes waiting cheap. If a person has to approve something and they're on holiday until Monday, the run can go to sleep and nothing has to sit in memory until then.

I should say that I work at a company that sells this, so take my enthusiasm with a pinch of salt. I'd still want it if I worked somewhere else.

## Other people are getting there too

Google has [rewritten its SRE book](https://cloud.google.com/blog/products/devops-sre/sre-book-second-edition), ten years after the first one, and AI is one of the reasons it gives. The announcement covers keeping AI infrastructure reliable and using AI to help with incidents. It doesn't mention running agents, and I think that's the part a lot of us are still working out.

Milen Kovachev, a tech lead at Google Cloud, is writing a book called [Event-Driven Agentic Architecture](https://learning.oreilly.com/library/view/event-driven-agentic-architecture/0642572422523/). It's in early release, and the [comments under his announcement](https://www.linkedin.com/posts/milenvk_eventdrivenarchitecture-aiagents-softwarearchitecture-share-7539120071323918336-U4Et/) are worth your time. Three of them stuck with me:

- **A stuck run is quiet.** A failed call gives you an error. A run that stopped between two steps gives you nothing, until somebody asks where their answer went. So I'd put an alert on how long each step has been waiting.
- **A refund can go out twice.** The agent asks for a refund, the reply gets lost, and it tries again. I'd let the agent decide on the refund, and have ordinary code send it with a reference that stops it being paid twice.
- **You can't unsend an email.** Some steps have no undo, so you need a plan for putting things right, and sometimes that plan is a person saying sorry.

None of this is new if you've worked on distributed systems. Somebody in the comments said the classic books still hold up, and I agree. What's different is that one of the services now makes things up occasionally.

## What it doesn't solve

Durable execution will make sure a run finishes. It'll finish a wrong answer just as reliably as a right one, so there are two more things to sort out.

One is accuracy. My best guess today is a mix of people spot checking real runs and monitoring on the results, probably with more AI helping to spot the odd ones. I don't think anybody has this fully worked out, me included, and I suspect the people who do it for a living will end up being called AI architects. It helps a lot if every run leaves a record of what it saw, what it decided and which version of the prompt it was using, because then there's something to check.

The other is security. An agent that can read tickets shouldn't automatically be able to issue refunds. I'd give each one its own identity and only the access it needs, the same as any other service, and be stricter about it, because text it reads can talk it into things.

## Where I'd start

If your agent answers one question and forgets about it, you don't need any of this. A plain call and a retry will do.

Once it takes several steps, spends money or touches something a customer will notice, I'd make the run durable before making the agent any cleverer. Then I'd run ten of them and read what they did, before trying a thousand.
