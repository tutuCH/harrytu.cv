# Harry Tu Portfolio

A modern portfolio website built with Next.js 15, TypeScript, and Tailwind CSS, generated from a Pencil design file.

## Features

- 🎨 Developer-themed terminal/code aesthetic
- ⚡ Built with Next.js 15 (App Router)
- 🎯 TypeScript for type safety
- 💨 Tailwind CSS for styling
- 🔤 Custom fonts: JetBrains Mono & IBM Plex Mono
- 📱 Fully responsive design
- 🎭 CSS variables for theming

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
harrytu.cv/
├── app/
│   ├── layout.tsx      # Root layout with font configuration
│   ├── page.tsx        # Main page integrating all sections
│   └── globals.css     # Global styles and CSS variables
├── components/
│   └── sections/       # Page sections
│       ├── Header.tsx
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── TechStack.tsx
│       ├── FeaturedProject.tsx
│       ├── Experience.tsx
│       ├── Certifications.tsx
│       └── Footer.tsx
├── harry_cv.pen        # Original Pencil design file
└── package.json
```

## Design System

### Color Palette

- **Background**: Dark theme (#0A0A0A, #0F0F0F)
- **Primary**: Green (#10B981)
- **Text**: White (#FAFAFA), Gray shades
- **Accent**: Purple (#8B5CF6)
- **Border**: Dark gray (#1F1F1F)

### Typography

- **Primary Font**: JetBrains Mono (headings, code-style text)
- **Secondary Font**: IBM Plex Mono (body text)

## Customization

### Update Content

Edit the component files in `components/sections/` to update:
- Personal information
- Projects
- Experience
- Certifications

### Update Colors

Modify CSS variables in `app/globals.css`:

```css
:root {
  --bg-page: #0A0A0A;
  --green-primary: #10B981;
  /* ... other variables */
}
```

### Update Fonts

Change font configuration in `app/layout.tsx`.

## Technologies

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Google Fonts (JetBrains Mono, IBM Plex Mono)

## License

MIT
