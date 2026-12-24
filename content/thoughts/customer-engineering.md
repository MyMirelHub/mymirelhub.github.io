---
title: "Customer engineering is platform work with other people's developers"
description: "I spent years building platforms for developers in my own company. Now I help developers in other companies, and it's mostly the same job."
date: 2026-12-24
weight: 1
---

I spent about seven years in platform engineering and SRE, and my users were developers in the same company. If the platform was confusing, they found me on Slack and told me.

Now I'm a customer engineer, and most days it feels like the same job. The people I help are still developers and platform teams trying to ship something, they just work somewhere else.

## What carried over

On a platform team you care a lot about how long it takes a new developer to get something running. You watch somebody go through your setup guide, and you find out that step four only works on your own laptop. A new customer goes through the same thing with a deadline on top, so I still care about that first hour more than almost anything else.

If the same question keeps coming back, I treat it as a bug. There was a page in the Dapr docs that listed two default values [the wrong way round](https://github.com/dapr/docs/pull/5326), and I could either explain the right values to everyone who asked or fix the page once. Same with error messages. One command used to report [almost any failure](https://github.com/dapr/cli/pull/1682) as a version problem, so people went off to check their version when something else was broken. Now it shows them the real error.

Then there are defaults. Most teams want somebody to tell them the sensible way to do it. Some have a good reason to do it differently, and then my job is to tell them what they're taking on and help them do it well. Internal platforms that forced everybody down one road usually ended up with people building their own road next to it.

I've been on call too, so I know how it feels when production is down and the vendor asks for another log bundle. I try [not to be that vendor](questions-worth-asking.html).

## What's different

On a platform team I could walk over and look at the screen. Now I often can't see the system at all, so I build something similar on my side and try to break it in the same way. I've grown to like that part, it's detective work, and when it finally breaks the same way you know you've understood it.

I also see more. In one company you learn how that company does things. Here I see many teams solve the same problem in different ways, and I can pass on what worked for one of them to the next.

Then there's the commercial side. I'm there for the first demo, when nobody has signed anything, and I'm still there when they decide whether to renew. It keeps me honest, because whatever I promise in the first meeting is something I'll have to help them run.

## Why I love it

I still get to be an engineer. I read the logs, reproduce the bug and sometimes send the fix upstream, where it also helps people I'll never speak to.

But mostly it's the people. Somebody arrives stressed, we work it out together, and a few weeks later they're explaining it to their own colleagues. On a platform team I'd sometimes ship a thing and wonder if it had helped anyone. Here they tell me.
