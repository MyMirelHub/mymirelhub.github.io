---
title: "A demo should break with one button"
description: "Most demos about surviving failure ask the audience to take your word for it. I'd rather they saw it happen."
date: 2026-12-24
weight: 11
---

I've sat through plenty of demos about software surviving failure, and given a few. A lot of them go the same way. The presenter kills something in one terminal, sends a request in another, scrolls through some logs and then tells the room what they would have seen.

If you were sitting at the back, you saw text moving. You're taking their word for it.

The failure is the whole point of a demo like this, so I'd put the work into making it visible. Say an order is going through and the payment service dies halfway. I want the audience to see the order stop, see that it's waiting, see the service come back and see the order finish without anyone touching it. If they can't tell whether the retry happened, I haven't shown them a retry.

One I've worked on has ten AI agents, each paying money into an account one dollar at a time, while you kill the servers they run on. With the recovery in place every account still ends on exactly $200. Next to it is the same thing without the recovery, and there some of the accounts just stop. You can see the difference from the back row, and nobody has to explain the logs.

{{< fig-demo >}}

## One command each

I like one command or one button for each scenario. It breaks the thing, makes the call, shows the result and cleans up after itself, so the next one starts fresh. I also do it for myself. When I'm nervous and somebody has asked a question in the middle, I don't want to be remembering which of four terminals I'm in.

What the button runs should be something people could type themselves. If it hides two hundred lines of my own script, the audience learns about my script.

I leave out the edge cases, and that one hurts, because I've usually spent the week on them and they're the interesting bit to me. The people watching are still working out whether they care about the basic idea. If somebody asks, I can always show them afterwards.

## Two documents

I also keep the instructions and the presenter's notes apart. The instructions are for somebody trying it alone next week, so they need every step and the error they'll probably hit. My notes are for me, and they say things like "wait here until it goes green" and "don't explain the config yet". When I put both in one file, the person at home gets my stage directions and I can't find my place.

Then it's worth running the whole thing from a clean start, on the laptop you're going to use. If something is going to go wrong, that's the time for it.
