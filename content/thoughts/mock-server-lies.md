---
title: "Your mock server is lying to you"
description: "I spent hours thinking some code was fine because the pretend server I was testing against said yes to everything."
date: 2026-12-24
weight: 3
---

I once spent hours thinking some code was fine because the test server kept saying yes.

The bug was about logging in. A program was meant to read a password from a file and use it, and for some people it didn't work. To see it for myself I needed a login server, so I used the pretend one we already had for our tests.

Everything passed. The program logged in, got what it needed and carried on. I read the code again, tried a few variations and ran it again, and it worked every time. I started to wonder if the report was wrong.

It wasn't. The program never read the file. It was sending an empty password, and my pretend server was happy with an empty password. It would have been happy with anything, because it was built to test what happens after you've logged in. It was doing its job, and I was using it for the wrong one.

## Finding something that says no

The next server I tried didn't support the kind of login I needed. Then I thought about writing my own, and I'm glad I didn't. I'd have been debugging my own login server as well as the original bug, and I'm no expert at building those.

In the end I set up a real one, the sort you could run in production. It took longer to get going. But the first time I ran the broken setup against it, it refused me, and I've rarely been so happy to see an error. Once I could see the problem, the fix was small.

## What I do now

Before I trust a mock, I give it something wrong on purpose: a bad password, a missing field, an address that doesn't exist. It takes two minutes. If it still says yes, I know it can't help me with this one, and I go and find the real thing.

I look at my own tests that way too. If I break the code on purpose and the test still passes, the test isn't checking what I thought it was.

I still use mocks all the time. They're quick, and most of the time quick is what you want. I only get suspicious when the bug is about being turned away.
