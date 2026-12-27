# Tanvir Alam Siyam

**Software developer at [BCITZONE](https://bcitzone.com/)** · [LinkedIn](https://www.linkedin.com/in/tanviralamsiyam)

I build desktop and web applications for shops, clinics and classrooms. I'm especially interested in keeping records consistent when a device goes offline, a payment changes or two people need the same resource.

## Selected work

| Application | What I built | Try the code |
| :--- | :--- | :--- |
| **Bangla Express POS** | Checkout and inventory software with desktop and Android clients, SQLite storage and local network synchronization. | [Inventory ledger](https://github.com/tanvirsiyamm/inventory-ledger-demo) |
| **Bangla Express Medi** | A clinic workspace for reception queues, appointments, prescriptions, billing and printed documents. | [Clinic queue](https://github.com/tanvirsiyamm/tanvirsiyamm/tree/main/examples/clinic-queue-demo) |
| **English Excella** | Online classes and in-person coaching with student, teacher and guardian portals. | [Exam conflict checker](https://github.com/tanvirsiyamm/tanvirsiyamm/tree/main/examples/exam-schedule-checker) |
| **Money Tracker** | Monthly budgets, transaction records and savings plans connected to a twelve-month overview. | [Budget in paisa](https://github.com/tanvirsiyamm/budget-in-paisa) |

## What happens when a till sends the same sale twice?

A shop has ten pens. A cashier sells three, the network drops, and the till sends the sale again. The stock count should still be **seven**.

In the [ledger example](https://github.com/tanvirsiyamm/inventory-ledger-demo/blob/main/index.js), each stock movement has an ID. A duplicate with matching details is safe to ignore. A duplicate with a different quantity is a conflict. The [tests](https://github.com/tanvirsiyamm/inventory-ledger-demo/blob/main/index.test.js) also show what happens if one half of an exchange fails.

## Tools I use

- **Desktop and mobile** · TypeScript, React, Electron, Capacitor
- **Web** · JavaScript, Node.js, Express, EJS, PHP
- **Storage and reporting** · SQLite, SQL.js, ExcelJS, PDFKit

The four examples are small, AI-assisted demonstrations of problems from my projects. Each includes sample data and tests you can run with Node.js. Production applications and operational records stay private.
