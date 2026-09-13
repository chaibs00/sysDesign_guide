/* Site structure. Add a page here and it shows up in the sidebar,
   the search box, the prev/next pager and the landing page cards. */

window.SITE = {
  name: "SysDesign",
  suffix: "guide",
  repo: "https://github.com/your-name/system-design-guide",

  sections: [
    {
      id: "foundations",
      title: "Foundations",
      blurb: "The core concepts and mental models you need before designing a system.",
      pages: [
        ["index.html", "Overview"],
        ["intro.html", "System Design ?"],
        ["machine-basics.html", "What One Machine Can Do"],
        ["requirements.html", "System Requirements"],
        ["estimation.html", "Back-of-the-Envelope Estimation"],
        ["latency.html", "Latency Numbers"],
        ["availability.html", "Availability and Reliability"],
        ["consistency.html", "Consistency Models"],
        ["cap-pacelc.html", "CAP and PACELC"],
        ["distributed.html", "From One Server to Distributed Systems"],
        ["tradeoffs.html", "Design Trade-offs"]
      ],
      color: "var(--c-foundations)"
    },

    {
      id: "components",
      title: "Building blocks",
      blurb: "The core components used to build systems, and when each one makes sense.",
      pages: [
        ["index.html", "Overview"],
        ["dns.html", "DNS"],
        ["load-balancers.html", "Load balancers"],
        ["proxies-gateways.html", "Proxies and API gateways"],
        ["cdn.html", "CDNs"],
        ["caching.html", "Caching"],
        ["cache-strategies.html", "Cache strategies and invalidation"],
        ["message-queues.html", "Queues and streams"],
        ["search.html", "Search engines"],
        ["object-storage.html", "Object, block and file storage"],
        ["rate-limiting.html", "Rate limiting and throttling"]
      ],
      color: "var(--c-components)"
    },

    {
      id: "data",
      title: "Data and storage",
      blurb: "How data is stored, accessed, replicated, partitioned, and kept consistent.",
      pages: [
        ["index.html", "Overview"],
        ["sql-vs-nosql.html", "Choosing a database"],
        ["database-types.html", "Key-value, document, wide-column, graph"],
        ["replication.html", "Replication and quorums"],
        ["sharding.html", "Partitioning and sharding"],
        ["indexing.html", "Indexes"],
        ["storage-engines.html", "B-trees vs LSM trees"],
        ["transactions.html", "Transactions and isolation"],
        ["distributed-transactions.html", "Distributed transactions and sagas"],
        ["conflict-resolution.html", "Conflict resolution"],
        ["oltp-olap.html", "OLTP, OLAP and the data pipeline"]
      ],
      color: "var(--c-data)"
    },

    {
      id: "apis",
      title: "Communication",
      blurb: "How services communicate through APIs, protocols, synchronous calls, and asynchronous events.",
      pages: [
        ["index.html", "Overview"],
        ["network-protocols.html", "TCP, UDP, IP, TLS"],
        ["http.html", "HTTP and HTTPS"],
        ["api-styles.html", "REST, gRPC, GraphQL"],
        ["api-design.html", "API design, versioning, pagination"],
        ["sync-vs-async.html", "Synchronous vs asynchronous"],
        ["realtime.html", "Polling, SSE, WebSockets, WebRTC"],
        ["event-driven.html", "Pub/sub and event-driven design"],
        ["idempotency.html", "Idempotency, retries and duplicates"]
      ],
      color: "var(--c-apis)"
    },

    {
      id: "patterns",
      title: "Scale and resilience",
      blurb: "How systems handle growing traffic, failures, retries, and changing workloads.",
      pages: [
        ["index.html", "Overview"],
        ["scaling-basics.html", "Vertical, horizontal, stateless"],
        ["consistent-hashing.html", "Consistent hashing"],
        ["resilience.html", "Timeouts, retries, circuit breakers"],
        ["failure-modes.html", "Failure modes and blast radius"],
        ["coordination.html", "Leader election, quorums, consensus"],
        ["microservices.html", "Monolith vs microservices"],
        ["cqrs-event-sourcing.html", "CQRS and event sourcing"],
        ["design-patterns.html", "Design patterns catalogue"],
        ["algorithms.html", "Algorithms used in system design"]
      ],
      color: "var(--c-patterns)"
    },

    {
      id: "production",
      title: "Production systems",
      blurb: "What it takes to run a system reliably in production and understand what is happening when things go wrong.",
      pages: [
        ["index.html", "Overview"],
        ["reference-architecture.html", "A typical production architecture"],
        ["observability.html", "Logs, metrics, traces"],
        ["slo.html", "SLI, SLO, SLA and error budgets"],
        ["deployment.html", "CI/CD and deployment strategies"],
        ["infrastructure.html", "Containers, orchestration, service discovery"],
        ["config-secrets.html", "Configuration and secrets"],
        ["disaster-recovery.html", "Disaster recovery"],
        ["capacity-planning.html", "Capacity planning"]
      ],
      color: "var(--c-production)"
    },

    {
      id: "security",
      title: "Security",
      blurb: "How to protect systems, data, and users through authentication, authorization, and secure design.",
      pages: [
        ["index.html", "Overview"],
        ["authentication.html", "Authentication"],
        ["authorization.html", "Authorization"],
        ["api-security.html", "API security"],
        ["data-security.html", "Encryption, TLS and secrets"],
        ["threats.html", "Common threats"],
        ["threat-modeling.html", "Threat modeling"]
      ],
      color: "var(--c-security)"
    },

    {
      id: "case-studies",
      title: "Case studies",
      blurb: "Complete system designs that bring the concepts together in realistic scenarios.",
      pages: [
        ["index.html", "Overview"],
        ["url-shortener.html", "URL shortener"],
        ["rate-limiter.html", "Rate limiter"],
        ["pastebin.html", "Pastebin and file sharing"],
        ["chat.html", "Chat app"],
        ["notifications.html", "Notification system"],
        ["collaboration.html", "Real-time collaboration"],
        ["news-feed.html", "News feed"],
        ["search-system.html", "Search system"],
        ["video-streaming.html", "Video streaming"],
        ["ride-sharing.html", "Ride sharing"],
        ["web-crawler.html", "Web crawler"],
        ["ticket-booking.html", "Ticket booking"]
      ],
      color: "var(--c-case-studies)"
    },

    {
      id: "interview",
      title: "Interview playbook",
      blurb: "Turn your system design knowledge into a clear and structured 45-minute interview discussion.",
      pages: [
        ["index.html", "Overview"],
        // ["framework.html", "A framework for any question"],
        // ["timeline.html", "Running the 45 minutes"],
        // ["mistakes.html", "Common mistakes"],
        // ["cheatsheet.html", "Trade-off cheat sheet"]
      ],
      color: "var(--c-interview)"
    }
  ]
};