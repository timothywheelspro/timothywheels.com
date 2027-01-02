---
title: "Stop Asking People to Spot the Fake Page"
author: "Timothy I. Wheels"
slug: "stop-asking-people-to-spot-the-fake-page"
description: "Explore a proposed $464 phishing-resistant MFA pilot, three success criteria and a $2,320 hardware estimate for a 40-person office."
date: 2026-12-30
draft: false
layout: essay
ghost: "PILOT"
cover:
  image: "/images/blog/stop-asking-people-to-spot-the-fake-page-cover.png"
  alt: "Prove it small. Then scale. Proposed 30-day security key pilot for eight people, expanding to 40 staff only after all three checks pass."
  relative: false
ogImageAlt: "Prove it small. Then scale. Proposed 30-day security key pilot for eight people, expanding to 40 staff only after all three checks pass."
ogImageWidth: 1200
ogImageHeight: 630
---

**Why phishing-resistant authentication is a design decision, not just a training exercise.**

Most sign-in security still depends on someone catching a lie in time. Phishing-resistant security keys move an important part of that responsibility from the person to the technology.

What happens when we stop asking people to be perfect and start designing systems that account for human behavior?

{{< figure src="/images/blog/stop-asking-people-to-spot-the-fake-page-visual-2.webp" alt=`Dark illustration titled "Prove it small. Then scale." with the subtitle "Proposed pilot: phishing-resistant sign-in keys for 8 people before expanding to 40 staff." On the left, a fishing hook strikes a shield with a key in front of a fake login page, captioned "Phishing-resistant keys help prevent fake-site credential theft." In the middle, a ring of 8 people surrounds three checks: sign in, lost key, help desk. An arrow passes a gold "3 of 3 pass" checkpoint to a grid of 40 people.` caption="Prove it small, then scale: test phishing-resistant sign-in keys with 8 people, and expand to 40 only after all three checks pass." >}}

This term, I wrote an analytical report for a technical writing course. The scenario involved a 40-person office still using text-message authentication codes. The recommendation was to transition to phishing-resistant security keys.

The office in that report is hypothetical. The two keys in this video are mine.

{{< essay-film id="watch-the-setup" src="/images/blog/two-security-keys-short.mp4" poster="/images/blog/two-security-keys-short-poster.jpg" captions="/images/blog/two-security-keys-short.vtt" label="Timothy Wheels times the setup of two YubiKey 5C NFC security keys. On screen: the first key took 12:59, retries included. The spare took about 3 minutes. Both keys signed in on a Mac, and the phone sign-in worked after a few tries. 5 of 5 steps worked, 26:12 on the clock." caption="Two keys, one stopwatch, 38 seconds. One person, one account. I bought these myself, and nobody sponsored this." >}}
Why'd I buy two of these? I paid for 'em out of pocket. That seal? My back pocket did that. So I put a clock on it. Could I do both in thirty minutes? I plug one in. My Mac's asking me about a keyboard. First one took almost thirteen minutes. Now, say I lose it. Can I get back in with the spare? Yep. That's why I bought two. Took a few tries on my iPhone.
{{< /essay-film >}}

My next assignment was to communicate that recommendation through three different visuals.

Once the report turned into pictures, I could see the purpose each picture served and which audience it was for.

That sent me back through files and documents that had been sitting on my hard drive. I kept and repurposed what was still relevant, timely and aligned with the goals I've set and the ones I've already reached. The rest had gone stale.

One recommendation. Three audiences.

The budget approver needs to understand the cost. The technical team needs to understand implementation and recovery. The employee needs to understand how the change affects their ability to work.

The technology doesn't change between audiences. What changes is what each person needs to understand before making a decision.

**The system asks people to spot the fake**

Consider how many people sign in to work today. A password, followed by a six-digit text message or a notification asking, “Is this you?”

These methods offer protection beyond a password alone. But certain phishing attacks can still exploit them.

A fraudulent page copies the logo, the layout and the wording of a legitimate website. It collects the password and authentication code, then relays them to the real service while the code is still valid.

The employee thinks they're doing everything right.

Meanwhile, an attacker could gain access to email, payroll, financial information or administrative systems.

We're asking a busy person, possibly clicking through their fortieth email of the morning, to recognize a deception specifically designed to go unnoticed.

Security awareness training matters. But training should complement technical safeguards, not compensate for their limitations.

That's not just a training problem. That's a design problem.

**Move the check off the person**

Properly implemented FIDO2 security keys and passkeys use cryptographic authentication bound to the legitimate service.

A fake website cannot obtain a valid authentication response for the legitimate service simply by copying its appearance.

The person doesn't have to win the spot-the-fake game every time. The authentication mechanism provides a safeguard against that deception.

This does not eliminate every cybersecurity threat. Compromised devices, stolen sessions, weak recovery procedures and other vulnerabilities still require attention.

But it reduces dependence on human judgment at a critical moment.

The next question is how to introduce that technology without creating unnecessary costs or disrupting the people who depend on it.

**Prove it small. Then scale.**

Start with an interim step.

Where supported, number matching for push notifications makes accidental authentication approvals harder. It helps, but it isn't phishing-resistant. Existing authentication methods should be retired only after suitable alternatives and recovery procedures are established.

A stopgap is fine. Calling it the finish line isn't.

The proposed pilot starts with eight people instead of 40. Prioritize employees responsible for payroll, finance, sensitive information and administrative access.

Give each participant two keys. One for everyday use and one for backup. Run the pilot for 30 days.

Eight people show you the real problems at a size you can still fix.

Before the pilot begins, establish three checks. Don't wait until the results come in to decide what success looks like.

1. **Everyone can sign in.** All eight participants successfully enroll and authenticate using their assigned keys.
2. **A lost key isn't a lockout.** A simulated lost-key incident demonstrates that the backup key and approved recovery process can securely restore access.
3. **The help desk stays manageable.** Key-related support requests remain below a threshold established before the pilot begins.

All three pass, and the rollout expands. Any one fails, and it doesn't expand yet.

Find the problem. Correct it. Test again.

The decision to scale follows the evidence.

{{< figure src="/images/blog/stop-asking-people-to-spot-the-fake-page-visual-1.webp" alt=`Infographic titled "A safer sign-in starts with a pilot." Three phases run left to right: use number matching as an interim step and retire text-message codes after the pilot; test sign-in keys with 8 people, 16 keys, proposed cost $464; then a decision point to expand to all 40 staff, proposed total $2,320. A go/no-go panel lists three checks that must all pass before expanding: verify everyone can sign in, a lost key isn't a lockout, and help desk requests stay under a set limit. A footer notes this is an illustrative scenario, not an implemented customer deployment.` caption="A course scenario for moving a 40-person office off text-message codes: a proposed $464 pilot for 8 people, then a proposed $2,320 rollout to all 40 staff only if three checks pass." >}}

**What it would cost**

Using an illustrative estimate of $29 per security key, with two keys per employee, the proposed hardware investment looks like this:

| Deployment stage | People | Keys | Proposed hardware cost |
|---|---:|---:|---:|
| Initial pilot | 8 | 16 | $464 |
| Expansion after a pass | 32 more | 64 | $1,856 |
| **Total deployment** | **40** | **80** | **$2,320** |

The $2,320 is the cumulative hardware cost for all 40 employees, including the pilot. It isn't an additional expense on top of the initial $464.

These estimates exclude taxes, shipping, implementation labor, training, licensing where applicable and ongoing administrative support. Actual costs depend on organizational requirements, hardware selection and current pricing.

I bought two YubiKey 5C NFC keys myself, a pricier model than the one this estimate uses.

*Update, January 2027: I've since set up both keys with a stopwatch running. [Watch the 38-second video](#watch-the-setup). The full write-up is coming January 26.*

The pilot limits the initial financial commitment while giving leadership an opportunity to evaluate whether the remaining investment is justified.

**Recovery is part of the design**

Keys get lost. Devices fail. People change roles.

The proposed recovery process includes identity verification, authorized temporary access where supported, revocation of the lost credential and enrollment of a replacement.

Recovery must not create a weaker sign-in path that undermines the original security improvement.

A security change people can't recover from becomes a security change people route around.

The goal is to protect access without unnecessarily preventing legitimate work.

**One rep**

If you run a small business, manage a construction company or you're the person everyone calls when something breaks, try this.

Write down the five accounts that could move money or change who has access.

Your payroll platform. Your bank portal. Your administrative email. Your domain registrar. Your business management system.

Whatever those five accounts are for you, find out who controls them, how they sign in and what happens when they lose access.

That list is the starting point for your pilot.

[Print the five-account worksheet (PDF)](/downloads/frameworks/five-account-worksheet.pdf). It's one page, and it's free. Keep passwords, PINs and codes off it.

You don't have to protect everything at once. Start with what would hurt most if compromised. Establish your checks, test the proposed safeguards and widen the circle when the evidence supports it.

**The reframe**

We keep asking people to be the last line of defense, then blaming them when a convincing copy fools them on a busy morning.

Better security isn't simply about developing a sharper eye. It's about designing systems that reduce the consequences of human error.

Control was never the inbox. The inbox belongs to whoever sends the email. Control is the sign-in, and who it agrees to answer.

{{< figure src="/images/blog/stop-asking-people-to-spot-the-fake-page-visual-3.webp" alt=`AI-generated image. In a dim office at dusk, a hand plugs a small black security key with a gold touch pad into a laptop's USB port. A coffee mug and notebook sit on the desk, and a team talks around a table in the warm-lit background. A label in the lower-left corner reads "AI-generated image."` >}}

*AI-generated image depicting a hypothetical workplace. Not an actual deployment or product endorsement.*

**Prove it small. Then scale.**

**Control Your World.**

---

**About this scenario**

This article is adapted from an analytical report and subsequent visual communication assignment completed for a technical writing course. The organization, employees and proposed implementation are hypothetical. No pilot has been conducted, and no deployment outcomes are claimed. Financial figures are illustrative hardware estimates, not actual expenditures or commercial quotations.

**References and context**

- CISA (2022). [*Implementing Phishing-Resistant MFA*](https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf).
- FIDO Alliance. *Passkeys.* [fidoalliance.org/passkeys](https://fidoalliance.org/passkeys/)
- Yubico. [*Security Key C NFC*](https://www.yubico.com/product/security-key-c-nfc-by-yubico-black/), $29 USD list price. Checked December 18, 2026.
- Wheels, T. I. (2026). ENGL216 analytical report and associated visual communication assignment, DeVry University.

**About the author**

Timothy I. Wheels is a U.S. Air Force veteran, Computer Information Systems student, founder of Contruil LLC and author of *Get Rich or Get Free*. His work explores technology, human decision-making and responsible systems design through the Control Your World (CYW™) philosophy.
