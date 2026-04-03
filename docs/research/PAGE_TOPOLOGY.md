# Page Topology — colombo-lafamiglia.ch

## Overall Layout
- Single-page scroll, no scroll-snap
- Fixed navigation header (z-index: 9999)
- Page flows top to bottom

## Sections (top to bottom)

| # | Name | File | Background | Interaction |
|---|------|------|------------|-------------|
| 0 | Nav/Header | Header.tsx | Transparent → pink #ffd0c3 on scroll | Fixed, hamburger menu |
| 1 | HeroSlider | HeroSlider.tsx | Full-bleed bg images with dark overlay | Auto-cycling slider (3 slides) |
| 2 | ColombosWelt | ColombosWelt.tsx | White | Static |
| 3 | StatsSection | StatsSection.tsx | White + pink box | Static |
| 4 | ServicesSection | ServicesSection.tsx | Full-bleed bg images | 2×2 grid, static |
| 5 | ProjectsSection | ProjectsSection.tsx | White header + dark slider | Swiper slider (5 projects) |
| 6 | NewsSection | NewsSection.tsx | White | Static |
| 7 | InstagramSection | InstagramSection.tsx | #f6f6f6 | Static grid |
| 8 | NewsletterSection | NewsletterSection.tsx | #ff7e70 (salmon) | Form |
| 9 | CTASection | CTASection.tsx | #000000 (black) | Static |
| 10 | Footer | Footer.tsx | #000000 (black) | Static |

## Sticky Elements
- Header: fixed, z-index 9999
- Back-to-top button: appears after scrolling

## Z-index Layers
- Header: 9999
- Slider overlays: standard stacking
- Back-to-top: ~1000
