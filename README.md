# Priyadarsini Saravanane — Full-Stack & AI Engineer

A responsive, single-page portfolio showcasing Priyadarsini Saravanane's work across full-stack engineering, AI/ML, data systems, and cloud deployment.

The experience is built around a scroll-driven portrait animation and presents selected projects alongside their architecture, an end-to-end engineering pipeline, technical skills, experience, and education.

## Portfolio highlights

- **Scroll-driven visual:** A canvas animation scrubs through 94 WebP frames as visitors move through the page. The animation respects the visitor's reduced-motion preference.
- **Project case studies:** Explore NeuronNook, Nexus-Lab, and RakshaYatra, including project summaries, technology stacks, repository links, and architecture details.
- **Engineering pipeline:** Browse the work from data modeling and ML through APIs and deployment, with links to related projects.
- **Experience and skills:** Review technical skills, internship experience, education, and certifications.
- **Contact and resume views:** Open an in-page resume summary or send a message through EmailJS.
- **Responsive interface:** Layouts adapt across screen sizes, with keyboard-accessible dialogs and reduced-motion support.

## Built with

- React 19 and TypeScript
- Vite
- Tailwind CSS 4
- Lucide React

## Getting started

### Requirements

- Node.js 20.19+ or 22.12+
- npm

### Install and run

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Configure contact form

Create an EmailJS service and email template, then set the following values in `.env` (copy `.env.example` as a starting point):

```env
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

Configure the EmailJS template to use `from_name`, `from_email`, `reply_to`, `inquiry_type`, and `message`. The public key is intended for browser use; do not put private credentials in `VITE_` variables. Restart the dev server after changing `.env`.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server on port 3000. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. Run `npm run build` first. |
| `npm run lint` | Run the TypeScript compiler without emitting files. |

## Project structure

```text
public/
  frames/                 Scroll-animation image frames
src/
  components/             Navigation, project cards, and dialogs
  data/portfolioData.ts   Portfolio profile, projects, and skills
  App.tsx                 Page sections and interactions
  index.css               Global styles
  main.tsx                React application entry point
index.html                Document metadata and application root
vite.config.ts            Vite, React, and Tailwind configuration
```

## Updating portfolio content

Profile details, project descriptions, links, skills, and pipeline phases are defined in [`src/data/portfolioData.ts`](src/data/portfolioData.ts). The page layout and interactive sections are in [`src/App.tsx`](src/App.tsx), and the scroll animation frames are stored in `public/frames/`.

## Contact

- **Email:** [priyadarsinisaravanane@gmail.com](mailto:priyadarsinisaravanane@gmail.com)
- **GitHub:** [PriyadarsiniSaravanane](https://github.com/PriyadarsiniSaravanane)
- **LinkedIn:** [priyadarsini-saravanane](https://linkedin.com/in/priyadarsini-saravanane)