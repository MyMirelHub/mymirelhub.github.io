---
title: "Your AI writes too much"
description: "The edit I make most often to anything an AI writes is deleting half of it. Here's what goes and what stays."
date: 2026-12-24
weight: 7
---

I use AI every day, for code, docs, replies and issues. The instruction I repeat most is some version of "make it shorter".

If you leave it alone, it over-answers. You ask two questions and get some background, three caveats, the answers, and then a summary of the answers. An issue that should be a sentence or two turns into an essay with headings.

Here's a real example of how little you often need. I found that a page in the Dapr docs had two default values the wrong way round. All a maintainer needs to know is this:

> The defaults for `redeliverInterval` and `processingTimeout` are swapped on this page. The code uses 15 seconds and 60 seconds.

They can check that in a minute. Give the same thing to an AI and ask for an issue, and you tend to get an overview, an impact section, steps to reproduce, a proposed solution and some acceptance criteria. All of it can be correct, and somebody still has to read it to find the one line that matters.

Before AI, a long message at least told you somebody had spent time on it. Now it takes seconds to write and still takes ten minutes to read, and the person reading is often a maintainer or a colleague with twenty more of them waiting.

So I cut. The first thing to go is anything the person didn't ask about. Then the story of how I got there, because they mostly want to know what I found. If the issue already explains the problem, the pull request doesn't need to explain it again. And if there's a word in there I'd never say on a call, I change it.

I do keep detail when somebody needs it. A bug that only shows up with certain settings needs those settings written down, and if a table is clearer than a paragraph, I use the table. I want an engineer to be able to read it once and get on with it.

The odd thing is that cutting takes longer than generating. I have to decide what I'm trying to say, which is the bit I was hoping to skip.
