---
title: "I Set Up Two Security Keys. Here's What a Small Team Would Hit."
author: "Timothy I. Wheels"
slug: "i-set-up-two-security-keys"
description: "One person, two security keys and a stopwatch. The first key took 12:59, the spare about three minutes. What that means before a small team tries it."
date: 2027-01-26
draft: false
layout: essay
ghost: "SURGE"
cover:
  video: "/images/blog/i-set-up-two-security-keys-cover.mp4"
  image: "/images/blog/i-set-up-two-security-keys-cover.png"
  alt: "Plan for the surge. Bar chart of one person's security key setup, in minutes and seconds: first key 12:59, spare about 2:51, computer sign-in with the first key about 3:10, computer sign-in with the spare about 1:46, phone sign-in 5:26. Total 26:12, and 5 of 5 steps worked. One person, one account. In the video, the bars rise, then two more slides follow: eight people at the same pace take about 3.5 hours, and on a phone, the sign-in starts first and the key goes last."
  relative: false
---

**The first key is where the time goes. Plan the rollout around that, and the rest gets quieter.**

At the end of December I published an essay about moving a 40-person office off text-message codes and onto security keys. I had the budget worked out. I had three checks the pilot would need to pass.

The office was hypothetical. The two keys I bought weren't.

So I set them up myself, with a stopwatch running and a camera going. One person, one account, two YubiKey 5C NFC keys. I bought these myself. Nobody sponsored this.

I wanted to know what the report couldn't tell me: where does a regular person get stuck?

{{< essay-video src="/images/blog/i-set-up-two-security-keys-cover.mp4" poster="/images/blog/i-set-up-two-security-keys-cover.png" maxwidth="100%" label="Animated chart, Plan for the surge. The first key climbs to 12:59, then the spare to about 2:51, computer sign-ins to about 3:10 and 1:46, and the phone to 5:26. Next, eight people at the same pace add up to about 3.5 hours: arithmetic, not a forecast. Last, on a phone, the sign-in starts first and the key goes last." >}}

**What the clock said**

| Step | Time (min:sec) |
|---|---:|
| Register the first key | 12:59 |
| Register the spare | about 2:51 |
| Computer sign-in, first key | about 3:10 |
| Computer sign-in, spare | about 1:46 |
| Phone sign-in, by tapping the key | 5:26 |
| **Total, 5 of 5 worked** | **26:12** |

That includes setting up PINs and every retry on the clock. The three "about" times are rebuilt from my notes, because I clicked the stopwatch when I shouldn't have. I also kept trying the phone after the clock appears to have stopped, so 26:12 may not cover every attempt.

Look at the first two rows again. Same person. Same job. One took almost 13 minutes and the other took about three.

**Where the time went**

My first wrong turn was on the first key. The browser saved the passkey to its own password manager before I ever got to the physical key. I had to go back and choose the key.

The browser was asking where to keep the passkey. I didn't know yet that the answer mattered.

Then the phone. You hold the key against it and it reads the key without a cable. I tapped too early, before the phone was asking for it, and it opened Yubico's demo page instead of signing me in. The phone had read the key just fine. I still wasn't in my account.

That took a few tries. And when I wrote my notes afterward, I still put the phone down as the easiest step.

By then I knew the process. I could spot where I'd tripped up and go fix it. The first key had already charged me for that lesson.

**Plan for the surge**

Some equipment pulls a lot more current in the moment it starts than it does once it's running. Electricians call it inrush. Size the circuit for the running load and forget the startup, and the breaker trips on a machine that works perfectly.

A new sign-in method behaves the same way.

The first key is the surge. Everything after it is the running load.

If a team judges security keys by the first 13 minutes, somebody is going to say they're too much trouble. That's not the technology failing. That's a startup nobody planned for.

**What that looks like for eight people**

The pilot in my essay had eight people with two keys each. If all eight took as long as I did, that's about three and a half hours of combined setup and testing.

That's arithmetic, not a forecast. I was filming at the same time, and I'd never done it before. Someone else could be faster or slower.

But those hours belong in the plan, right next to the $464 for hardware.

Here's how my one setup lines up with the three checks from that essay:

1. **Everyone can sign in.** Both keys got me in on the computer, and the phone sign-in worked. That's one person. The pilot needs eight.
2. **A lost key isn't a lockout.** Partly answered. The spare signed me in. I didn't run a full lost-key drill, where you remove a key and replace it.
3. **The help desk stays manageable.** I can't answer that alone. I can tell you the first two questions the help desk would've gotten from me.

**What I'd tell the office manager**

- **Give the first key its own time.** Don't squeeze it in between meetings. The slow part comes first, and it's a lot less annoying when nobody's waiting on you.
- **Add the spare in the same sitting.** It took me about three minutes while the steps were still fresh. Wait a month and you may be paying for the surge twice.
- **Warn people about the wrong turn.** One line would've helped me: "If the browser offers to save this for you, look for the option to use a security key."
- **On the phone, start the sign-in first.** Bring the key in last, when the phone asks for it.
- **Decide what counts as done.** A phone that reacts to the key isn't signed in. Done means you can see your account, with each key.

**One rep**

Pick one person on your team who's never touched a security key. If you're the whole team, that's you.

Have them set up one account while you watch the clock. Keep your hands in your lap. Write down every place they stop, and the words on the screen when they did.

That list is your instruction sheet. It'll be shorter than you expect, and it'll be about your people instead of mine.

**The reframe**

I could've read about security keys for another month and never learned that my browser would try to save the passkey first. It took one real key and one wrong answer.

Control was never the first try. The first try belongs to unfamiliar screens and buttons somebody else named. Control is what you write down, so the next person doesn't have to pay for it again.

This is how you Control Your World.

**References & context**

- Wheels, T. I. (2026). [Stop Asking People to Spot the Fake Page](/blog/stop-asking-people-to-spot-the-fake-page/). The office, the pilot and the $464 hardware estimate are a hypothetical course scenario. No pilot has been conducted, and that estimate uses a less expensive key than the one I tested.
- Yubico. [Spare keys](https://www.yubico.com/products/spare/).
- Yubico. [How to disable the NFC tag pop-up in iOS](https://support.yubico.com/s/article/How-to-disable-the-NFC-tag-popup-in-iOS).
- Setup timed on December 28, 2026. Results are my own report of one person's setup on one account. This post isn't sponsored or approved by Yubico.

_Timothy Wheels is a U.S. Air Force veteran, founder of Contruil LLC, and author of *Get Rich or Get Free*. He builds Control Your World — a human-led architecture for routing your own attention, energy, and decisions instead of leasing them out._
