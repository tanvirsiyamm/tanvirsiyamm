# Exam schedule checker

Find room and student-group clashes before publishing an exam timetable.

**Project** · English Excella &nbsp; / &nbsp; **Runtime** · Node.js 20+ &nbsp; / &nbsp; **Dependencies** · None

A room can host a new exam the minute the previous one ends. A student group cannot sit two overlapping exams, even in different rooms. This example checks both constraints and tells a coordinator exactly which pair needs attention.

## Follow the example

```mermaid
flowchart LR
    A["Exam slots"] --> B["Check time overlap"] --> C["Compare room and group"] --> D["List conflicts"]
```

```text
Writing + Reading => group
Reading + Listening => room
```

## Run locally

```sh
git clone https://github.com/tanvirsiyamm/tanvirsiyamm.git
cd tanvirsiyamm/examples/exam-schedule-checker
node index.js
node --test index.test.js
```

## Design decisions

Times are minutes after midnight on one day. Each interval includes its start and excludes its end, allowing adjacent slots. Comparing all pairs takes quadratic time. For a larger schedule, group slots by room and cohort, then scan each group in start-time order.

[Read the implementation](index.js) · [Explore the tests](index.test.js) · [More projects](https://github.com/tanvirsiyamm)

---

This small, standalone demonstration uses fictional data and was prepared with AI assistance for my portfolio. The full application and its operational data stay private.
