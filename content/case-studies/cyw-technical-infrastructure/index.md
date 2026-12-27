---
title: "CYW Integrated Technical Infrastructure"
date: 2026-02-06
lastmod: 2026-12-27
draft: false
summary: "A set of public sites, free offline tools and an evidence practice built so anyone can check what I made, when, and that it hasn't changed since."
description: "How the Control Your World (CYW) platform is built and governed: owned sites, free offline tools, hashed and timestamped releases, and checked AI hand-offs."
---

## Case Study 003: CYW Integrated Technical Infrastructure

**Role:** Systems Architect / Builder
**Organization:** Contruil LLC
**Timeline:** 2025 to present
**Status:** Live, iterating

---

## 1. Context

My work runs across a book, essays, comics, study apps and a company. Each piece makes claims: I built this, on this date, and this is the version people are using. Claims like that are only worth something if someone else can check them.

Rented platforms make that hard. They change terms, lose files and hide how things are ranked or stored. I wanted a platform I own, where every public release can be checked, and where the work survives if any one tool or device fails.

## 2. Problem

Typical creator, cloud and AI tools didn't give me:

- Clear proof of authorship and when something was made
- A way to show a file hasn't changed since release
- Control over how and when things deploy
- Visibility into what work costs to run
- A record of what AI tools contributed and who checked it
- Continuity if a device or account is lost

Without those, the work can't be trusted, defended or scaled.

## 3. What I built

Only live or finished work is listed here.

**Owned sites, each with one job**

- **timothywheels.com:** my professional record as an individual
- **contruil.com:** the business
- **cyw-os.com:** the CYW operating system, where people build skills and document proof
- **getrichorgetfree.com:** the book
- **controlyourworld.ltd:** the home of the CYW framework

In fall 2026 I retired my old hosting provider and moved every site off it.

**Free tools, no account needed**

- **[Cert Drill](https://certdrill.timothywheels.com):** Security+ and Network+ study app, live October 11, 2026 (see [Case Study 004](/case-studies/cert-drill/))
- **[License Drill](https://licensedrill.timothywheels.com):** a Cert Drill fork for an insurance agent's licensing path, from Virginia Life & Health through the SIE and Series 6, 63, 7 and 66
- **[Which AI Should Do This?](https://contruil.com/tools/router):** pick a task and get a recommended AI model, a second model to check the work and a ready-to-paste prompt. It only recommends; the person decides and runs it. Free, no sign-up.
- **[Layer 0 Budget Tracker](/tracker/):** a free download for tracking a budget

**Public records anyone can check**

- **Contruil Capital Dashboard, public edition v1.0.2,** released December 26, 2026 on [cyw-os.com](https://cyw-os.com/tools/contruil-capital-dashboard). Its figures are illustrative sample values, not Contruil's books, and each release is recorded by its file hash in a ledger.
- **[IoT Telemetry Recovery Lab](https://github.com/timothywheelspro/iot-recovery-lab):** a recovery drill that returned 28 of 28 expected readings after a simulated bad deployment, verified row by row

**Practices behind the releases**

- **Hash and timestamp.** Key release files get a SHA-256 fingerprint and an OpenTimestamps proof. A stamp is marked pending until its proof is confirmed on the Bitcoin blockchain, never before.
- **Check AI hand-offs.** Work from an AI tool is compared against the actual file changes and logged before I accept it. A person approves; the tool doesn't.
- **Change through review.** Changes land through pull requests and automated checks. Anything a hash or ledger points to keeps its full history.
- **Least privilege by default.** Automation gets read-only access unless a job needs more. Devices are encrypted, and key accounts use two-step sign-in.
- **Plan for being out.** A one-page plan covers what keeps Contruil running if I'm unavailable for 11 days.

## 4. The system

The platform works in layers, and each one carries something the others need:

- **Platform:** the owned sites. Without them, the record lives on someone else's terms.
- **Tools:** free apps people can use without me in the room. They're the proof that the work ships.
- **Evidence:** hashes, timestamps and a ledger. They let anyone confirm a file is the one I released.
- **Operations:** reviewed changes, automated checks and least-privilege access. They keep releases repeatable and contained.
- **Documentation:** case studies, release notes and build logs. They explain what shipped, what got fixed and what's still open.

Together they trace a piece of work from idea to public release.

## 5. Outcome

- Five owned sites, each with a defined role
- Free public tools in use, starting with Cert Drill, which classmates and peers tested and helped fix
- A public financial dashboard released without exposing private data
- Releases that can be checked against a hash and a timestamp
- AI-assisted work that's checked and logged, not taken on faith

## 6. Evidence

- [Cert Drill build log](/case-studies/cert-drill/)
- [IoT Telemetry Recovery Lab](https://github.com/timothywheelspro/iot-recovery-lab) and its [verified results](https://github.com/timothywheelspro/iot-recovery-lab/blob/main/evidence/verified-run/RESULTS.md)
- [My 2026 Release Notes](/blog/my-2026-release-notes/) (December 27, 2026)
- Contruil LLC on GitHub: [github.com/Contruil-LLC](https://github.com/Contruil-LLC)
- [Release verification page](/verification/): hashes, signatures and the public key for checking a released packet
- Case Studies [001](/case-studies/nsls-outreach-system-reset/) and [002](/case-studies/homelessness-healing-systems/)

---

## Summary

This is end-to-end systems work: owned sites, tools people actually use, and an evidence trail that lets anyone check the record instead of trusting it.
