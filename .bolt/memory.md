# Project memory

## Product intent & audience

- Landing page for psychologist **Polyana Fernandes da Silva Oliveira** (CRP-12/31572).
- Audience: potential clients seeking psychological care, primarily mobile users.
- Goal: present her clinical approach (TCC), professional trajectory, and contact channels; facilitate WhatsApp/email contact.
- Language: Brazilian Portuguese throughout the UI.

## Brand personality & voice

- Warm, professional, natural — not overly technical, not salesy.
- Ethical and transparent: no promises of results/cure, no sensationalism, no fake testimonials/reviews/stats, no exploitation of suffering.
- Academic experiences framed as formative trajectory, not current specializations or professional ties.

## Visual design & UX direction

- Aesthetic: abstract, organic, sophisticated; soft lines, circles, very subtle botanical motifs; **no generic stock photos of people/offices**.
- Brand palette inferred from provided logos: dark navy/teal-green section backgrounds with white text; light/neutral sections elsewhere.
- Single-page layout with anchor navigation; vertical reflow on mobile.
- Mobile-first, fluid layout, no horizontal scroll; responsive typography; adequate touch targets.
- Functional mobile menu with smooth transitions; keyboard accessible; visible hover/focus states.
- Subtle animations: fade-in on scroll, small vertical shifts, button transitions, discrete motion on organic elements; must respect `prefers-reduced-motion` and remain elegant when disabled.
- Floating WhatsApp button (bottom-right, discreet, responsive).
- Icons from **lucide-react** only (WhatsApp/email/contact icons).
- Components: shadcn/ui + Tailwind; no extra UI/icon packages.

## Decisions, constraints & rationale

- Tech: Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, lucide-react.
- `"use client"` directive required on any component using hooks to avoid SSR/Server Component errors; avoid hydration attribute warnings.
- Contacts are official:
  - WhatsApp: `https://wa.me/5548991854577`, pre-filled message: "Olá, Polyana! Encontrei seu site e gostaria de obter mais informações sobre o atendimento psicológico."
  - Email: `psi.polyanafernandes@gmail.com` (mailto link).
- No invented data: no fake addresses, maps, dates, institutions, testimonials, reviews, counters, or statistics.
- No forms requesting sensitive clinical/health info.
- SEO: title "Polyana Fernandes | Psicóloga — CRP-12/31572", meta description, Open Graph tags, semantic HTML, correct H1/H2/H3 hierarchy, alt text on images.
- Footer includes light logo variant, full name, "Psicóloga", CRP, WhatsApp, email, nav links, auto-updated copyright year, and discreet disclaimer: "Este site tem caráter informativo e não substitui o acompanhamento psicológico."
- Build/type-check passed clean; only non-blocking Next.js warning about OG image base domain.

## Open questions & assumptions

- Brand logo files were referenced as "sent" but exact assets/hex values not confirmed in code; palette is inferred from logos.
- Favicon may not yet exist as an appropriate file; OG image domain warning remains.
- No structured/location data should be added unless real info is provided later.