# Personal Portfolio Website

This is Task 2 of Level 1 in the AICTE Oasis Infobyte Web Development Internship. It is my personal developer portfolio website built to present my profile, technical skills, internship deliverables, featured projects, resume download, and contact details.

## Folder Structure

```text
WebDev-L1-Portfolio/
├── index.html
├── style.css
├── script.js
├── profile.png
└── Resume Parsoya Sawan.pdf
```

## Tech Used

- **HTML5:** Semantic structure across seven main sections
- **CSS3:** Custom properties, dark slate palette, glass-style cards, Flexbox, Grid, and responsive breakpoints
- **Vanilla JavaScript:** Navigation controls, scroll spy, scroll reveal animations, and copy-to-clipboard toast feedback
- **External Assets:** Google Fonts (Inter, Outfit, Fira Code) and Font Awesome icons

## Page Sections

- **Navbar:** Fixed navigation bar with PS. logo, section links, Contact Me button, and mobile hamburger menu
- **Hero:** Introduction, GitHub and LinkedIn links, downloadable PDF resume button, summary stats, and framed profile image with floating tech badges
- **About Me:** Core philosophy, AWS Cloud Practitioner badge, academic background, and personal interests
- **Technical Arsenal:** Six skill cards covering AWS Cloud Operations, Frontend Web Design, JavaScript and UI Logic, Backend Architecture, Relational Databases, and System Design
- **Internship Showcase:** Three Level 1 task cards (Landing Page, Personal Portfolio, and Temperature Converter) with deliverable checklists
- **Featured Projects:** Three project cards (Occworld Trade and Policy Review, Alpha TMS Architecture, and JATAYU TECHNOLOGY Vehicle System)
- **Contact:** Direct email and phone cards with copy buttons, location details, and quick connect banner
- **Footer:** Brand summary, navigation links, social channels, and Back to Top button

## How It Works

1. **Initialization:** On DOMContentLoaded, script.js collects all DOM elements for navigation, sections, reveal blocks, copy buttons, and toast notifications.
2. **Mobile Menu Flow:** Clicking the hamburger button toggles the mobile drawer and locks body scroll; clicking a nav link, clicking outside, or pressing Escape closes it.
3. **Scroll Tracking:** Scrolling past 40px adds the scrolled style to the navbar, scrolling past 450px reveals the Back to Top button, and the scroll spy highlights the active section link in the navbar.
4. **Reveal Animations:** IntersectionObserver watches elements with the reveal class and activates their entrance transition as they enter the viewport, with a fallback for unsupported browsers.
5. **Smooth Scroll Offset:** Clicking internal anchor links scrolls smoothly to the target section while subtracting the fixed navbar height so headings are not hidden behind the header.
6. **Copy Feedback:** Clicking Copy on email or phone uses navigator.clipboard (with a hidden textarea fallback) and displays a temporary toast notification for 2.8 seconds.

## How to Run

Open index.html in any modern web browser, or view the live version via GitHub Pages.

## Internship Details

- **Program:** AICTE Oasis Infobyte Internship
- **Level and Task:** Level 1 - Task 2 (Personal Portfolio)
- **Author:** Parsoya Sawan J.
