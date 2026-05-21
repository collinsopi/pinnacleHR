# Next.js Landing Pages Content Plan (PinnacleHR)

## Information Gathered
- Current pages exist but are mostly placeholders:
  - `apps/web/app/page.tsx` (Home)
  - `apps/web/app/services/page.tsx`
  - `apps/web/app/about/page.tsx`
  - `apps/web/app/careers/page.tsx`
  - `apps/web/app/contact/page.tsx`
  - `apps/web/app/blog/page.tsx`
  - `apps/web/app/faq/page.tsx`
  - `apps/web/app/privacy-policy/page.tsx`
  - `apps/web/app/terms/page.tsx`
- `apps/web/app/layout.tsx` already has a header navigation menu.

## Plan
Update each page to include non-placeholder, professional HR SaaS marketing content that matches the requirements:

1. `apps/web/app/page.tsx` (Landing)
   - Hero with CTA buttons (e.g., “Explore careers”, “Talk to sales”)
   - Company introduction + featured jobs (static sample cards)
   - Services section (3–6 cards)
   - Testimonials (3 quotes)
   - Statistics section (4 metrics)
   - Services/Recruitment CTA band
   - Contact form section (non-functional submit; basic UI)
   - Newsletter subscription section (UI only)

2. `apps/web/app/services/page.tsx`
   - Services overview + detailed service cards (Recruitment, HR Management, Interview Coaching, Resume Review, Learning Resources, Performance & Analytics)

3. `apps/web/app/about/page.tsx`
   - Company story, mission, values, and leadership metrics (static)

4. `apps/web/app/careers/page.tsx`
   - Careers intro + open roles list (static)
   - CTA to apply (UI only)

5. `apps/web/app/contact/page.tsx`
   - Contact details + contact form UI
   - FAQ mini-links (anchor links) or guidance text

6. `apps/web/app/blog/page.tsx`
   - Blog listing cards (static) + category filters (UI)

7. `apps/web/app/faq/page.tsx`
   - Accordion-style FAQ entries (static) for key topics

8. `apps/web/app/privacy-policy/page.tsx`
   - Basic privacy policy placeholder text formatted as sections

9. `apps/web/app/terms/page.tsx`
   - Basic terms & conditions placeholder text formatted as sections

## Dependent Files to be edited
- `apps/web/app/page.tsx`
- `apps/web/app/services/page.tsx`
- `apps/web/app/about/page.tsx`
- `apps/web/app/careers/page.tsx`
- `apps/web/app/contact/page.tsx`
- `apps/web/app/blog/page.tsx`
- `apps/web/app/faq/page.tsx`
- `apps/web/app/privacy-policy/page.tsx`
- `apps/web/app/terms/page.tsx`

## Followup steps after editing
- Verify all pages render (curl 200 for each route).
- Manually check navigation links in browser.


