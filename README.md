# JobHunt — Application & Interview Tracker

A full-stack **MERN** (MongoDB, Express.js, React, Node.js) web application built for the **Zynvex Solutions Internship (Batch 6, Project Code: `MERN-02`)** to help job seekers manage job applications, track interview stages, record follow-up notes, and monitor hiring progress through a centralized dashboard.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Modules Roadmap & Completion Summary](#modules-roadmap--completion-summary)
3. [System Architecture & Data Flow](#system-architecture--data-flow)
4. [Tech Stack](#tech-stack)
5. [Folder Structure](#folder-structure)
6. [Database Models & Schema Design](#database-models--schema-design)
7. [Core Features & Module Deliverables](#core-features--module-deliverables)
8. [API Reference & Request/Response Examples](#api-reference--requestresponse-examples)
9. [Local Setup, Environment & Build Guide](#local-setup-environment--build-guide)
10. [End-to-End Testing & Verification](#end-to-end-testing--verification)
11. [Troubleshooting & Known Notes](#troubleshooting--known-notes)
12. [Demo Video & Submission Details](#demo-video--submission-details)

---

## Project Overview

JobHunt solves the scattered workflow of tracking job applications across spreadsheets, emails, and notes by providing:

- **Account Security:** User registration and login with `bcryptjs` password hashing and JWT bearer-token protection.
- **Structured Application Records:** Company, role/position, location, salary, job URL, status pipeline (`Applied`, `Interview`, `Offer`, `Rejected`), follow-up notes, and nested interview stages.
- **Live Dashboard Analytics:** Summary KPI cards and stage-wise breakdown synchronized with backend records.
- **Fast Discovery & UX:** Real-time search, status filtering, client/API validation, and standardized English UI copy across `Dashboard.jsx`, `Jobs.jsx`, `Login.jsx`, and `Register.jsx`.

---

## Modules Roadmap & Completion Summary

| Module | Timeline | Planned Features & Technical Tasks | Status |
| :--- | :--- | :--- | :--- |
| **Module 1: Foundation & Backend Setup** | Start: Nov 30, 2026<br>Deadline: Dec 06, 2026 | Backend repo & folder architecture (`config`, `models`, `controllers`, `routes`, `middleware`), local MongoDB connection setup, `User` and `JobApplication` schemas (with nested interview stages), JWT + `bcryptjs` authentication (`register`, `login`, `authMiddleware`), and Postman endpoint testing. | Completed |
| **Module 2: Core Logic & APIs** | Start: Dec 07, 2026<br>Deadline: Dec 13, 2026 | Primary CRUD workflows for job applications (create, get all, get single, update, delete), interview scheduling and follow-up notes APIs, status pipeline updates, dashboard statistics endpoint, and full Postman API verification. | Completed |
| **Module 3: Frontend UI & Secondary Features** | Start: Dec 14, 2026<br>Deadline: Dec 20, 2026 | React (Vite) frontend layout & navigation, backend API integration, dashboard KPI cards and stage breakdown chart, search & stage filtering, form validation, responsive polish, edge-case handling, and English UI localization. | Completed |
| **Module 4: Testing & Release** | Start: Dec 21, 2026<br>Deadline: Dec 27, 2026 | End-to-end testing (Postman & frontend flows), production build generation (`npm run build`), demo video / release package, and complete `README.md` & project documentation. | Ready for Release |

---

## System Architecture & Data Flow

```text
[React + Vite Client (localhost:5173)]
        │
        ├── Auth Pages (Login.jsx, Register.jsx)
        ├── Dashboard (Dashboard.jsx -> KPIs & Stage Chart)
        └── Applications (Jobs.jsx -> CRUD, Search, Filter)
        │
        │  HTTP + Authorization: Bearer <JWT>
        ▼
[Express.js REST API (localhost:5000)]
        │
        ├── cors() & express.json()
        ├── authMiddleware (protect -> verifies JWT)
        ├── Controllers (authController, jobController)
        └── Mongoose ODM
        │
        ▼
[Local MongoDB Instance (mongodb://127.0.0.1:27017/jobhunt)]
        ├── users
        └── jobapplications