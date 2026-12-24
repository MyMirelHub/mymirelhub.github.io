---
title: "AI writes too many comments"
description: "Every model wants to explain every line. I delete most of it, and here is what I keep."
date: 2026-12-24
weight: 16
---

I don't know why every model is so obsessed with commenting functions. Ask for ten lines of code and you get the ten lines, plus eight more in English telling you what they do. This is the sort of thing I mean:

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

I use AI to write code most days, so clearing out comments has become part of the job. When I go through a change, I delete anything that repeats the line below it and keep whatever I would have had to look up. It takes a few minutes, and there's usually not much left.
