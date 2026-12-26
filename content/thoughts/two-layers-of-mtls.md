---
title: "Two layers of encryption are fine"
description: "Encrypting the same traffic twice looks wasteful. Before you turn one layer off, check what else it was doing."
date: 2026-12-24
weight: 3
home: true
---

Sometimes you find the same traffic being encrypted twice, by two different layers of a system. Sooner or later somebody notices, says it's wasteful and suggests turning one of them off. It's a fair question, and I'd usually still leave both on.

The mistake is to think of it as two locks on the same door. It's closer to a festival. The gate checks that you have a ticket. The person at the backstage entrance checks that you're meant to be backstage. Both of them look at your wristband, and you could say that's checking twice, but they're asking different things.

Software is similar. One layer tends to look after the network, and cares which machine or service is allowed to connect to which. The other looks after the application, and cares which app is asking and whether it may do this particular thing. The encryption comes along with the checking. What you'd miss is the checking.

## Why turning one off is risky

If you send the backstage person home, the festival looks the same. The gate is still there and people still have wristbands. You only find out later, when somebody is standing next to the mixer who shouldn't be.

That's what bothers me about removing a layer. The traffic is still encrypted, the dashboards are green and nothing breaks that afternoon. But if somebody wrote a rule that says "only this app may call that one", the rule needs to know who is calling, and you may have removed the thing that told it.

## What I'd check first

I'd ask what each layer knows about the caller, and then look for rules that depend on it. If you find some, you have your answer. If you find none, ask whether anybody was planning to write them.

Then I'd measure what the second layer costs. People often start from the idea that encrypting twice must be slow, and it's worth having a number before you give something up for it. If the number is big and nothing depends on the layer, turn it off, and write down why, because somebody will ask again next year.

In my experience the extra encryption is rarely the hard part. It's the odd connection that comes from outside and doesn't fit either layer, and that takes the same effort whether you have one or two.
