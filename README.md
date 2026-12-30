# Spark Car Rental — Luxury Car Rentals Landing Page

A responsive, modern landing page for **Spark Car Rental** built with semantic HTML5, CSS3, and Vanilla JavaScript, featuring a curated luxury vehicle fleet with Indian Rupee (`₹`) pricing and discount tags, a multi-column bento service grid, an HTML5 benefits video showcase, scroll-reveal animations, and an interactive booking inquiry form.

---

## Table of Contents

- [Overview](#overview)
- [Live Demo](#live-demo)
- [Screenshots](#screenshots)
- [Features](#features)
- [Fleet & Pricing](#fleet--pricing)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [How to Use](#how-to-use)
- [License](#license)
- [Author](#author)

---

## Overview

**Spark Car Rental** separates structure (`index.html`), styling (`css/style.css`), interactive behavior (`js/script.js`), and media assets (`assets/images/`, `assets/video/`) into a clean, static web architecture that works seamlessly both locally and on static hosting platforms.

Visitors can browse the luxury car fleet with transparent `₹` pricing and discount badges, inspect detailed vehicle specifications, watch the company benefits video, and pre-fill the booking form directly from any car card.

---

## Live Demo

- **Live Link:** [Visit Spark Car Rental Live](https://your-live-demo-link.com) <!-- Replace with your deployed URL -->

---

## Screenshots

### Desktop Hero

![Spark Car Rental Desktop Hero](screenshot/desktop-hero.png)

---

## Features

- **Clean Static Architecture & Custom SVG Favicon:** Organized separation of `index.html`, `css/style.css`, `js/script.js`, `assets/` (including `assets/favicon.svg`), and `screenshot/`.
- **Responsive Navigation & Mobile Menu:** Sticky dark-mode header with smooth scrolling, active section highlighting on scroll, and a collapsible mobile hamburger menu.
- **Luxury Fleet Grid with `₹` Pricing & Discount Tags:** 3-column responsive grid displaying `15% OFF` / `20% OFF` discount badges, struck-through original prices, current `₹` rates, and aligned vehicle specification icons.
- **Multi-Column Our Service Bento Grid:** Responsive 6-column bento layout (3 cards on the first row, 2 wider cards on the second row on desktop) with hover elevation and icon animations.
- **HTML5 Benefits Video Showcase:** Responsive 16:9 `<video>` player with poster frame and native playback controls.
- **Scroll-Reveal & Hover Animations:** Staggered `IntersectionObserver` reveal transitions, hero entrance animations, card hover zoom, and `prefers-reduced-motion` support.
- **Interactive Booking Form:** Clicking any car's **Rent** button pre-selects that vehicle in the booking dropdown, scrolls smoothly to `#contact`, and validates email input before showing confirmation feedback.

---

## Fleet & Pricing

| Vehicle | Discount | Original Price | Rental Price | Daily Limit | Extra Distance Charge |
|---|---|---|---|---|---|
| **MG HS** | `20% OFF` | `₹6,250` | `₹4,999` | `50 km/Day` | `₹24/km` (excl. tax) |
| **Mahindra XUV700** | `15% OFF` | `₹5,050` | `₹4,299` | `50 km/Day` | `₹24/km` (excl. tax) |
| **BMW M3** | `20% OFF` | `₹7,499` | `₹5,999` | `70 km/Day` | `₹25/km` (excl. tax) |
| **Ford Mustang** | `15% OFF` | `₹6,250` | `₹5,299` | `60 km/Day` | `₹26/km` (excl. tax) |
| **Rolls-Royce Cullinan** | `15% OFF` | `₹9,999` | `₹8,499` | `40 km/Day` | `₹34/km` (excl. tax) |
| **Tesla Model X** | `20% OFF` | `₹9,650` | `₹7,699` | `50 km/Day` | `₹20/km` (excl. tax) |

---

## Tech Stack

- **Markup:** Semantic HTML5
- **Styling:** CSS3 (CSS Grid, Flexbox, Custom Properties, Keyframe & Scroll Transitions)
- **Interactivity:** Vanilla JavaScript (`IntersectionObserver`, DOM events, form validation)
- **Typography:** Google Fonts (`Montserrat` & `Open Sans`)

---

## Project Structure

```text
Landing_Page_-Renting-a-Car/
│
├── index.html                  # Main HTML5 landing page
├── README.md                   # Project documentation
├── LICENSE                     # MIT License
├── .gitignore                  # OS & editor ignore rules
│
├── css/
│   └── style.css               # Responsive styles, bento grid & animations
│
├── js/
│   └── script.js               # Mobile menu, scroll reveal & booking form logic
│
├── assets/
│   ├── favicon.svg             # Custom Spark Car Rental SVG favicon
│   ├── images/                 # Brand logo, hero graphic, car photos & spec icons
│   └── video/
│       └── Comapny Video Clip.mp4
│
└── screenshot/                 # UI screenshot
    └── desktop-hero.png
```

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/rrrsahil/Landing_Page_-Renting-a-Car.git
cd Landing_Page_-Renting-a-Car
```

### 2. Run locally

Open `index.html` directly in your browser, or serve it with Python's built-in HTTP server:

```bash
python -m http.server 8000
```

Then visit `http://127.0.0.1:8000`.

---

## How to Use

1. Open the landing page in your browser.
2. Browse **About Us**, **Our Fleet**, **Our Service**, and **Benefits** using the top navigation bar.
3. Click **Rent** on any vehicle card to automatically select that car in the **Contact & Booking** section.
4. Enter your email address and click **Know More** to submit your inquiry.

---

## License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

## Author

**Alok Pandit**

- GitHub: [@rrrsahil](https://github.com/rrrsahil)
