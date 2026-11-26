# Ankush Mandavkar — Personal Portfolio

A responsive, interactive personal portfolio website for **Ankush Mandavkar** (B.Sc. Information Technology undergraduate, Software Engineer, Web Developer, and UI/UX Designer).

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4
- **Motion**: Motion (`motion/react`) with `prefers-reduced-motion` compliance
- **Icons**: Lucide React
- **Typography**: Bricolage Grotesque, Playfair Display, JetBrains Mono

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server on port 3000:
   ```bash
   npm run dev
   ```

3. Type-check and build for production:
   ```bash
   npm run lint
   npm run build
   ```

## Project Structure

- `src/data/portfolioData.ts` — Resume-verified profile, education, skills, projects, and timeline data
- `src/components/Navbar.tsx` — Sticky 3-zone navigation with scroll spy and mobile drawer
- `src/components/Hero.tsx` — Asymmetric portrait hero with interactive 3D tilt, orbital SVG motif, and key academic/role highlights
- `src/components/About.tsx` — Editorial monograph summary of academic background and problem-solving approach
- `src/components/Skills.tsx` — Filterable technical skills matrix
- `src/components/Projects.tsx` & `src/components/ProjectPreviews.tsx` — Interactive project previews and detailed case study modal
- `src/components/DesignShowcase.tsx` — Interactive UI/UX Wireframe vs. Visual UI studio
- `src/components/Experience.tsx` — Education and project/leadership timeline
- `src/components/Contact.tsx` — Direct contact links, copy-to-clipboard actions, and inquiry composer
- `public/assets/aistudio/` — Profile portrait and downloadable PDF resume
