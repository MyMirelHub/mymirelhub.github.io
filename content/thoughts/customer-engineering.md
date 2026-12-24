---
title: "Customer engineering is platform work with other people's developers"
description: "I spent years building platforms for developers in my own company. Now I help developers in other companies, and it's mostly the same job."
date: 2026-12-24
weight: 2
---

I spent about seven years in platform engineering and SRE. My users were developers in the same company. If the platform was confusing, they found me on Slack and told me.

Now I'm a customer engineer, and most days it feels like the same job. The people I help are still developers and platform teams trying to ship something. They work somewhere else, that's all.

## What carried over

On a platform team you care a lot about how long it takes a new developer to get something running. You watch somebody go through your setup guide, and you find out that step four only works on your own laptop. A new customer goes through the same thing with a deadline on top, so I still care about that first hour more than almost anything else.

You also learn to treat a repeated question as a bug. Take a page in the Dapr docs that listed two default values [the wrong way round](https://github.com/dapr/docs/pull/5326). I could explain the right values to everyone who asks, or fix the page once. Error messages are the same. One command used to report [almost any failure](https://github.com/dapr/cli/pull/1682) as a version problem, so people would go off and check their version when something else was broken. Now it shows them the real error.

The other thing is defaults. Most teams want somebody to tell them the sensible way to do it. Some have a good reason to do it differently, and my job then is to tell them what they're taking on and help them do it well. Internal platforms that forced everybody down one road usually ended up with people building their own road next to it.

And I've been on call. I know how it feels when production is down and the vendor asks for another log bundle, so I try [not to be that vendor](questions-worth-asking.html).

## What's different

On a platform team I could walk over and look at the screen. Now I often can't see the system at all, and I have to build something similar on my side and break it in the same way. I've grown to like that part. It's detective work, and when it finally breaks the same way, you know you've understood it.

I also see more. In one company you learn how that company does things. Here I see many teams solve the same problem in different ways, and I can pass on what worked for one of them to the next.

## Why I love it

I still get to be an engineer. I read the logs, reproduce the bug and sometimes send the fix upstream, where it also helps people I'll never speak to.

Mostly I like the people. Somebody arrives stressed, we work it out together, and a few weeks later they're explaining it to their own colleagues. On a platform team I'd sometimes ship a thing and wonder if it had helped anyone. Here they tell me.
