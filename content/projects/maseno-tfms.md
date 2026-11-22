---
title: "Maseno TFMS"
slug: "maseno-tfms"
status: "In Development"
category: "Institutional System"
techStack: ["PHP", "MySQL", "Bootstrap", "JavaScript"]
featured: true
thumbnail: "/images/projects/maseno-tfms/thumb.png"
screenshots: []
repository: "https://github.com/josephat098"
liveDemo: ""
startDate: "2026-09"
summary: "Transport Fleet Management System designed to digitize vehicle scheduling, maintenance logs, and fuel tracking."
---

## The Problem

Campus and institutional vehicle fleets often rely on manual paper logbooks for vehicle booking, maintenance tracking, and fuel expense auditing. This manual process causes scheduling conflicts, missing service records, and lack of real-time visibility into vehicle availability.

## The Solution

Maseno TFMS (Transport Fleet Management System) digitizes the vehicle requisition workflow, automates preventive maintenance reminders, and centralizes driver and trip logging into a secure relational database.

## My Contribution

- Formulated the software requirements specification (SRS) based on institutional transport operations.
- Designed the relational database schema in MySQL covering vehicles, drivers, bookings, and service logs.
- Developed core CRUD interfaces for vehicle tracking and user booking submissions.
- Built input validation routines to prevent overlapping reservations.

## Key Challenge & Resolution

**Challenge:** Preventing conflicting trip schedules across overlapping dates and vehicle assignments.

**Resolution:** Developed database constraints and backend validation queries that verify vehicle status and existing active reservations before committing new bookings.

## Current Progress

- Relational database schema finalized and populated with test datasets.
- Vehicle and driver management modules implemented.
- *Built Features:* Vehicle inventory CRUD, driver assignment tables, schema validation.
- *Planned Features:* Automated SMS/Email trip approvals, maintenance reminder alerts, GPS route log import.

## Lessons Learned

- Practical database indexing techniques for high-volume date-range queries.
- Designing enterprise forms that minimize user data-entry errors.

## What's Next

- Build administrative reporting dashboard with exportable PDF summary sheets.
- Implement role-based authorization for drivers, fleet managers, and campus staff.
