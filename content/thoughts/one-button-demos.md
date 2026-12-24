---
title: "A demo should break with one button"
description: "If you have to explain that the retry just happened, the demo didn't work."
date: 2026-12-24
weight: 13
---

I've sat through plenty of resilience demos, and given a few, where the presenter kills something in one terminal, runs a request in another, and then tells the room what they would have seen.

If the audience can't tell whether the retry fired, it might as well not have.

## What I aim for

- One command or one click for each scenario. It causes the fault, makes the call, shows the result and cleans up after itself.
- Commands people could run themselves. A wall of custom script hides the thing you're trying to show.
- Very little text on the screen. The picture should do the explaining.
- No edge cases. They're interesting to me because I spent the week on them. The audience is still deciding whether they care.

Then keep the two documents apart. The README is for someone trying it on their own next week. The presenter's notes are for you. Mixing them makes both worse.
