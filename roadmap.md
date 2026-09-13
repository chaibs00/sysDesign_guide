# Roadmap

A plan for learning this material and filling the guide at the same time.

**The rule that makes it work:** don't write a page until you can explain it out loud
in two minutes without looking. If you can't, you haven't learned it — you've collected
links. Writing the page is the test, not the homework.

**The second rule:** the folder order is the *reading* order for a visitor. It is not the
*learning* order for you. Fill the pages in the phase order below, which follows what
depends on what.

**Cadence:** aim for 3–5 pages a week. That is roughly 12 weeks end to end. Slower is
fine. Skipping a checkpoint is not.

---

## Phase 0 — Get your bearings (week 1)

You cannot judge whether a design is good until you can say how big it is.

**Learn**
- What a request actually does end to end: DNS lookup, TCP, TLS, HTTP, response.
- Latency orders of magnitude: memory vs SSD vs network vs cross-continent.
- Reading vs writing, and why they are different problems.

**Write**

| File | What goes in it |
|---|---|
| `foundations/requirements.html` | The difference between what a system does and how well it must do it. How to turn a vague prompt into a scoped list you can design against. |
| `foundations/back-of-envelope.html` | The four-step recipe: users → RPS → peak → storage. One worked example with the arithmetic shown. *(drafted — rewrite in your own words)* |
| `foundations/latency-numbers.html` | The orders of magnitude: memory, SSD, same-datacentre network, cross-continent. Plus what each one implies about where data should live. |
| `apis/network-protocols.html` | What actually happens between typing a URL and seeing a page. TCP handshake, TLS, HTTP/1.1 vs 2 vs 3, when UDP is the right answer. |

**Checkpoint** — On a blank page, size a system from scratch: given daily active users
and an action rate, produce peak RPS, read/write split, and storage per year. No notes.
If your numbers are within 10× of reality, you pass.

---

## Phase 1 — The read path (weeks 2–3)

Scaling reads is the easy half. Learn it first so you get a win early.

**Learn**
- Stateless services, and why statelessness is what makes horizontal scaling possible.
- Load balancing: L4 vs L7, health checks, what happens when a backend dies.
- Caching: cache-aside, TTL, eviction, stampede, invalidation.
- CDNs and edge caching.

**Write**

| File | What goes in it |
|---|---|
| `patterns/scaling-basics.html` | Vertical vs horizontal, and why statelessness is the precondition for both. Where session state goes once you remove it from the server. |
| `components/load-balancers.html` | L4 vs L7, the routing algorithms, health checks, and what a user experiences during a failover. |
| `components/caching.html` | Where caches live, read/write strategies, eviction and TTL, and the three classic failures (stampede, penetration, avalanche). *(drafted — rewrite)* |
| `components/cdn.html` | Push vs pull, cache-control headers, purging and why it's slow, and which requests are worth pushing to the edge. |
| `components/dns.html` | Resolution order, TTLs as a deployment tool, and DNS-based routing for geography and failover. |

**Checkpoint** — Take any read-heavy system (a news site, a product catalogue) and
describe where every cache sits, what its TTL is, and what the user sees when each one
is stale or empty.

---

## Phase 2 — The write path and storage (weeks 4–6)

The hard half. This is where seniority shows, and where most people are vague.

**Learn**
- Relational vs document vs key-value vs wide-column, and how to pick.
- Indexes: what they cost on write, why a query does or doesn't use one.
- Replication: leader/follower, replication lag, read-your-own-writes.
- Partitioning: choosing a key, hot partitions, rebalancing.
- Transactions: ACID, isolation levels, what "repeatable read" actually prevents.

**Write**

| File | What goes in it |
|---|---|
| `data/sql-vs-nosql.html` | The four families (relational, document, key-value, wide-column), the access pattern each one is built for, and a decision path rather than a feature list. |
| `data/indexing.html` | What an index costs on write, composite and covering indexes, and how to tell whether a query will actually use one. |
| `data/replication.html` | Leader/follower vs multi-leader, sync vs async, replication lag, and the read-your-own-writes problem it creates. |
| `data/sharding.html` | Choosing a partition key, range vs hash, hot partitions, rebalancing, and what you lose (cross-shard joins and transactions). |
| `data/transactions.html` | ACID in plain terms, the isolation levels, and which anomaly each level actually prevents. |
| `patterns/consistent-hashing.html` | Why naive modulo hashing breaks on resize, how the ring fixes it, and what virtual nodes are for. |

**Checkpoint** — Pick a partition key for three different systems (a chat app, an
e-commerce order table, a metrics store) and for each one name the query it makes fast,
the query it makes terrible, and the hot-partition risk.

---

## Phase 3 — Consistency, properly (week 7)

Do this *after* replication, not before. CAP makes no sense until you have seen a
follower lag.

**Learn**
- Strong, eventual, causal, read-your-writes consistency.
- CAP as a statement about behaviour during a partition, not a menu of three options.
- PACELC — the latency half that CAP leaves out.
- Quorums: why R + W > N.

**Write**

| File | What goes in it |
|---|---|
| `foundations/consistency-models.html` | Strong, eventual, causal, read-your-writes — each with a concrete example of what a user sees when it's violated. |
| `foundations/cap-pacelc.html` | CAP as behaviour during a partition, not a menu. Then PACELC for the latency trade-off that exists the rest of the time. |
| `foundations/tradeoffs.html` | Your own trade-off table: what you buy, what you pay, and the question to ask before adding any component. |
| `foundations/what-is-system-design.html` | Your framing of the whole subject. *(drafted — but write this one last in the section, once you actually have an opinion)* |

**Checkpoint** — Explain, without using the word "CAP", why a shopping cart and a bank
transfer need different guarantees, and what breaks if you swap them.

---

## Phase 4 — Asynchronous work (weeks 8–9)

**Learn**
- Sync vs async: what can be deferred and what can't.
- Queues vs logs (RabbitMQ-style vs Kafka-style), at-least-once delivery, consumer groups.
- Idempotency — the thing that makes retries safe.
- Real time: polling, long polling, SSE, WebSockets.
- Event-driven design, and where it becomes hard to debug.

**Write**

| File | What goes in it |
|---|---|
| `apis/sync-vs-async.html` | The test for what can be deferred, and what the user is told about work that hasn't finished yet. |
| `components/message-queues.html` | Queues vs logs, delivery guarantees, consumer groups, ordering, dead-letter queues, and what backlog means. |
| `apis/idempotency.html` | Idempotency keys, why at-least-once delivery makes them mandatory, and versioning an API without breaking clients. |
| `apis/realtime.html` | Polling, long polling, SSE and WebSockets — the connection cost of each and which fits which feature. |
| `apis/event-driven.html` | Pub/sub shape, choreography vs orchestration, and why debugging gets harder once nothing calls anything directly. |
| `apis/api-styles.html` | REST, gRPC and GraphQL: what each optimises for, and the N+1 and over-fetching problems behind the choice. |

**Checkpoint** — Take a signup flow and split it: what must complete before the user
sees a response, and what goes on a queue. Then say what happens if the queue is down
for an hour.

---

## Phase 5 — Keeping it up (week 10)

**Learn**
- Timeouts, retries with backoff and jitter, circuit breakers, bulkheads.
- Failure modes: cascading failure, retry storms, blast radius.
- SLI, SLO, error budgets.
- Logs, metrics, traces — and which question each one answers.
- Rate limiting algorithms; auth basics (sessions vs tokens, OAuth flow shape).

**Write**

| File | What goes in it |
|---|---|
| `patterns/resilience.html` | Timeouts, retries with backoff and jitter, circuit breakers, bulkheads — and why a naive retry makes an outage worse. |
| `patterns/failure-modes.html` | Cascading failure, retry storms, blast radius, graceful degradation. What each box failing looks like to the user. |
| `patterns/observability.html` | Logs, metrics and traces, and the specific question each one answers. Why p99 matters more than the average. |
| `patterns/slo.html` | SLI vs SLO vs SLA, error budgets, and how a number like "99.9%" translates into minutes of downtime. |
| `components/rate-limiting.html` | Token bucket, leaky bucket, sliding window. Where the limiter sits and how it works across many instances. |
| `patterns/security.html` | Authentication vs authorisation, sessions vs tokens, the shape of an OAuth flow, and encryption in transit and at rest. |

**Checkpoint** — For a three-service chain, say what each service does when the one
below it is slow rather than down. Slow is the harder case, and the one people miss.

---

## Phase 6 — Put it together (weeks 11–12)

Case studies are the payoff. Do them in this order — each adds one new hard problem.

| Order | Case study | The new problem it teaches |
|---|---|---|
| 1 | URL shortener | ID generation, extreme read skew |
| 2 | News feed | Fan-out on write vs on read |
| 3 | Chat | Persistent connections, ordering, delivery state |
| 4 | Notifications | Third-party fan-out, retries, deduplication |
| 5 | Web crawler | Politeness, dedup at scale, work distribution |
| 6 | Video streaming | Huge objects, transcoding pipelines, bandwidth |
| 7 | Ride sharing | Geospatial indexing, matching, real-time state |
| 8 | Ticket booking | Contention, holds, exactly-once under pressure |

**Write the pages in that order.** Use the outline already in each file: requirements →
estimates → API → data model → high level → deep dive → bottlenecks. Every case study
page gets the same seven sections, so the only thing that changes between them is the
deep dive — that is the part worth your time.

**Checkpoint** — Do one of them from a blank page in 40 minutes, on paper, while talking
out loud. Record yourself if you can bear it.

---

## Phase 7 — Delivery (ongoing)

Fill the interview section last. By now it is just writing down how you already work.

| File | What goes in it |
|---|---|
| `interview/framework.html` | The five moves: scope, estimate, draw the boring version, break it on purpose, go deep. *(drafted)* |
| `interview/timeline.html` | How to spend 45 minutes, with a rough minute budget per stage and how to recover when you're behind. |
| `interview/mistakes.html` | The failure modes you personally hit — jumping to a diagram, over-scoping, silence while thinking. Keep it honest. |
| `interview/cheatsheet.html` | One page of trade-offs you can recall under pressure. Build it from your own `foundations/tradeoffs.html`. |

---

## Things to leave for later

Don't let these block you early. Come back once the core is filled.

`data/storage-engines.html`, `data/distributed-transactions.html`,
`data/oltp-olap.html`, `patterns/cqrs-event-sourcing.html`,
`patterns/microservices.html`, `components/search.html`,
`components/object-storage.html`, `components/proxies-gateways.html`

They're genuinely interesting, but none of them change how you design a system on day one.

---

## Sources worth your time

- *Designing Data-Intensive Applications* — Kleppmann. The one book. Chapters 1–6 cover
  phases 2 and 3 completely.
- *System Design Interview* vol. 1 and 2 — Alex Xu. Thin, practical, matches the case
  study format.
- Google SRE book (free online) — for phase 5.
- Engineering blogs from Discord, Figma, Stripe, Cloudflare — read these once you have
  the vocabulary, not before.

Read one source per topic, write the page, then move on. Reading a second source before
writing is how the notes got scattered in the first place.