---
title: "Use events to tell people things, and workflows to finish things"
description: "Events are good for announcing that something happened. If several steps all have to finish, somebody needs to hold the list."
date: 2026-12-24
weight: 1
home: true
---

An event is a message that says something happened. Whoever cares can listen, and the sender doesn't need to know who they are. I like events, and for that job I'd use them all day.

They get awkward when a job has several steps and all of them have to finish.

Imagine organising a party purely by announcements in a group chat. Somebody writes "the speakers are loaded". Somebody else sees that and writes "I'm driving". A third person sees that and goes to sort out the generator. When everybody is paying attention it works, and it even feels nice, because nobody has to be the boss.

Then one person's phone dies. Nobody announces anything, because the message that never arrives doesn't make a sound. Everybody assumes it's in hand, and you find out about the generator when you're standing in a dark field.

Software built only on events can end up like that. Each part reacts to the one before, and the whole process isn't written down anywhere. A new person has to read five different programs to work out what's meant to happen, and when something goes missing it's hard to say where it stopped.

## Give the job an owner

A workflow is the friend with the list. One piece of code knows the steps, ticks them off as they're done, and notices when one is late. If a step fails it can try again or undo the earlier ones, and if somebody asks how it's going, there's one place to look.

{{< fig-party >}}

It costs something. Writing everything down takes time and storage, and after a crash a step might run twice, so each one has to be safe to repeat. For a million tiny messages where losing one doesn't matter, I wouldn't bother.

## How I'd choose

I'd start by asking who owns the process. If one team is responsible for it from start to finish, I'd write it as a workflow, and then send an event at the end so everybody else knows how it went. If nobody needs to do anything in particular about the news, an event is enough.

Most systems I'd want to work on have both, and the trouble tends to start when a team picks one of them and uses it for everything.
