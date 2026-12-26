---
title: "Your AI writes too much"
description: "The edit I make most often to anything an AI writes, code comments included, is deleting half of it. Here's what goes and what stays."
aliases: ["/thoughts/ai-comments.html"]
date: 2026-12-24
weight: 6
---

I use AI every day, for code, docs, replies and issues. The instruction I repeat most is some version of "make it shorter".

If you leave it alone, it over-answers. You ask two questions and get some background, three caveats, the answers, and then a summary of the answers. An issue that should be a sentence or two turns into an essay with headings.

Here's a real example of how little you often need. I found that a page in the Dapr docs had two default values the wrong way round. All a maintainer needs to know is this:

> The defaults for `redeliverInterval` and `processingTimeout` are swapped on this page. The code uses 15 seconds and 60 seconds.

They can check that in a minute. Give the same thing to an AI and ask for an issue, and you tend to get an overview, an impact section, steps to reproduce, a proposed solution and some acceptance criteria. All of it can be correct, and somebody still has to read it to find the one line that matters.

Before AI, a long message at least told you somebody had spent time on it. Now it takes seconds to write and still takes ten minutes to read, and the person reading is often a maintainer or a colleague with twenty more of them waiting.

So I cut. The first thing to go is anything the person didn't ask about. Then the story of how I got there, because they mostly want to know what I found. If the issue already explains the problem, the pull request doesn't need to explain it again. And if there's a word in there I'd never say on a call, I change it.

I do keep detail when somebody needs it. A bug that only shows up with certain settings needs those settings written down, and if a table is clearer than a paragraph, I use the table. I want an engineer to be able to read it once and get on with it.

## The comments too

It does the same in code. I don't know why every model is so obsessed with commenting functions. Ask for ten lines of code and you get the ten lines, plus eight more in English telling you what they do. This is the sort of thing I mean:

```go
// Set the read timeout to 3 seconds
readTimeout := 3 * time.Second
```

You read the same thing twice. Then one day somebody changes the 3 to a 5, doesn't touch the comment, and the next person has to work out which of the two is right.

Clean code is self-documenting. If a function needs a paragraph to explain it, I'd rename it or split it up before I wrote the paragraph.

Some things the code can't tell you, though. I once worked on a timeout like the one above, in the Redis part of [Dapr](https://github.com/dapr/components-contrib/pull/4776). The number looks random until you know that newer versions of the Redis library don't stop a waiting read when you cancel it. That's the comment I'd want there:

```go
// go-redis v9 doesn't interrupt a blocked read when it's cancelled,
// so without a limit the connection is never given back.
readTimeout := 3 * time.Second
```

Somebody tidying up in a year's time might think the timeout is pointless and remove it. With that comment, they'd at least know what they were bringing back.

When I go through a change, I delete anything that repeats the line below it and keep whatever I would have had to look up. It takes a few minutes, and there's usually not much left.

## Cutting is the slow part

The odd thing is that cutting takes longer than generating. I have to decide what I'm trying to say, which is the bit I was hoping to skip.
