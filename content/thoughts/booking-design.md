---
title: "Pub/sub or a workflow? Designing a booking that has to finish"
description: "A guest has 15 minutes to pay for a room. Here's how I'd design it, what I'd leave to events, and what the choice costs."
date: 2026-12-26
weight: 1
home: true
---

Say a holiday company lets a guest hold a room for 15 minutes while they pay. If they pay, the booking is confirmed. If they don't, the room goes back on sale. The company is made up, but the problem is a common one.

The services already talk to each other through a message broker, so the obvious plan is to carry on like that. I'd keep the broker, and I'd put a workflow in the middle.

## What it has to survive

- The guest never pays, and nobody sends a message to say so.
- The app restarts halfway through the 15 minutes.
- The same message arrives twice, because brokers do that.
- A service we depend on is down for an hour.

## Option one: events all the way

The booking service announces a held room, the payment service announces a payment, and each service reacts to the one before. It's quick to build, and a new service can listen in without anybody else changing anything.

The trouble is the guest who doesn't pay. Pub/sub can tell you a payment arrived, and it has nothing to say about one that didn't. So you add a scheduled job that looks for unpaid bookings, and if that job runs every ten minutes, a room can sit there for ten minutes longer than it should.

Outages are awkward too. Retries have to fit in the time the broker allows for one message. In a demo of this kind of thing, the retry policy wanted 24 seconds and the broker gave up after 10. The message went to the dead letter queue, which is where messages go when nobody could handle them, and it was still there after the other service came back.

## Option two: a workflow owns the booking

A workflow is one function that runs the steps in order and saves the result of each one. If the app crashes, it carries on from the last finished step. The timer is saved as well, so 15 minutes is still 15 minutes after a restart.

{{< fig-booking >}}

With [Dapr](https://docs.dapr.io/developing-applications/building-blocks/workflow/workflow-overview/) in Python, the part that waits is about this long:

```python
try:
    yield ctx.wait_for_external_event("paid", timeout=hold)
except TimeoutError:
    yield ctx.call_activity(release_room, input=booking)
    return "expired"
```

## What I'd pick

I'd use both. The workflow owns everything between "room requested" and "confirmed" or "expired", because one team is responsible for it and all of it has to finish. Events carry the news in and out, so email and reporting can listen without the booking team knowing they exist.

A few decisions matter more than the rest:

- **The booking ID is also the workflow ID.** If the same request arrives twice, the second one finds a workflow already there and doesn't start another.
- **Every step is safe to repeat.** A step that was running during a crash runs again, so holding a room twice has to end up as one held room.
- **Late payments get their own path.** Somebody will pay in minute sixteen. I'd refund them automatically, or confirm the room if it's still free, but I'd ask the business which one before writing any code.
- **Failed workflows raise an alert.** Once the workflow has started, the broker won't send the message again, and nothing lands in the dead letter queue to warn you.

## What it costs

Every step is saved, so you pay in storage and a bit of latency. The team also has to learn a new way of writing code, because the workflow function runs again from the top after a restart, and calls to databases have to live inside the steps.

## When I wouldn't bother

If the job was only "save the booking and tell people", I'd use the [outbox pattern](https://docs.dapr.io/developing-applications/building-blocks/state-management/howto-outbox/), which saves the record and sends the message together, and stop there. For page views or sensor readings I'd stay with plain pub/sub, because there are millions of them and no single one matters much.

The question I'd start with is whether anybody would notice if the last step never happened. Here it's a guest without a room, so I want something keeping track.

There's a shorter version of this argument, with a generator and a dark field, in [Use events to tell people things, and workflows to finish things](events-and-workflows.html).
