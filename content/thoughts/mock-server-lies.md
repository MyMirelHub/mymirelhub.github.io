---
title: "Your mock server is lying to you"
description: "A mock that never says no can hide the bug you're looking for. I found that out the slow way."
date: 2026-12-24
weight: 3
---

I once spent hours thinking some code was fine because the test server kept saying yes. It was a mock, and it would have said yes to anything.

The mock was doing its job. I was asking it a question it couldn't answer.

Now, before I trust a mock, I give it something wrong on purpose. If it still says yes, I go and find the real thing to test against.

Mocks are still useful. They're quick, and most of the time quick is what you want. But if the bug is about being turned away, you need something that can turn you away.
