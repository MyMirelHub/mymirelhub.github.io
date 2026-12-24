---
title: "Two layers of encryption are fine"
description: "Encrypting the same traffic twice looks wasteful. The two layers often have different jobs, so check before you turn one off."
date: 2026-12-24
weight: 12
---

Sometimes you find the same traffic being encrypted twice, by two different layers. Sooner or later someone suggests turning one of them off.

I'd usually leave both on. One layer tends to look after the network and the other looks after the application, so they know different things about who is calling.

If you remove one, everything still looks encrypted and nothing seems to break. You may have lost a check that somebody was relying on, and you won't hear about it until much later.

So before switching anything off, I'd ask what each layer is there to check.
