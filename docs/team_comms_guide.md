# Meridian Pay Engineering: Team Communication Guide

Version 2.3. Owner: Engineering Operations (#eng-ops). Last reviewed: November 2026.

Meridian Pay is a fictional cross-border payments company. Every name, channel, team and number in this guide is invented for a demo.

## 1. Purpose

This guide explains how the Meridian Pay engineering organisation communicates: which channel to use, how fast to reply, how to ask another team for help, how to write updates, how meetings work and how to escalate when work is blocked.

It applies to all 86 people in Engineering, Product and Design. When this guide and a team's own habits disagree, this guide wins. Suggest changes in #eng-ops.

## 2. Our principles

- Write it down. Decisions made in a call or a DM do not count until they are written in a public channel or document.
- Public by default. Ask questions in team channels, not DMs, so others can find the answer later. DMs are for personal or sensitive topics only.
- Async first. Try a written message before booking a meeting. A meeting needs a reason that writing could not solve.
- One owner. Every request, decision and project has exactly one named owner.
- Respect focus time. Nobody is expected to reply instantly unless something is marked urgent.

## 3. Teams and how to reach them

Engineering has seven teams. Use the team channel for questions and the intake process in section 6 for new work.

| Team | Lead | Owns | Channel | Office hours | Location |
|---|---|---|---|---|---|
| Payments | Amara Okafor | Payment and transfer services, FX rates | #team-payments | Tue 14:00 UTC | London |
| Ledger | Tomas Silva | Ledger, balances, reconciliation | #team-ledger | Thu 10:00 UTC | Lisbon |
| Identity | Priya Raman | Sign-up, login, KYC checks | #team-identity | Wed 09:00 UTC | Bangalore |
| Platform | Jonas Weber | CI/CD, cloud infrastructure, developer tools | #team-platform | Mon and Thu 15:00 UTC | Berlin |
| Data | Grace Lin | Warehouse, reporting, analytics pipelines | #team-data | Fri 11:00 UTC | London |
| Mobile | Diego Alvarez | iOS and Android apps | #team-mobile | Tue 16:00 UTC | Lisbon |
| Design Systems | Hana Sato | UI component library, accessibility | #team-design-systems | Thu 13:00 UTC | Remote (UTC+9) |

Leadership:

- Head of Engineering: Rachel Moore (London). Escalation point for cross-team conflicts.
- Engineering Managers: Sam Patel (Payments, Ledger, Data), Lena Fischer (Identity, Platform, Mobile, Design Systems).
- Engineering Operations: Kofi Mensah (owner of this guide and of the meeting calendar).

## 4. Which channel to use

Pick the channel by urgency and by who needs to see it.

| Situation | Use | Do not use |
|---|---|---|
| Quick question for your own team | Your team channel | DM |
| Question for another team | That team's channel (see section 3) | DM to an engineer on that team |
| New work for another team | An intake ticket (see section 6) | A Slack message alone |
| Something is broken in production | #incidents, and page on-call | Email |
| Personal, HR or performance topic | DM or 1:1 | Any public channel |
| Company-wide engineering announcement | #eng-announce (leads and EMs only) | #general |
| Decision that affects more than one team | An RFC document (see section 9) | A call with no notes |
| External partners or customers | Email, copying the account owner | Slack Connect without approval |
| Pull request feedback | Comments on the pull request | Slack threads about the code |

Slack rules:

- Reply in threads. Never reply to a thread in the main channel unless you tick "also send to channel" for a decision.
- Use @here only for something the whole channel must act on within the hour. Never use @channel; it is reserved for #eng-announce.
- Put the ask in the first line. Start with what you need and by when, then the background.
- Mark a message urgent only if production, a customer or a deadline within 24 hours is at risk.

## 5. Response time expectations

Times are working hours in the reader's own time zone.

| Channel | Expected first reply |
|---|---|
| #incidents or a page | 5 minutes, any time (on-call only) |
| Message marked urgent | 1 hour |
| Team channel question | 4 working hours |
| DM | 1 working day |
| Pull request review request | 1 working day (see section 7) |
| Intake ticket | Triaged within 2 working days |
| Email | 2 working days |
| RFC comment request | By the RFC's stated comment deadline, at least 5 working days |

A first reply can be "seen, will answer by Thursday". Silence is not acceptable past these times. If you are away, your Slack status must say so (see section 11).

## 6. Asking another team for work

Small questions go in the team's channel. Anything that will take the other team more than half a day of effort needs an intake ticket.

How to file an intake ticket:

1. Create a ticket in the team's Jira project: PAY (Payments), LED (Ledger), IDN (Identity), PLAT (Platform), DATA (Data), MOB (Mobile), DS (Design Systems).
2. Use the "Request" template. It asks for: the problem, why it matters, the deadline, who to contact and what "done" looks like.
3. Post the ticket link in the team's channel with one sentence of context.

What happens next:

- The team triages the ticket within 2 working days and replies with Accepted, Needs info or Declined.
- Accepted work is scheduled at the team's next sprint planning. Teams run two-week sprints starting on Mondays.
- If the deadline is sooner than the next sprint, the requester must ask the team lead directly and say what should be dropped instead.
- Declined requests can be escalated (see section 10).

## 7. Code review communication

- Every pull request needs 1 approval. Changes to payment, ledger or identity code need 2 approvals, one from the owning team.
- Reviewers give a first review within 1 working day. A pull request under 200 lines should be reviewed within 4 working hours.
- Keep pull requests under 400 changed lines. Larger changes need a note explaining why they cannot be split.
- The description must say what changed, why, and how it was tested, with a link to the ticket.
- Prefix review comments so the author knows what is required:
  - blocking: must be fixed before merge.
  - suggestion: worth doing, the author decides.
  - nit: tiny style point, optional.
  - question: the reviewer wants to understand; no change required.
- If a review has gone back and forth more than twice, stop commenting and talk for 15 minutes, then write the outcome in the pull request.
- Ask for a review in #code-review only if nobody has picked it up after 1 working day.

## 8. Status updates

Every project with more than one engineer posts a weekly update.

- When: every Friday by 15:00 UTC.
- Where: the project's channel, and cross-posted to #eng-updates.
- Who writes it: the project owner.
- Format, in this order:
  1. Status: On track, At risk or Off track.
  2. Done this week: up to 3 bullets.
  3. Next week: up to 3 bullets.
  4. Risks or blockers, each with an owner.
  5. Asks: anything you need from someone else, with their @name.
- A project that is At risk or Off track for 2 weeks in a row must be raised by its Engineering Manager at the Monday leads sync.
- Keep it under 150 words. Link to details instead of pasting them.

## 9. Decisions and RFCs

- A decision that affects more than one team, changes a public API, adds a new service or costs more than 2,000 USD a month needs an RFC (Request for Comments).
- RFCs live in the Engineering Docs space, using the RFC template: context, proposal, alternatives considered, risks, decision deadline.
- Announce a new RFC in #eng-rfcs with the comment deadline, at least 5 working days away.
- The RFC owner records the final decision at the top of the document as Accepted, Rejected or Superseded, and posts it in #eng-rfcs.
- Smaller decisions inside one team are recorded as an Architecture Decision Record (ADR) in that team's repository.

## 10. Escalating blocked work

Escalate when something is blocking you, not to win an argument. Be specific about the impact and the decision you need.

1. Ask the owner directly in their team channel, with a clear ask and deadline.
2. No answer after 2 working days, or a disagreement you cannot resolve: ask the owning team's lead (section 3).
3. Still blocked after 2 more working days: both Engineering Managers involved.
4. Cross-team conflict the managers cannot resolve within a week: Head of Engineering, Rachel Moore.

Write each escalation as: what is blocked, since when, the impact if it stays blocked, what you have already tried, and the decision you need. Always tell the person you are escalating past that you are doing it.

Production problems skip this ladder: use #incidents and page on-call.

## 11. Working hours, time zones and time off

- Engineering works across London (UTC+0), Lisbon (UTC+0), Berlin (UTC+1), Bangalore (UTC+5:30) and one remote engineer in UTC+9.
- Core collaboration hours are 12:00 to 15:00 UTC, Monday to Thursday. Schedule cross-team meetings inside these hours.
- Nobody is expected to read or reply to messages outside their own working hours unless they are on call. Use Slack's scheduled send for late messages.
- Time off: add it to the team calendar and set your Slack status at least 1 week ahead (2 weeks for 5 days or more).
- Before time off longer than 2 days, write a handoff note in your team channel: open work, who covers it, and anything waiting on others.
- Set an out-of-office message that names your cover person.

## 12. Meetings

- Async first: if a meeting has no agenda 24 hours before, anyone invited may decline it.
- Every meeting needs an agenda, an owner and written notes. Notes and action items are posted in the relevant channel within 24 hours.
- Default length is 25 minutes; long meetings are 50 minutes.
- No-meeting Wednesdays: no internal meetings on Wednesdays, except incidents and interviews.
- Recurring meetings are reviewed every quarter by their owner and cancelled if they are no longer needed.

Standing meetings:

| Meeting | When | Who | Purpose |
|---|---|---|---|
| Team standup | Daily 09:45 local time, 15 minutes | Each team | Blockers and plans for the day; can be async in the team channel |
| Sprint planning | Every other Monday, 50 minutes | Each team | Choose work for the next two weeks |
| Retro | Every other Friday, 50 minutes | Each team | What went well, what to change |
| Leads sync | Mondays 13:00 UTC, 25 minutes | Team leads and EMs | Cross-team risks and At risk projects |
| Engineering all-hands | First Thursday of the month, 14:00 UTC, 50 minutes | All of Engineering | Announcements, demos, Q&A; recorded |
| Demo day | Last Friday of the month, 14:00 UTC | Anyone | Show finished or in-progress work |

## 13. Incidents and on-call communication

- Anything broken in production is reported in #incidents with: what is broken, since when, and who is affected.
- The on-call engineer replies within 5 minutes and becomes the incident owner until they hand over in writing.
- During an incident, post updates in the incident thread at least every 30 minutes, even if nothing has changed.
- Customer-facing incidents are announced to Support in #support-escalations by the incident owner.
- Within 5 working days of a major incident, the owning team publishes a blameless write-up in the Engineering Docs space.

## 14. New joiners

- Each new engineer gets an onboarding buddy from their own team for the first 30 days.
- Join these channels on day one: your team channel, #eng-announce, #eng-updates, #incidents, #code-review, #eng-help.
- #eng-help is the place for any question when you do not know who to ask. Someone from Engineering Operations checks it twice a day.
- New joiners do not join the on-call rotation until their sixth week.

## 15. Glossary

| Term | Meaning |
|---|---|
| Async | Communication that does not need people online at the same time, such as a written message or document |
| ADR | Architecture Decision Record: a short note of a decision inside one team |
| Blocking comment | A code review comment that must be resolved before merging |
| Core hours | 12:00 to 15:00 UTC, Monday to Thursday, when cross-team meetings happen |
| EM | Engineering Manager |
| Intake ticket | A Jira request for work from another team |
| Office hours | A weekly slot when a team lead is available for drop-in questions |
| RFC | Request for Comments: a written proposal for a cross-team decision |
| Working hours | Times in the reader's own time zone, Monday to Friday |
