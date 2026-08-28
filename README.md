# Alex Morgan — Personal Portfolio

A responsive personal portfolio built with React, Vite, and React Router.

## Features
- Home, Projects, About, and Contact routes
- Shared navbar/footer through a reusable `Layout` component
- Dynamic project cards rendered from the `projects` JavaScript array
- Client-side contact validation (name, email, minimum message length)
- Responsive layouts for mobile, tablet, and desktop
- No backend required

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Keeping shared UI consistent
The navbar and footer live in one reusable `Layout` component that wraps the entire router, so every page automatically receives the same shell. Navigation links are generated from a small path list instead of duplicating markup across pages. The visual system is centralized in `styles.css`, including spacing, typography, buttons, breakpoints, and shared component styles. This keeps page components focused on their unique content while making global UI changes easy to apply once.

## Video submission checklist
Record a 1–2 minute walkthrough at desktop width and then mobile width. Show Home → Projects → About → Contact, open the mobile menu, demonstrate the dynamic project cards, and submit the contact form once with invalid data so the validation messages are visible. Then show the successful validation state.

Suggested LinkedIn caption:
> Built and shipped a responsive personal portfolio with React + Vite 🚀
> 
> The site includes Home, Projects, About, and Contact pages, shared navigation/footer, dynamic project cards, client-side form validation, and responsive layouts across desktop and mobile.
> 
> Thanks to @Neurofive Solutions for the opportunity/challenge!
> 
> GitHub: [add your repository link]
