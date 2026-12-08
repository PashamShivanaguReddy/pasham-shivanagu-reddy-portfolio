# Pasham Shivanagu Reddy — Portfolio

A responsive, single-page portfolio built with React and custom CSS. It presents education, experience, projects, skills, achievements, and contact options in a dark, lime-accented visual design.

## Live site

[View the portfolio](https://pasham-shivanagu-reddy-portfolio-1i.vercel.app/)

## Features

- **Home:** Rotating role title and a six-card portfolio highlights carousel with manual controls, pause/resume, and reduced-motion support.
- **About and Education:** Personal introduction, education details, and a link to contact.
- **Experience:** Open-source contribution and internships, including the onsite Samyama.ai internship.
- **Projects:** GitHub and demo links, including the ATM Cash Flow Optimization Platform.
- **Skills and achievements:** Scroll-triggered skill bars and links to achievement profiles.
- **Contact:** Clickable phone and email details; the form opens a prefilled email in the visitor’s mail app.
- **Accessibility and responsive layout:** Skip link, visible keyboard focus, labeled form fields, and layouts for mobile through desktop.

## Tech stack

- React 18
- Create React App (`react-scripts` 5)
- Custom CSS
- Vercel deployment

## Project structure

```text
public/
  index.html
  samyama-logo.webp
src/
  components/
    About.jsx
    Contact.jsx
    Experience.jsx
    Footer.jsx
    Header.jsx
    Hero.jsx
    Projects.jsx
    Skills.jsx
  App.css
  App.jsx
  index.jsx
package.json
```

## Run locally

Install dependencies and start the development server:

```bash
npm install
npm start
```

The server stays running while you work. Open [http://localhost:3000](http://localhost:3000) in a browser.

Create a production build with:

```bash
npm run build
```
