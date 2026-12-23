---
title: Why Do We Go to Conferences?
author: [Yorukot]
publish_date: 2026-12-23
post_slug: why-do-we-go-to-conferences
featured: true
tags: ['life', 'open source', 'thoughts']
description: When I can ask an AI almost anything and get an answer in seconds, what makes a conference worth the trip?
lang: en
---

[閱讀繁體中文版](/blog/why-do-we-go-to-conferences-zh-tw/)

Earlier this month, I flew from Taiwan to Tokyo for Open Source Summit Japan 2026.

I’m also the lead organizer of [SITCON 2027][sitcon], a student-run computer science conference in Taiwan. Ever since I took on the role, I’ve been trying to answer what sounds like a pretty simple question.

Why do we go to conferences?

When I want to learn something, I usually look it up, read a few blog posts, or just ask an AI. Besides, plenty of conferences put recordings of their talks on YouTube. We do that at SITCON too.

If you ask me why I want to see a particular talk, I can usually tell you. If you follow up with “Why don’t you just wait for the recording?” I’m a little less sure.

I’d already asked a few people about this before I left for Japan. After sitting in on a few talks in Tokyo, I had a couple more thoughts of my own, so I figured I’d write them down.

# Things I’d Never Think to Look Up

A lot of what I learn is pretty random. I’ll be watching a YouTube video and get curious about something the person mentions in passing. They spend all of five seconds on it, and I end up spending more time reading about it than I spent watching the entire video.

Of course, for any of this to happen, I have to click on the video in the first place. YouTube could put a video I’d absolutely love right at the top of my home page, and I might still take one look at the title and scroll past it.

On YouTube, I’m usually asking myself, “Do I want to watch this?” At a conference, I’m asking, “Which talk am I going to next?”

Say there are four talks going on at the same time and I’m interested in exactly zero of them. Well, I’m already here. I might as well pick one.

Sometimes I’m only a few minutes into the talk when I start thinking, *Wait, this is actually really cool. How come I’ve never looked into this?*

Take [Automotive Linux Summit][als], for example. If it had been a separate event, I doubt I would’ve even opened the schedule. It happened to be running alongside Open Source Summit Japan, so I took a look. I was mostly just curious about what people actually use Linux for in a car. I ended up learning a bit about [Automotive Grade Linux][agl] in the process.

![Hardware for an AGL real-time system on display at the conference](../why-do-we-go-to-conferences-zh-tw/agl-realtime.webp)

So I guess I can’t always tell which talks I’ll enjoy just by looking at the schedule.

# Talking to People

For me, this is still the best part of going to a conference.

If I have a specific question for someone, I’m perfectly happy to send them an email or a DM, even if we’ve never met.

The tricky part is that sometimes I just think someone’s working on something cool and I’d love to chat with them for ten minutes. About what? I have no idea. I could easily spend those ten minutes trying to figure out what to put in the subject line.

At a conference, it’s perfectly normal to walk up to someone after a talk and start chatting. A few minutes later, you’re talking about something that has absolutely nothing to do with the talk. If it’s around noon, you might as well grab lunch together.

I love how far you can get into a conversation with a complete stranger in ten minutes. Looking back, some of the questions I ask in the tenth minute would never have occurred to me without the first nine.

# Changing My Mind

I’m pretty easy to convince when it comes to technical questions.

Say you tell me there’s a bug in my code and give me a way to reproduce it. I try it, and my code breaks exactly the way you said it would. Well, there’s my bug. I doubt I’d think to ask who you are or how long you’ve been programming.

I’m a lot harder to convince when it comes to what’s worth doing and why.

One question had been bothering me for a while. Now that AI can write so much of our code for us, what’s the point of open source?

For someone who spends as much time as I do maintaining open source projects, I had a surprisingly hard time coming up with an answer I was happy with.

There’s a line from Linux Foundation CEO Jim Zemlin’s [keynote][keynote] at Open Source Summit Japan that stuck with me.

> Code is cheap. Consensus and trust are expensive.
>
> [Jim Zemlin, Open Source Summit Japan 2026][quote]

Listening to Jim, I realized I’d barely given any thought to how an open source project can end up setting a standard for an entire industry.

Suppose a few companies need more or less the same piece of software and decide to maintain an open source project together. They’ll have to spend some time figuring out how a particular feature should behave and how to get their products to work together. Over time, even people who’ve never contributed to the project might start writing software that depends on that feature behaving a certain way.

If enough people answer “How’s this supposed to work?” with “Well, what does that project do?” you’ve more or less got yourself an industry standard.

If I wanted to see how quickly an AI could rewrite that project, the first thing I’d probably do is paste a link to the GitHub repo into the prompt. Then I’d start the clock.

That’s a perfectly reasonable way to time a rewrite. But if I use that number to judge how much the original project is worth, I’ve left out all the time people spent agreeing on how the software should work. By the time I start the clock, I’ve already handed the AI the result of that work.

The question I’d been asking was, “If someone else can easily write a piece of software that does the same thing, how much value is there in making my code public?”

It hadn’t occurred to me that building the software together might be how we came to agree on what “the same thing” meant in the first place.

What surprised me, though, was how quickly Jim convinced me. If I’d read the same argument in a Reddit comment, I probably would’ve thought, “Yeah, that makes sense,” and kept scrolling. Sitting there in Tokyo, I felt like I’d finally found an answer to a question that had been bothering me for quite a while.

I think knowing who Jim is had something to do with it.

I can look up which companies work on a given open source project. What I’m much more curious about is how a bunch of competitors came to an agreement in the first place. How did they decide which parts to build together and which parts to compete on?

As a college student, I don’t get to sit in on those conversations. I could spend the rest of college maintaining a few more open source projects and still never be in the room when those decisions get made. So on this particular subject, I give quite a bit of weight to Jim’s experience running the Linux Foundation.

Whether helping those companies work together is a good enough reason for me to keep spending my time on open source is something I still have to decide for myself.

The way Jim spoke and the words he chose mattered too. I doubt you’d get much of a sense of that from the one line I quoted above.

If a college freshman like me had gotten up on stage and given the exact same talk, would I have been convinced quite so quickly?

My first thought would probably have been, “How do they know that?”

In Jim’s case, I suspect the words “CEO of the Linux Foundation” were enough for me to skip that question.

# Back to the Question

If you asked me which talk from Open Source Summit Japan you should look up on YouTube, I’d recommend Jim’s keynote. The funny thing is, if I’d stayed home, I doubt I would’ve clicked on a video called *State of the Union*.

So why didn’t I just wait for the recording?

I think I made the same mistake here as I did with the GitHub link. I started the clock too late.

Now that I’m home, I could sit down and make a list of the talks worth watching, the people I’d like to talk to, what I’d ask them, and a few things I’d like to look into. If I’d had that list before I left, I could’ve done quite a bit of this from home.

I just don’t think I could’ve made the list without going to Tokyo.

# Acknowledgments

Special thanks to the [Open Culture Foundation][ocf] for helping fund my trip to Open Source Summit Japan 2026 through its international conference grant program!

[<img src="/logos/ocf.svg" alt="Open Culture Foundation (OCF)" width="218" height="93">][ocf]

This article is licensed under [CC BY 4.0][cc].

![A light in the floor at Tokyo Tower](../why-do-we-go-to-conferences-zh-tw/tokyo-tower.webp)

[sitcon]: https://sitcon.org/
[als]: https://events.linuxfoundation.org/automotive-linux-summit/
[agl]: https://www.automotivelinux.org/about/
[keynote]: https://ossjapan2026.sched.com/event/2aeZl/keynote-state-of-the-union-jim-zemlin-chief-executive-officer-the-linux-foundation-with-special-guest
[quote]: https://lfnetworking.org/ai-compresses-implementation-not-trust/
[ocf]: https://ocf.tw/
[cc]: https://creativecommons.org/licenses/by/4.0/
