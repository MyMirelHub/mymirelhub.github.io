---
title: "AI agents have flipped open source contributions upside down"
description: "Bot pull requests now arrive within seconds of an issue being opened. I think projects should either reject them automatically or take the human out of the loop."
date: 2026-12-24
weight: 6
---

There was a time when any contribution to an open source project was welcome. It helped the community, it was part of the philosophy, and it took some work off overburdened maintainers.

AI agents have flipped that upside down. Open an issue on a busy project now and a bot can have a pull request up within seconds. The maintainer who used to be helped by a contribution now has one more thing to review.

I should say where I stand in this. Most of my own contributions came in the age of AI agents, and I use them. They let somebody like me, who sits near a project without being on the core team, fix things I'd otherwise only have complained about. So I'm not against them. But the process around pull requests was designed when writing the code was the slow part, and that's no longer true.

## Two options

I think a project has to pick one. Either reject bot pull requests automatically, or take the human out of the loop completely. What many projects have now is a mix where machines write at machine speed and people review at human speed, and it's the people who get tired.

Some projects use their own bots to review pull requests from someone else's bots. I don't see the point. If our bots are good enough to judge the fix, they could have made it from our own issue in the first place, and we'd skip the whole round trip.

[Video.js](https://videojs.org/blog/closing-external-pull-requests) has just gone that way. In December 2026 they stopped taking pull requests from outside the team, because almost all of them were written with AI, and they'd rather prompt the bots themselves. They still want bug reports, and they say they now owe people quicker and better answers on those. I like that they said that part out loud.

Another maintainer wrote about [people sending AI fixes to fill up their CV](https://neilalexander.dev/2026/06/30/flooding-contributions). He closed three pull requests that corrected spelling in comments. They were harmless and correct, and he still felt they had nothing to do with his project. I understand him.

## What we could lose

Small pull requests were how people joined a project. You fixed a typo, somebody was nice to you about it, and you came back with something bigger. If we close that door we need another one. A well-written bug report could be it: how you hit the problem, what you expected, and enough detail for somebody else to see it too. An agent that has never used the software can't tell you what it's like to use it.

Whatever a project picks, the people who look after it should be the ones choosing, and I hope it gives them some of their time back.
