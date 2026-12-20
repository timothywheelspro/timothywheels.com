---
title: "Cert Drill: Build Log and Setup Guide"
date: 2026-12-19
draft: false
summary: "An offline study app for CompTIA Security+ and Network+. The app worked; getting started didn't. How I rebuilt the handoff, with the 47-second install walkthrough and the full iPhone setup guide."
description: "An offline study app for CompTIA Security+ and Network+, with its build log, a 47-second install walkthrough and a six-step iPhone setup guide."
---

## Case Study 004: Cert Drill

**Role:** Builder / Maintainer
**Status:** Live
**Timeline:** October 2026 to present

**[Open Cert Drill →](https://certdrill.timothywheels.com)**: free, works offline, no account.

---

## 1. What it is

Cert Drill is an offline-first study app for IT certification exams. I built it while preparing for CompTIA Security+. One codebase installs as an app on iPhone, Android, Windows and Mac, and works without a connection after the first visit.

- **Security+** (SY0-701 / SY0-801): 7 decks, 401 cards
- **Network+** (N10-009): 1 deck, 70 cards

Every card is original and mapped to its exam objective number. Flashcard, quiz and misses-review modes. No accounts and no server-side data: progress stays on the device and moves between devices with a portable progress code.

**Stack:** JavaScript, service worker caching, web app manifest, Cloudflare Pages, GitHub

---

## 2. The problem: the tool worked, the handoff didn't

<img src="carousel-02-problem.jpg" alt="Slide titled 'The tool worked. The handoff didn't.' It lists three problems: Cert Drill is a web app and isn't in the App Store; new users couldn't find the install, guessed wrong and left; the second certification looked like part of the first. Closing line: A tool nobody can start is a tool nobody uses." loading="lazy" style="max-width:420px;width:100%;border-radius:8px;">

Cert Drill isn't an App Store download, so the first step was the one people missed. When Network+ arrived, it looked like more Security+ content.

---

## 3. What changed in November 2026

- **Pick your certification first.** The app opens with a clear choice, and each certification has its own color: blue for Security+, purple for Network+.
- **Install it like an app.** Safari, Share, Add to Home Screen. It works offline after the first visit.
- **A setup guide with a screenshot for every step**, written for someone setting it up alone (below).
- **A 47-second walkthrough in my own voice**, for people who'd rather watch.

The full build log is an 8-slide carousel: **[download the PDF](cert-drill-build-log-carousel.pdf)** (3.8 MB).

---

## 4. Watch: install Cert Drill in 47 seconds

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;">
  <iframe
    src="https://www.youtube-nocookie.com/embed/n2S7dZZwFok"
    title="How to Install Cert Drill on an iPhone (47-Second Walkthrough)"
    style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen></iframe>
</div>

Watch on YouTube: <https://youtu.be/n2S7dZZwFok>

---

## 5. Read: set up Cert Drill on your iPhone

You need an iPhone with Safari and an internet connection for setup. You don't need an account, and your progress saves on your phone.

**1. Open Cert Drill while connected to the internet.**
Open Safari and go to [certdrill.timothywheels.com](https://certdrill.timothywheels.com). Wait for the screen to load. A blue banner near the top shows the install tip.

<img src="step-1-open.jpg" alt="Cert Drill open in Safari on iPhone, showing the Security+ and Network+ choice at the top and the blue install tip banner, marked 1." loading="lazy" style="max-width:300px;width:100%;border-radius:8px;">

**2. Open the Share menu.**
Tap the page menu next to the address bar, then tap Share. If Safari shows the Share button directly in the toolbar, tap it there.

<img src="step-2-share.jpg" alt="Safari's page menu with Share highlighted, marked 2." loading="lazy" style="max-width:300px;width:100%;border-radius:8px;">

**3. Tap Add to Home Screen.**
In the share sheet, swipe up to see more options, then tap Add to Home Screen. If you don't see it, scroll to the bottom and tap Edit Actions to add it.

<img src="step-3-add-to-home-screen.jpg" alt="The iPhone share sheet with Add to Home Screen highlighted, marked 3." loading="lazy" style="max-width:300px;width:100%;border-radius:8px;">

**4. Tap Add, then open Cert Drill from its icon.**
Check that the name reads Cert Drill and that Open as Web App is turned on, then tap Add. Open the app from its Home Screen icon from now on.

<img src="step-4-home-screen-icon.jpg" alt="The Cert Drill icon on the iPhone Home Screen, highlighted and marked 4." loading="lazy" style="max-width:420px;width:100%;border-radius:8px;">

**5. Check that Cert Drill works offline.**
While connected, open Cert Drill from its icon and open the deck shown. Turn on Airplane Mode and make sure Wi-Fi is off. Close Cert Drill completely from the app switcher, then reopen it from its icon and open the same deck. If the cards load, you can study that deck offline. If they don't, reconnect, reopen the deck from the Home Screen app, and repeat the check. Turn Airplane Mode off when you're done, and repeat for any other deck you plan to study offline.

**6. Choose your certification and deck.**
Under Choose a certification, tap Security+ (blue) or Network+ (purple). If a certification has more than one deck, tap the deck name on the right to pick one.

<img src="step-6-choose-certification.jpg" alt="Cert Drill with Network+ selected under Choose a certification, marked 5, showing the Network+ Week 1 deck." loading="lazy" style="max-width:300px;width:100%;border-radius:8px;">

**7. Take your first practice quiz.**
Tap Quiz. Read the definition, then tap the term that matches it. A correct answer turns green. A wrong answer turns orange and is saved to Misses for later review. Tap Next question to continue.

<img src="step-7-quiz.jpg" alt="Cert Drill's quiz view on a Mac, with the Quiz tab highlighted and marked 6, showing a definition and four answer choices." loading="lazy" style="max-width:480px;width:100%;border-radius:8px;">

**When you finish.** Cert Drill shows your score and lists any questions you missed. Tap Drill these cards to practice them right away, or open the Misses tab any time. If a card looks wrong, tap Suggest a card or report an error at the bottom of the app.

**Moving your progress.** Progress stays in the browser or installed app where you studied. To move it, open Back up or sync progress where you studied and choose Create my progress code. On the other device or app, paste the full code and choose Preview transfer. Review which decks will be replaced before you apply it.

---

## 6. Your rep

Install the study tool you keep meaning to use, and finish one quiz today. Small and boring on purpose.

**[Open Cert Drill →](https://certdrill.timothywheels.com)**

*Independent study aid. Not affiliated with or endorsed by CompTIA. Security+ and Network+ are trademarks of CompTIA.*
