<p align="center">
  <img src="public/images/cover.png" alt="Marco Mina Portfolio Preview" width="100%" />
</p>

# Marco Mina | Flutter Developer Portfolio

A modern, responsive developer portfolio built with Next.js and React, showcasing mobile development projects, technical skills, and professional experience. Designed around a token-based dark design system with editorial typography and restrained motion.

**Live Preview:** [marco-mina-portfolio.vercel.app](https://marco-mina-portfolio.vercel.app)

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Featured Projects](#featured-projects)
- [Getting Started](#getting-started)
- [Scripts](#scripts)
- [Deployment](#deployment)
- [License](#license)

---

## Overview

This portfolio serves as a central hub to present my work as a Flutter Mobile Developer. It includes an interactive project showcase with dedicated detail pages, a skills section, work experience timeline, and a contact section with multiple communication channels.

The site is fully responsive across mobile, tablet, and desktop breakpoints, with performance-optimized assets and SEO-friendly metadata.

---

## Tech Stack

| Layer         | Technology                              |
|---------------|-----------------------------------------|
| Framework     | Next.js 16 (App Router)                 |
| Language      | TypeScript                              |
| UI Library    | React 19                                |
| Animations    | Framer Motion                           |
| Icons         | Lucide React                            |
| Styling       | Vanilla CSS design system (custom properties, Grid, Flexbox) |
| Fonts         | Inter Tight, Inter & JetBrains Mono via `next/font` |
| Deployment    | Vercel (recommended)                    |

---

## Features

- **Design System** -- Color, spacing, radius, and typography tokens in `app/globals.css`, with reusable primitives (buttons, chips, cards, status pills).
- **Hero** -- Clear value proposition, availability status, portrait card, and stats derived from the project and experience data.
- **About** -- Short narrative plus the four principles behind every build.
- **Filterable Work Grid** -- All / Client apps / Freelance & personal filters with animated transitions and 3:2 cards that show each banner uncropped.
- **Project Case Pages** -- `/projects/[slug]` with overview, numbered features, screens gallery with lightbox, store/repository status, previous/next navigation, and related projects. Private client repositories are labelled instead of linking to a 404.
- **Toolkit & Experience** -- Skill categories and a clean timeline with the current role highlighted.
- **Contact** -- Email CTA with copy-to-clipboard, WhatsApp, LinkedIn, GitHub, phone, and location.
- **Performance** -- `next/image` for all project imagery and self-hosted fonts via `next/font`.
- **SEO** -- Metadata base, Open Graph/Twitter images, per-project metadata, JSON-LD `Person`, `sitemap.xml`, and `robots.txt`.
- **Accessibility** -- Skip link, active-section navigation, keyboard-friendly menu and lightbox, visible focus styles, and `prefers-reduced-motion` support.

---

## Project Structure

```
portfolio/
├── app/
├── components/
├── lib/
├── public/
├── package.json
├── next.config.ts
└── tsconfig.json
```

---

## Featured Projects

### Murshid

University scheduling and guidance app with bilingual Arabic/English support, real-time professor alerts, Supabase backend, and MVVM architecture.

**Stack:** Flutter, GetX, Supabase, Hive, MVVM, Localization

### ScorePulse

Real-time football scores app with dual-API architecture (365Scores + API-Football), live scores, match details, and league standings.

**Stack:** Flutter, REST API, Cubit, Dio, Clean Architecture

### Food Delivery App

Food ordering app with Firebase Auth (Email, Google), restaurant and category browsing, and a cart. The payment, order history, and tracking screens are UI prototypes.

**Stack:** Flutter, Firebase, Google Maps, Dio, Cubit, MVVM

### Shoply

E-commerce app with a product catalog, shopping cart, and user accounts, built with a REST API and Cubit state management.

**Stack:** Flutter, REST API, Cubit, Hive

### Evently

Event scheduler with a Firebase backend, light and dark modes, and an Arabic/English switch that covers part of the interface.

**Stack:** Flutter, Firebase, Provider, Localization

### News App

News reader that fetches headlines from NewsAPI and lets you browse them by category and source.

**Stack:** Flutter, Dart, HTTP, REST API

---

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

---


**Built with Next.js, React, and TypeScript.**
