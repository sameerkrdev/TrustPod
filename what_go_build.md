# **TrustPod**

### Dual-Layer On-Chain Social Accountability Protocol

---

## 1. Executive Summary

**TrustPod** is a mobile-first accountability platform where people commit to real-world goals in small groups (“Pods”), verify effort socially, and settle outcomes deterministically on-chain.

TrustPod introduces a **two-layer verification system**:

1. **Internal Pod Verification** (members verify each other)
2. **External Community Review** (fairness backstop, optional escalation)

This design prevents:

- Collusion
- Unfair rejection
- Admin moderation
- AI judgment

While preserving:

- Deterministic outcomes
- Transparent incentives
- Humane UX

> TrustPod is **not gambling**, **not betting**, and **not speculative**.
> Money redistribution is purely proportional to verified participation.

---

## 2. Design Principles

1. **Social trust > automation**
2. **Determinism over discretion**
3. **No admin overrides**
4. **No AI verification**
5. **On-chain settlement only**
6. **Humane failure recovery**
7. **Minimal but powerful incentives**

---

## 3. Pod Types

TrustPod supports **two Pod types** sharing the same verification logic.

---

### 3.1 Paid Pod (Financial Accountability)

Members:

- Deposit equal entry amount
- Earn back funds proportional to participation
- Missed participation redistributes value

Used for:

- Fitness challenges
- Study sprints
- Hackathons
- Productivity accountability

---

### 3.2 Non-Paid Pod (Reputation-Only)

Members:

- Deposit **no money**
- Earn streaks + reputation
- Used for free accountability

Used for:

- Open challenges
- Communities
- DAOs
- Learning groups

> **Key rule:**
> Verification logic is identical.
> Only **settlement incentives differ**.

---

## 4. Core Entities

### 4.1 Pod

Immutable once created.

**Fields**

- Pod ID
- Creator wallet
- Pod type (Paid / Non-Paid)
- Duration (days)
- Daily task description
- Entry amount (Paid Pod only)
- Difficulty mode (Casual / Balanced / Hardcore)
- Max members
- Start timestamp
- End timestamp
- Status (Active / Expired / Settled)

---

### 4.2 Member

- Wallet-based identity
- One membership per Pod

**Tracks**

- Confirmed days
- Missed days
- Current streak
- Voting participation
- Review accuracy (global)

---

### 4.3 Proof

One proof per member per day.

**States**

- Pending
- Approved (Internal)
- Rejected (Internal)
- Under External Review
- Overturned
- Finalized

---

## 5. Daily Participation Flow

### Step 1 — Proof Submission

- Media uploaded (image/video/text)
- Timestamp recorded
- Immutable hash stored

Rules:

- One proof per day
- Late proofs allowed (higher threshold)

---

### Step 2 — Internal Pod Voting (Layer 1)

Only Pod members (excluding submitter) may vote.

**Voting Options**

- Approve
- Reject

**Threshold**

- ≥ 50% weighted approval

Tie → **Rejected by default**

This enforces strict accountability.

---

### Step 3 — Daily Result

| Outcome             | Effect        |
| ------------------- | ------------- |
| Approved            | Day confirmed |
| Rejected / No proof | Day missed    |

---

## 6. Financial Logic (Paid Pods)

### 6.1 Daily Value

```
daily_value = entry_amount / total_days
```

---

### 6.2 Missed Day Penalty

If a member misses a day:

- Their `daily_value` is added to the **Penalty Pool**

---

### 6.3 End-of-Pod Settlement

For each member:

```
earned = confirmed_days × daily_value
```

```
total_penalty_pool = sum(all missed daily values)
```

Penalty pool is redistributed proportionally to active members.

---

## 7. Concern & Escalation System (Layer 2)

### Purpose

Prevent unfair rejection and collusion **without admin moderation**.

---

### 7.1 When Can a Concern Be Raised?

A member may raise a concern if:

- Their proof was rejected
- They believe voting was malicious or collusive

Rules:

- One concern per proof
- Must be raised within fixed window (e.g. 12h)

---

### 7.2 Concerned Proof Page

Once raised, the proof becomes **publicly reviewable**.

Visible data:

- Proof media
- Pod context
- Voting breakdown
- Rejection reason
- Member statement
- Countdown timer

---

## 8. External Review System

### Who Can Review?

Any platform user **not in the Pod**, subject to:

- Minimum reputation threshold
- One vote per proof

---

### Voting Options

- Fair (proof should pass)
- Unfair (rejection is correct)

Voting window:

- Fixed (e.g. 24h)

---

## 9. External Review Outcomes

### Case A — External agrees with Pod

- Original rejection stands
- No financial changes
- Concerned user loses small stake (if applied)

---

### Case B — External overturns Pod decision

- Proof is marked **Approved**
- Participation status corrected
- Financial recalculation triggered
- Reviewers who voted correctly are rewarded

---

## 10. External Reviewer Incentives (Paid Pods)

### Funding Source

Reviewer rewards come **only** from the Penalty Pool.

Recommended:

```
reviewer_allocation = 10% of penalty caused by this rejection
```

Example:

- Daily value = 10
- Reviewer pool = 1
- Remaining 9 returns to redistribution pool

Rewards:

- Split equally among correct reviewers

---

## 11. Non-Paid Pod Review Incentives

No money involved.

Reviewers earn:

- Reputation points
- Review accuracy score

Used for:

- Gating future review rights
- Trust signaling

---

## 12. Abuse Prevention & Game Theory

### 12.1 Pod Collusion

Defense: External review override

---

### 12.2 External Review Collusion

Mitigations:

- Reputation gating
- Limited daily reviews
- Small review stake
- Accuracy tracking

---

### 12.3 Spam Concerns

Mitigations:

- One concern per proof
- Small refundable stake
- Cooldown periods

---

### 12.4 False Appeals

If concern fails:

- Stake is burned or redistributed
- Reputation penalty applied

---

## 13. Reputation System

Tracks:

- Participation %
- Voting accuracy
- Review accuracy
- Successful appeals

Used for:

- Review eligibility
- Trust score display
- Social signaling

---

## 14. UX States

### Proof States

- Pending
- Approved
- Rejected
- Under Review
- Overturned
- Finalized

### Pod States

- Active
- Locked
- Expired
- Settled

---

## 15. Pod Retrospective

Generated automatically on Pod completion:

- Participation graph
- Streaks
- Missed days
- Review events
- Difficulty mode
- Final settlement

Immutable & publicly viewable.

---

## 16. What This System Achieves

✅ Prevents unjust outcomes
✅ Disincentivizes collusion
✅ Rewards honest participation
✅ Encourages platform-wide engagement
✅ Avoids admin trust
✅ Scales socially, not bureaucratically

---

## 17. Honest Complexity Warning

This dual-layer system is **powerful but heavy**.

For hackathons:

- **Recommended:**
  External review with **reputation only**
- **Advanced (risky):**
  Full financial arbitration

# 📱 TrustPod — Mobile Platform Specification

**Socially Verified, On-Chain Accountability Protocol**

---

## 0. Product Definition (Canonical)

**TrustPod** is a **mobile-first social accountability platform** where small groups coordinate real-world goals, verify participation socially, and settle outcomes deterministically on-chain.

It is:

- ❌ Not gambling
- ❌ Not betting
- ❌ Not DeFi
- ❌ Not speculative

It **is**:

- A coordination primitive
- A reputation system for real effort
- A trust-minimized group accountability layer

---

## 1. Core Design Principles (Non-Negotiable)

1. Social verification over automation
2. Deterministic outcomes (no admin discretion)
3. No AI judgment
4. No admin overrides
5. On-chain only where trust is required
6. Humane failure recovery
7. Identical logic for paid & non-paid Pods
8. Transparency over enforcement
9. Engagement without financial manipulation

---

## 2. Platform Architecture (High Level)

### Layers

| Layer              | Responsibility                              |
| ------------------ | ------------------------------------------- |
| Mobile App         | UX, uploads, chat, feeds, reactions         |
| Off-chain Backend  | Media storage, voting windows, UI signals   |
| On-chain Contracts | Pod state, deposits, settlement, reputation |
| Social Layer       | Voting, reviews, nudges, reactions          |

---

## 3. Core Entities

---

### 3.1 User

**Identity**

- Wallet address (primary)
- Username
- Profile avatar

**Global Stats**

- Consistency Score
- Participation %
- Voting accuracy
- Review accuracy
- XP & Level
- Reputation NFTs

---

### 3.2 Pod

Immutable once created.

**Fields**

- Pod ID
- Creator wallet
- Pod type (Paid / Non-Paid)
- Duration (days)
- Start timestamp
- End timestamp
- Daily task description
- Difficulty persona (Hardcore / Balanced / Beginner)
- Entry amount (Paid only)
- Max members
- Status (Draft / Active / Locked / Expired / Settled)
- Public / Private flag

---

### 3.3 Member (Pod-Scoped)

- Wallet address
- Join timestamp
- Confirmed days
- Missed days
- Current streak
- Voting streak
- Grace token usage
- Participation multiplier (small)

---

### 3.4 Proof

One proof per user per day.

**Attributes**

- Media (image / video / text)
- Timestamp
- Immutable hash
- Day index

**States**

- Pending
- Approved
- Rejected
- Under External Review
- Overturned
- Finalized

---

## 4. Pod Types

---

### 4.1 Paid Pod (Financial Accountability)

- Equal entry deposit from all members
- Daily value = entry / total days
- Missed days add value to Penalty Pool
- End-of-Pod redistribution proportional to participation

---

### 4.2 Non-Paid Pod (Reputation Only)

- No money involved
- Same proof, voting, review logic
- Rewards are:
  - Reputation points
  - Streaks
  - Badges
  - Review eligibility

---

## 5. Pod Creation Flow

### Step 1 — Choose Pod Template (Optional)

Examples:

- 7-Day Consistency Sprint
- 30-Day Fitness Pod
- Daily Coding Pod

---

### Step 2 — Configure Pod

- Pod name
- Task description
- Duration
- Pod type (Paid / Free)
- Entry amount (if paid)
- Difficulty persona
- Max members
- Public / Invite-only

---

### Step 3 — Public Commitment Statement

User signs:

> “I commit to showing up for X days.”

Stored & displayed publicly.

---

## 6. Daily Participation Flow (Critical Path)

---

### 6.1 Daily Check-In (Global, Even Without Pods)

- One-tap action
- No proof
- Rewards:
  - +1 consistency point
  - Minor XP

- Maintains global streak

---

### 6.2 Proof Submission

**Rules**

- One proof per day per Pod
- Soft deadline (e.g. 11:59 PM)
- Grace window (+2h) if unused

**Pre-Submit Checklist (Optional UI)**

- Task visible
- Timestamp visible
- Context included
- Duration shown (if relevant)

---

### 6.3 Proof States After Submission

- Pending → Voting opens
- Spotlight eligibility calculated

---

## 7. Internal Pod Voting (Layer 1)

---

### 7.1 Who Can Vote

- All Pod members except submitter

---

### 7.2 Confidence Voting (Not Binary)

Vote options:

- ✅ Strong Accept (1.0)
- 🤔 Weak Accept (0.5)
- ❌ Reject (0)

---

### 7.3 Credibility-Weighted Votes (Soft)

```
effective_vote = vote_weight × credibility_multiplier
```

Credibility based on:

- Past voting accuracy
- Review accuracy
- Participation rate

Range: **0.8 – 1.2**

---

### 7.4 Threshold

```
(total_effective_votes / max_possible_votes) ≥ threshold
```

Default threshold:

- Balanced: 60%
- Hardcore: 70%
- Beginner: 50%

Tie → Rejected by default.

---

### 7.5 Explain-Your-Reject (Mandatory)

Reject requires reason:

- Insufficient proof
- Low effort
- Task unclear
- Suspected cheating
- Other (short text)

---

### 7.6 Auto-Close Optimization

If:

- All eligible votes cast
- Threshold reached early

→ Voting closes immediately.

---

## 8. Daily Outcome

| Result              | Effect                   |
| ------------------- | ------------------------ |
| Approved            | Day confirmed            |
| Rejected / No proof | Day missed               |
| Late + Approved     | Confirmed (flagged late) |

---

## 9. Financial Logic (Paid Pods)

---

### 9.1 Daily Value

```
daily_value = entry_amount / total_days
```

---

### 9.2 Missed Day

- User loses daily_value
- Added to Penalty Pool

---

### 9.3 Participation Multipliers (Small)

Based on:

- Streaks
- Voting participation

```
effective_share = base_share × multiplier
```

Multiplier capped (e.g. 1.05–1.10).

---

### 9.4 Final Settlement

```
earned = confirmed_days × daily_value
```

Penalty Pool redistributed proportionally.

---

## 10. Concern & Escalation System (Layer 2)

---

### 10.1 When a Concern Can Be Raised

- Proof rejected
- Suspected collusion or unfair voting

Constraints:

- One concern per proof
- Fixed window (e.g. 12h)
- Optional small stake

---

### 10.2 Concerned Proof Page (Public)

Displays:

- Proof media
- Pod context
- Voting breakdown
- Reject reasons
- User statement
- Countdown timer

---

## 11. External Review System

---

### 11.1 Who Can Review

- Non-Pod members
- Minimum reputation threshold
- One vote per proof
- Daily review limit

---

### 11.2 Review Voting Options

- Fair (should pass)
- Unfair (rejection correct)

---

### 11.3 Review Outcome

#### Case A — Pod decision upheld

- Proof remains rejected
- Concern stake lost
- Reputation penalty (small)

#### Case B — Pod overturned

- Proof approved
- Financial recalculation
- Reviewers rewarded

---

### 11.4 Reviewer Incentives

**Paid Pods**

- Funded from Penalty Pool
- ~10% of disputed penalty

**Non-Paid Pods**

- Reputation
- Review accuracy score

---

## 12. Abuse Prevention (Game Theory)

| Threat             | Mitigation                |
| ------------------ | ------------------------- |
| Pod collusion      | External review           |
| Reviewer collusion | Reputation gating         |
| Spam appeals       | Stake + cooldown          |
| Lazy voting        | Credibility weighting     |
| Instant votes      | Vote preview lock (5–10s) |
| Proof reuse        | Similarity warning        |
| Reviewer abuse     | Cooldowns                 |

---

## 13. Social & Engagement Systems

---

### 13.1 Activity Digest (Daily Feed)

Shows:

- Proofs from your Pods
- Votes needed
- Reviews available
- Streak highlights

---

### 13.2 Pod Chat

Channels:

- General
- Today’s Proofs (auto)
- Voting Discussion
- Missed Day Support

---

### 13.3 Reactions (No Protocol Impact)

- 🔥 👏 💪 😂
- Support reactions for misses:
  - 💛 🙌 🔁

---

### 13.4 Peer Nudges

- Manual nudges
- Limited per day
- Stronger than system notifications

---

## 14. Gamification (Non-Financial)

---

### 14.1 XP & Levels

Earn XP from:

- Check-ins
- Proofs
- Voting
- Reviewing
- Chat activity

Unlock:

- Profile flair
- Pod avatars
- Themes

---

### 14.2 Badges & Micro-Achievements

Examples:

- First proof
- 3-day streak
- First correct review
- Appeal overturned

---

### 14.3 Seasonal Events

- Consistency Month
- No-Zero Days Week
- Reviewer Week

---

## 15. Visualizations

---

### 15.1 Pod Heatmap (Retrospective)

- X-axis: Days
- Y-axis: Members
- Color-coded outcomes

---

### 15.2 Profile Views

- Calendar heatmap
- Streak timeline
- Participation graph

---

## 16. Pod Retrospective (Immutable)

Generated at completion:

- Participation summary
- Streaks
- Missed days
- Review events
- Final settlement
- Difficulty persona

Public & shareable.

---

## 17. Explicit Disclosures (Judge-Critical)

Shown in app + docs:

> “Funds are redistributed proportionally to verified participation.
> No randomness. No wagering. No speculation.”

---

## 18. Metrics (North Star)

```
Consistency Score = Confirmed Days / Total Days
```

Secondary:

- Voting accuracy
- Review accuracy
- Participation %

---

## 19. What Is Explicitly NOT Included

❌ AI verification
❌ Face recognition
❌ GPS enforcement
❌ Admin moderation
❌ Random penalties
❌ Token inflation
❌ Speculation mechanics

---
