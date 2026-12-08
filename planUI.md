# UI Redesign Plan

Based on issue #2: [Redesign the portfolio UI with a distinctive, polished visual system](https://github.com/PashamShivanaguReddy/pasham-shivanagu-reddy-portfolio/issues/2)

## Goal

Refresh the existing single-page portfolio with a distinctive, cohesive visual identity and clearer content hierarchy. Keep the current React and custom CSS stack, preserve the portfolio content and behavior, and avoid excessive decorative effects.

## Plan

1. Establish the visual direction
   - Choose a focused color palette, typography, spacing scale, and surface treatments.
   - Define consistent styles for headings, body text, buttons, links, cards, and section spacing.
   - Use a clear visual hierarchy and generous space rather than adding more decoration.

2. Refine the page framework
   - Update global styles and shared layout rules in `src/App.css`.
   - Improve section-title, container, and card consistency across the page.
   - Keep the existing section order and anchor IDs.

3. Improve navigation and hero
   - Make the desktop and mobile navigation clear, usable, and visually consistent.
   - Strengthen the hero’s name, role, introduction, and primary/secondary actions.
   - Ensure the mobile menu remains operable by keyboard and touch.

4. Rework content-section hierarchy
   - Refine About and Education readability.
   - Make Experience and Projects easier to scan, with stronger distinction between titles, metadata, descriptions, and links.
   - Improve Skills and achievement grouping without changing the displayed portfolio information.
   - Align Contact and Footer with the same visual system.

5. Address responsive behavior and accessibility
   - Check layouts at narrow mobile, tablet, and desktop widths; prevent overflow and clipped content.
   - Provide adequate text and control contrast, semantic structure, keyboard access, and visible focus states.
   - Keep animation purposeful and non-essential; reduce or remove it when `prefers-reduced-motion` is enabled.

6. Verify behavior and finish
   - Confirm all navigation anchors, project/social links, resume link, and contact form behavior still work.
   - Review the result in mobile and desktop viewports.
   - Run the production build and address issues caused by the redesign.

## Main files

- `src/App.css` for the shared visual system, layout, responsive rules, and motion.
- `src/components/Header.jsx` and `src/components/Hero.jsx` for navigation and the first impression.
- `src/components/About.jsx`, `src/components/Experience.jsx`, `src/components/Projects.jsx`, and `src/components/Skills.jsx` for content hierarchy.
- `src/components/Contact.jsx` and `src/components/Footer.jsx` for contact and closing sections.

## Constraints

- Preserve existing content, links, section anchors, and contact form behavior.
- Do not add a UI framework or dependency unless it is clearly justified.
- Prefer a cohesive, polished design over generic portfolio patterns or excessive glow, gradients, and animation.

## Implementation update

The redesign and requested portfolio updates are implemented:

- Applied the dark, lime-accented visual system and refined the hero heading so the name wraps naturally on desktop.
- Added a six-card hero highlights carousel with previous/next and indicator controls, pause/resume, and reduced-motion support.
- Added the ATM Cash Flow Optimization Platform project and the onsite Samyama.ai internship with its logo.
- Added interactions for education, project source links, skill progress bars, achievement links, and contact details.
- Updated the Open Resume button to the current Google Drive link.
- Verified the production build and checked the page at mobile, tablet, and desktop widths. The project currently has no automated test files.
