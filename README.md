# 👋 Aaron James Mission

[![Next.js 16](https://img.shields.io/badge/Next.js-16-000000)](package.json) [![React 19](https://img.shields.io/badge/React-19-087ea4)](package.json) [![TypeScript strict](https://img.shields.io/badge/TypeScript-strict-3178c6)](tsconfig.json) [![Tailwind CSS 3](https://img.shields.io/badge/Tailwind%20CSS-3-0e7490)](tailwind.config.js)

Software Developer from the Philippines specializing in **Game Development**, **Web Development**, and **Business Systems**.

🌐 Portfolio: https://ajmission.dev  
💼 LinkedIn: https://www.linkedin.com/in/ajmission

---

## 🚀 About Me

I'm a software developer with experience in both game and web development. I enjoy building interactive experiences, scalable web applications, and business solutions that solve real-world problems.

My development journey started with game development and expanded into full-stack web development, where I work with modern frameworks and technologies to create reliable and user-friendly software.

---

## 🛠️ Tech Stack

### Languages
- C#
- Java
- PHP
- JavaScript
- TypeScript
- SQL

### Game Development
- Unity
- Unity 2D & 3D
- Gameplay Programming
- NPC Behavior Systems
- Scriptable Objects
- State Machines

### Web Development
- Laravel
- Next.js
- React
- Tailwind CSS
- Shadcn UI
- REST APIs

### Databases
- MySQL
- MariaDB

### Tools & Platforms
- Git
- GitHub
- Docker
- Laradock
- Linux
- VS Code
- Postman

---

## Engineering verification

Verification on December 11, 2026 used local production builds on the portfolio and project review branches.

| Repository | Checks passed | Coverage |
| --- | --- | --- |
| Portfolio | Production build and type check, loading and navigation, project filters, media showcases, and 390px/1440px responsive checks | Browser checks covered homepage order, technical overview navigation, canonical tags, and horizontal overflow |
| Seller’s Notebook | Stylelint, type check, 204 Node tests, fixture-backed public API integration, production build, and 2 Chromium smoke tests | 98.31% line and 91.49% branch coverage for the JavaScript modules measured |
| Heartfleet | Scoped ESLint, type check, 3 fleet unit tests, production build, and 2 Chromium and HTTP smoke tests | 69.60% line and 90.00% branch coverage for the fleet module |

The flagship Steam page, sample notebook preview, Heartfleet game site, and the checked pinned test links returned HTTP 200.

### Lighthouse homepage results

| Form factor | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Mobile | 59 | 100 | 96 | 100 |
| Desktop | 95 | 100 | 96 | 100 |

Mobile main-thread work remains a performance issue. Lighthouse also reported a Neon Realtime WebSocket rejection from localhost, a missing source map for a large bundle, and a back/forward cache restriction. The Lighthouse results measure the homepage. A separate hiring assessment was unavailable.

### Remaining verification

- The repository-wide portfolio and Heartfleet lint runs found existing errors. Heartfleet CI reports the full run as advisory and enforces the game and new test scope.
- Heartfleet’s audit reported zero known vulnerabilities. Seller’s Notebook’s high-severity audit gate passed after a compatible dependency patch. Four moderate findings remain in the development-only Drizzle tooling dependency chain.
- Heartfleet’s authenticated Playwright suite listed 170 tests. Execution requires an isolated Supabase environment and two dedicated accounts. Hosted Seller’s Notebook checks and the portfolio’s Neon migration and write-capable integration checks also require isolated service configuration.
- GitHub workflow and badge files are committed on local review branches. Hosted Actions runs and their status badges await publication of those branches. Production was untouched.

## 📈 What I Enjoy Building

- Games and Interactive Experiences
- Web Applications
- Business Systems
- Inventory Management Platforms
- Developer Tools
- Automation Solutions

---

## 🤝 Let's Connect

If you'd like to collaborate, discuss software development, or explore opportunities, feel free to reach out.

- Portfolio: https://ajmission.dev
- LinkedIn: https://www.linkedin.com/in/ajmission

---

⭐ Thanks for visiting my portfolio repository!
