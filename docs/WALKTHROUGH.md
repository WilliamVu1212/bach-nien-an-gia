# Bach Niên An Gia - Landing Page Walkthrough

Premium elderly home-care landing page built with React + Tailwind CSS.

## Final Result

![Hero Section](./hero_section.png)

## Design Highlights

| Feature | Implementation |
|---------|---------------|
| **Colors** | Warm terracotta `#A67C52`, sage green `#7A9E7E`, cream `#FDF8F3` |
| **Typography** | Lexend font, 18px+ body text for senior accessibility |
| **Contrast** | 7:1+ ratio (WCAG AAA compliant) |
| **Touch Targets** | 48px minimum for accessibility |

## Sections Built

### Hero
- Emotional headline: "Chăm Sóc Tận Tâm - An Vui Tuổi Già"
- Trust badges, floating stats cards, CTA buttons

### Services
- 6 care service cards with icons and feature lists

### Why Choose Us
- Stats (10+ years, 500+ caregivers, 5000+ families, 98% satisfaction)
- 6 trust reason cards, certification badges

### Testimonials
- Carousel with 4 family testimonials, star ratings

### Team
- 4 professional caregiver profiles

### Contact
- 24/7 hotline highlight, consultation form

### Footer
- Navigation links, social media, legal info

## Project Structure

```
bach-nien-an-gia/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── WhyChooseUs.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Team.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css (custom theme)
├── index.html
├── vite.config.js
└── package.json
```

## Running the Project

```bash
cd bach-nien-an-gia
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Browser Demo

![Landing Page Demo](./landing_page_demo.webp)
