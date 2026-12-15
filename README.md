# Corporate Clinic & Service Booking React Portal + Admin Dashboard

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0d9488?style=for-the-badge)](https://aleks-puzanov.github.io/service-booking-react-portal/)
[![React 18](https://img.shields.io/badge/React-18-0284c7?style=for-the-badge)](https://react.dev/)
[![Bilingual EN/UA](https://img.shields.io/badge/i18n-EN%20%2F%20UA-10b981?style=for-the-badge)](#features)

A commercial-grade corporate clinic and service booking web application built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Lucide React**. Features an instant bilingual **EN / UA** storefront, live searchable catalog, interactive multi-procedure cost calculator, 2-click booking workflow, webhook CRM dispatcher, and an integrated **Admin Dashboard** that runs directly in the browser.

---

## Live Interactive Demo

**[Open Live Demo on GitHub Pages](https://aleks-puzanov.github.io/service-booking-react-portal/)**

Try the end-to-end Client <-> Admin loop right on GitHub Pages:
1. Switch languages instantaneously between **EN** and **UA** in the top bar.
2. Select 2 or 3 procedures in the **Interactive Cost Calculator** to trigger automatic 5% / 10% package discounts and click **Transfer Plan to Booking Form**.
3. Submit a booking, then switch to **Admin Dashboard** (`#/admin`) to update its status (`New` / `Confirmed` / `Completed`), edit live catalog prices, and inspect outbound Webhook logs.

---

## Features

### Client Storefront
- **Instant EN / UA Localization (`src/i18n/translations.ts`)**: Complete typed dictionary covering navigation, hero, catalog, calculator, booking form, reviews, FAQ, and admin operations.
- **Searchable Service Catalog**: Live text search across both languages plus category filters (`Diagnostics`, `Dental & Aesthetics`, `Preventive Checkups`, `Rehabilitation`).
- **Interactive Treatment Cost Calculator (`src/components/CostCalculator.tsx`)**: Multi-select procedure estimator with automatic tiered discounts (`5%` for 2 procedures, `10%` for 3+), visit duration totals, and one-click transfer into the booking form.
- **Specialist Profiles, Reviews & FAQ**: Board-certified specialist cards with experience, rating, next available slot, verified reviews, and accordion FAQ.
- **2-Click Online Booking (`src/components/BookingSection.tsx`)**: Doctor selection, date and time-slot chips, auto-filled service bundle, validation, and instant CRM webhook dispatch.

### Integrated Admin Dashboard (`src/components/AdminDashboard.tsx`)
- **Incoming Bookings CRM**: Displays pre-seeded records and newly created client bookings in real time (persisted in `localStorage`) with live status transitions (`New` -> `Confirmed` -> `Completed`).
- **Real-Time Price List Editor**: Modify any procedure's USD price and watch the Client Storefront and Cost Calculator recalculate immediately.
- **Configurable Webhook Service (`src/services/webhookService.ts`)**: Supports Safe Simulation Mode (default) or live HTTP `POST` webhooks for n8n, Zapier, HubSpot, or custom backends, complete with a delivery log table and test ping trigger.

---

## Local Development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

---

## Automated Deployment

Configured with `base: '/service-booking-react-portal/'` in `vite.config.ts` and automated deployment via `.github/workflows/deploy.yml` to **GitHub Pages**.

---

## Author

Built by **Aleks Puzanov** - Founder & Architect @ApexSmartCorp
