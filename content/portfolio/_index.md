---
title: "Verified Portfolio"
type: "page"
layout: "single"
hideMeta: true
---



This portfolio documents completed and ongoing systems projects with
verifiable outcomes and supporting evidence.

Each case reflects applied leadership, accountability, and documentation
discipline.

---

## Publications

### Get Rich Or Get Free
*Available Now — April 4, 2026 — [getrichorgetfree.com](https://getrichorgetfree.com)*

A systems-thinking framework for personal sovereignty and economic independence. Applies the same operational discipline behind the CYW architecture to financial decision-making, resource allocation, and long-term resilience modeling.

**[Order Paperback ($14.99) →](https://www.amazon.com/dp/B0GS5BW4HT)** · **[Get the Ebook ($9.99) →](https://www.amazon.com/dp/B0GRCDSV7H)**

---

## Applications

### Cert Drill
*Live — October 2026 — [certdrill.timothywheels.com](https://certdrill.timothywheels.com)*

An offline-first study app for IT certification exams, built while preparing for CompTIA Security+ and now covering Network+ too. One codebase installs as an app on iPhone, Android, Windows and Mac and works without a connection after the first visit.

- Two certifications, picked on the first screen: Security+ (401 original cards across seven decks, mapped to SY0-701 and SY0-801 objectives) and Network+ (70 cards, mapped to N10-009 objectives)
- Flashcard, quiz and misses-review modes, with tags for content that appears on only one exam version
- A six-step iPhone setup guide and a 47-second narrated install walkthrough
- Privacy by design: no accounts and no server-side data. Progress stays on the device and moves between devices with a portable progress code
- Built as a reusable template: new certifications are added as data files without changing the app

**Stack:** JavaScript, service worker caching, web app manifest, Cloudflare Pages, GitHub

**[Open Cert Drill →](https://certdrill.timothywheels.com)** · **[Read the build log and setup guide →](/case-studies/cert-drill/)**

*Independent study aid. Not affiliated with or endorsed by CompTIA.*

---

## Engineering Projects

### IoT Telemetry Recovery Lab
*Local SQLite drill · December 2026*

A recovery exercise built with Python and SQLite using synthetic temperature readings from three sensors. A simulated bad deployment deleted eight readings from one sensor.

The application returned **28 of 28 expected readings** after cutover. The drill rebuilt the pre-deploy state in a separate database from a SQLite checkpoint and event journal, replayed the four valid readings that arrived after the deployment, and verified the recovered data row by row.

<details class="portfolio-recovery" id="lab-recovery-steps">
  <summary>See the recovery steps</summary>
  <ol>
    <li><strong>24 before the deploy.</strong> Three synthetic sensors had eight readings each.</li>
    <li><strong>16 after the bad deploy.</strong> The faulty migration deleted all eight historical readings from one sensor.</li>
    <li><strong>24 in the restored copy.</strong> The drill copied a checkpoint and replayed the journal through the last good event, rebuilding the original readings in a separate database.</li>
    <li><strong>28 after replay.</strong> The drill replayed four valid readings that arrived after the deploy, then verified every reading before switching the application to the recovered database. <a href="https://github.com/timothywheelspro/iot-recovery-lab/blob/main/evidence/verified-run/RESULTS.md">See the recovery evidence.</a></li>
  </ol>
</details>

**[View the lab on GitHub →](https://github.com/timothywheelspro/iot-recovery-lab)** · [Verified recovery results](https://github.com/timothywheelspro/iot-recovery-lab/blob/main/evidence/verified-run/RESULTS.md)

---

## Certifications & Credentials

### Leadership

| Credential | Issuing Organization | Issued |
|---|---|---|
| SP26 ADV 201 — Advanced Leadership Certificate | National Society of Leadership and Success (NSLS) | Feb 2026 |
| Certificate of Induction | National Society of Leadership and Success (NSLS) | Nov 2025 |
| Foundations of Leadership Certificate | National Society of Leadership and Success (NSLS) | Oct 2025 |

### Technical

| Credential | Issuing Organization | Issued |
|---|---|---|
| Introduction to Cloud 101 | AWS Educate | — |

---

## Case Studies

### [Case 001 — NSLS Outreach System Reset](/case-studies/nsls-outreach-system-reset/)
*NSLS, DeVry University chapter · September 2025 to present*

Turned informal chapter outreach into a documented, repeatable system, then carried it through the year: verifying Class of 2026 graduation eligibility from member records at DeVry Day, and the 2026 Impact Leader Award.

**[Read Case 001 →](/case-studies/nsls-outreach-system-reset/)**

### [Case 002 — Homelessness & Healing Systems Work](/case-studies/homelessness-healing-systems/)
*About 2005 to present · Ongoing*

Fifteen to twenty years across shelters, workforce programs and service providers in four cities, and the record-keeping and continuity practices that keep progress from resetting. Tested again in 2026.

**[Read Case 002 →](/case-studies/homelessness-healing-systems/)**

### [Case 003 — CYW Integrated Technical Infrastructure](/case-studies/cyw-technical-infrastructure/)
*Contruil LLC · 2025 to present*

Owned sites, free public tools and an evidence practice (hashed, timestamped releases and checked AI hand-offs) so anyone can verify what was made, when, and that it hasn't changed.

**[Read Case 003 →](/case-studies/cyw-technical-infrastructure/)**

### [Case 004 — Cert Drill](/case-studies/cert-drill/)
*Live · October 2026 to present*

Rebuilt the handoff for an offline study app: a pick-your-certification start, a 47-second install walkthrough and a step-by-step setup guide.

**[Read Case 004 →](/case-studies/cert-drill/)**

(More case studies in development.)
