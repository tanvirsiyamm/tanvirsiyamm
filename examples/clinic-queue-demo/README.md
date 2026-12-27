# Clinic queue

Model a reception queue with explicit rules for calling, completing and cancelling visits.

**Project** · Bangla Express Medi &nbsp; / &nbsp; **Runtime** · Node.js 20+ &nbsp; / &nbsp; **Dependencies** · None

A receptionist needs to know which ticket comes next and whether the current visit is still active. This single-desk model uses anonymous ticket numbers. It demonstrates administrative queue handling only.

## Follow the example

```mermaid
flowchart LR
    A["Waiting"] --> B["Called"] --> C["Completed"]
    A --> D["Cancelled"]
    B --> D
```

```text
Tickets: 1, 2, 3
Cancelled: 2
First call: 1
Next call: 3
```

## Run locally

```sh
git clone https://github.com/tanvirsiyamm/tanvirsiyamm.git
cd tanvirsiyamm/examples/clinic-queue-demo
node index.js
node --test index.test.js
```

## Design decisions

A map preserves arrival order. Only one ticket can be active and a cancelled ticket cannot re-enter the queue. The next-ticket lookup scans the map in insertion order. For a larger service, an indexed queue and transactional updates would allow multiple desks to work concurrently.

[Read the implementation](index.js) · [Explore the tests](index.test.js) · [More projects](https://github.com/tanvirsiyamm)

---

This small, standalone demonstration uses fictional data and was prepared with AI assistance for my portfolio. The full application and its operational data stay private.
