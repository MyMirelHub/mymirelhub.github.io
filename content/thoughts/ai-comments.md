---
title: "AI writes too many comments"
description: "Clean code explains itself. Fewer, better comments are a kindness to whoever reads it next."
date: 2026-12-24
weight: 15
---

I don't know why every model is so keen on commenting functions. Ask for ten lines of code and you get ten lines of code and eight more telling you what they do.

A comment that repeats the code doubles what you have to read. It goes out of date the first time somebody edits the line below it, and it hides the one comment that mattered.

Clean code documents itself. If a function needs a paragraph to explain what it does, I'd start with its name.

I'd still keep comments for the odd workaround, the limit you found the hard way, or the reason the obvious version doesn't work. The code can't tell you those.

I use AI to write code most days, and clearing out the comments has become part of the job. It takes a minute, and whoever reads the code next will thank you for it.
