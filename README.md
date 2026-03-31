# Bit&Volt: E-Commerce Platform for Electronics & Accessories

## Executive Summary

This project features the development of a functional front-end architecture for **Bit&Volt**, a digital platform dedicated to the retail of electronics and technology accessories. Utilizing modern web technologies, the system integrates a component-based layout with responsive UI/UX principles to deliver an optimized user experience.

The software architecture was designed under **User-Centered Design (UCD)** principles and modular development practices, ensuring scalability, fluid navigation, and visual consistency across the entire commercial interface.

## Technical Stack

* **Core Structure:** HTML5 (Semantic markup, SEO optimization, and accessibility).
* **Styling & UI:** CSS3 (Flexbox/Grid architecture, responsive media queries, and global styling).
* **Logic & Execution:** JavaScript ES6+ (DOM manipulation, event handling, and dynamic UI control).
* **Environment:** Modern Web Browsers (Client-side execution).

---

## System Architecture & Logic

The platform operates via a modular execution flow to ensure code reusability and deterministic behavior during user interactions:

1. **Component Rendering Module:** Reusable structural elements are organized systematically within the `components` directory to maintain visual consistency across all views without code duplication.
2. **Routing & Navigation Engine:** Internal links and directory mapping seamlessly connect the `index.html` landing page with specialized product and informational views stored in the `pages` directory.
3. **Dynamic Presentation Layer:** JavaScript handles interactive elements, such as responsive mobile menus and UI toggles, providing immediate visual feedback to the user.

---

## Interface & Interaction Matrix

To ensure a seamless commercial user experience, the following event matrix was implemented for the interface logic:

| Detected Event | System Action | Visual Indicator |
| :--- | :--- | :--- |
| **Viewport < 768px** | Trigger mobile responsive layout | Collapse navigation into dynamic mobile menu |
| **Hover on Product/Element** | Initialize CSS transformation | Subtle scaling, color transitions, or shadow elevation |
| **Interactive UI Click** | Execute JS event listeners | State changes (e.g., active tabs, dynamic visibility) |

---

## File Architecture (Directory Mapping)

| Component | Path | Function |
| :--- | :--- | :--- |
| **Main Entry** | `index.html` | Application skeleton and primary landing storefront |
| **Modules** | `components/` | Reusable UI partials and architectural blocks |
| **Views** | `pages/` | Secondary HTML views (e.g., product details, catalogs) |
| **Styles** | `css/` | UI/UX visual formatting, animations, and responsiveness |
| **Logic** | `js/` | Core execution, event listeners, and dynamic UI control |
| **Static Assets** | `images/` | Graphical assets, product photos, and branding |

---

## How to Run

1. Clone the repository to your local machine using:
   `git clone https://github.com/HJLeslye/Bit-Volt.git`
2. Navigate to the project directory.
3. Open the `index.html` file directly in any modern web browser. No local server or dependencies are required for standard execution.

---

## Contact Details

> **Leslye Hernández Jiménez**
> *Engineering in Information and Communication Technologies*
>
> **LinkedIn**: [View Profile](https://www.linkedin.com/in/leslye-hern%C3%A1ndez-jim%C3%A9nez-5559403a6)
> **Email**: [hdezj.leslye@gmail.com](mailto:hdezj.leslye@gmail.com)

---
*Developed as a comprehensive web architecture prototype.*
