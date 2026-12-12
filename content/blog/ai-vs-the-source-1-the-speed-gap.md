---
title: "AI vs. the Source #1: The Speed Gap"
author: "Timothy Wheels | Awareness In Action"
slug: "ai-vs-the-source-1-the-speed-gap"
description: "Maryland declared a state of emergency. Its unemployment portal is still offline, and people who just lost their jobs are waiting to file."
summary: "Maryland declared a state of emergency. Its unemployment portal is still offline, and people who just lost their jobs are waiting to file."
date: 2026-12-12
draft: false
layout: essay
ghost: "SPEED"
series: ["Awareness In Action"]
cover:
  video: "/images/blog/ai-vs-the-source-1-the-speed-gap-cover.mp4"
  image: "/images/blog/ai-vs-the-source-1-the-speed-gap-cover.png"
  alt: "Cover reading “AI vs. the Source #1: The Speed Gap” and “Awareness In Action.” A cyan clock sits behind a claims form marked “Portal Offline,” on a dark background. In the video, the clock’s hands spin fast and settle while the badge pulses."
  relative: false
---

**By Timothy Wheels | Awareness In Action**

For a while now, I’ve been watching the news with an AI riding along. A clip plays, a summary panel opens beside it, and I ask it questions while the anchors talk. Faster than reading three articles. That was the idea, anyway.

This week I went back through the screenshots I’d taken and lined them up against the original reporting. I wanted to understand what happened to the unemployment portals people depend on. I ended up checking the tool I’d been using to make sense of it.

**Then it landed on people**

Around the same time, attacks were hitting state unemployment systems. A state official told the Associated Press that AI-assisted attacks hit at least 17 states and that at least seven took their portals offline in response. The official described a spike in claims in the names of people who had died, along with unusual changes to claimants’ email addresses and banking information. [AP reporting via SecurityWeek](https://www.securityweek.com/ai-attacks-hit-at-least-17-states-unemployment-systems-and-7-take-portals-offline-ap-source-says/)

Maryland was one of the states AP saw offline. On Friday, December 11, Gov. Wes Moore declared a state of emergency and mobilized cybersecurity personnel from the Maryland National Guard. On December 12, the portal was still down. People couldn’t file a new claim or submit the weekly certification that keeps existing benefits coming. Roughly 16,000 Marylanders had received benefits the prior week. The state expected about 90% of current claimants to be paid that week because they’d certified before the outage. Whether personal data was exposed was still under investigation. If you’d just lost your job or still needed to certify, you had to wait while the state worked on a way for you to submit it. [Governor’s announcement](https://governor.maryland.gov/news/press-releases/governor-moore-declares-state-emergency-protect-marylanders-against-recent-ai-driven-cyber-inc) · [Maryland Labor FAQ](https://labor.maryland.gov/unemployment-insurance/beacon-cybersecurity-faqs.shtml) · [Maryland Matters](https://marylandmatters.org/2026/12/11/moore-declares-state-of-emergency-following-ai-attack-on-unemployment-insurance-site/) · [WBAL](https://www.wbaltv.com/article/maryland-unemployment-portal-cyberattack-governor-responds/74675403)

Think about who uses those portals. Someone who just lost a job. Someone who’s counting on the next payment to make rent. When a state takes a portal down to protect people’s information, those same people may have to wait to file or check a claim.

A tool can help someone find a weakness faster. The people running the service still have to test a fix, put it in place, and get the service back up. The AP report leaves open exactly how AI was used in these attacks. What it shows is who feels the delay when a system people depend on goes down. [AP reporting via SecurityWeek](https://www.securityweek.com/ai-attacks-hit-at-least-17-states-unemployment-systems-and-7-take-portals-offline-ap-source-says/)

**The warnings behind the outage**

The timing problem was already showing up in October. Two critical flaws in PHP, a language used to run websites, drew warnings from the FBI and NSA. Researchers had used AI to help find one of the flaws. Finding it was one job. Getting the fix onto every affected system was another. [FBI alert](https://www.ic3.gov/PSA/2026/PSA261023) · [NSA advisory](https://www.nsa.gov/press-room/press-releases-statements/press-release-view/article/4630238/nsa-advisory-critical-patches-recommended-for-php-vulnerabilities/) · [OpenAI’s disclosure account](https://openai.com/index/coordinated-disclosure-of-critical-vulnerabilities/)

On December 5, MI6 chief Blaise Metreweli told the Doha Forum that defenders were already racing to patch flaws discovered with AI. She warned of “broad, complex cyber disruption” and put the stakes in one sentence. “A model released anywhere can pose a risk everywhere.” [Official Doha Forum transcript](https://www.gov.uk/government/speeches/speech-by-blaise-metreweli-chief-of-sis-5-december-2026)

**What the reporting supports**

I asked Gemini what the CNN segment meant for personal passwords. Its first answer said AI systems were getting very close to breaking encryption. I asked how. The next answer drew a line between controlled tests and real systems. It said there was no evidence that these models were breaking widely used, robust encryption in production. The AP report describes fraud indicators and portal shutdowns, with no evidence that anyone broke encryption in these attacks. [AP reporting via SecurityWeek](https://www.securityweek.com/ai-attacks-hit-at-least-17-states-unemployment-systems-and-7-take-portals-offline-ap-source-says/)

There’s a separate risk on a longer clock. A powerful enough quantum computer could eventually break some of the public-key cryptography we use today. Someone can collect encrypted data now and hold on to it in the hope of reading it later. In August 2024, NIST finalized its first three post-quantum cryptography standards so organizations could start preparing for that risk. [NIST’s standards announcement](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)

**Then I checked the screen**

- **The count.** CNN’s graphic credited AP and said “Portals in 9 states offline as of last night.” Right below it, Gemini said “at least nine states forced to take their portals offline.” AP saw outages in at least nine states. Its source linked at least seven shutdowns to the attacks, and AP couldn’t tie every outage it observed to the attacks. The word “forced” gave the whole count a cause. [AP reporting via SecurityWeek](https://www.securityweek.com/ai-attacks-hit-at-least-17-states-unemployment-systems-and-7-take-portals-offline-ap-source-says/)
- **The name.** In the MI6 segment, Gemini’s summary called the chief “Blaise Meravelli.” A later frame from the same clip showed CNN’s caption with “Blaise Metreweli,” the spelling in the official transcript. [Official Doha Forum transcript](https://www.gov.uk/government/speeches/speech-by-blaise-metreweli-chief-of-sis-5-december-2026)

- **The summary that held up.** In the Fox 5 clip, Gemini kept the words “massively obsolete” from tech reporter William Antonelli. It kept his point, too. Skilled government IT teams can be responsible for systems and data that go back decades. Replacing a system means keeping those records usable while people still depend on the service. [Fox 5 DC](https://youtu.be/dtFJpBGf77o)

{{< essay-video src="/images/blog/ai-vs-the-source-1-the-speed-gap-clip.mp4" poster="/images/blog/ai-vs-the-source-1-the-speed-gap-card.png" label="Animated card. CNN graphic, citing AP: “Portals in 9 states offline as of last night.” Gemini in YouTube: “at least nine states forced to take their portals offline,” with the word “forced” highlighted. Then, What AP established: outages in at least 9 states; at least 7 linked to the attacks; not every outage tied to the attacks. Closing line: Check the summary. Then check the source." caption="CNN’s graphic credits AP. Gemini’s wording adds a cause." >}}

Small edits to the words on screen change what I can verify. One word turned an outage count into a claim about what caused it. A few letters changed what I’d type to find the speech.

I’d been treating the summary like a shortcut back to the source. It was another layer between the story and what I was about to repeat. In the Fox 5 clip, it helped me carry the expert’s point forward. On encryption, it took one more question to get to what the evidence actually showed.

**The exercise**

Pick one. Small on purpose.

- **Check one number.** Find the figure in the original report and read the sentence around it. Who counted it, and what did they count?
- **Check one name.** Find the spelling in a transcript or on the person’s official site before quoting them.
- **Check one alert setting.** If a benefits, payroll, or bank portal offers alerts for changes to contact or deposit details, turn them on.

**The reframe**

The state sets the repair schedule. The news keeps moving while the work gets done. I get to decide how much checking happens before I repeat what’s on my screen.

Check the summary. Then check the source. Then decide.

This is how you Control Your World.

*Timothy Wheels is a U.S. Air Force veteran, founder of Contruil LLC, and author of* Get Rich or Get Free. *He builds Control Your World, a human-led architecture for routing your own attention, energy, and decisions.*
