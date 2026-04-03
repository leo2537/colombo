# ServicesSection Specification

## Overview
- **Target file:** `src/components/ServicesSection.tsx`
- **Interaction model:** Static — 2×2 grid of image cards
- **Background:** Full-bleed images with dark overlay

## Visual Description
2×2 grid of large service cards. Each card:
- Full-bleed background image
- Dark semi-transparent overlay
- Centered title (Sixta font, large, white)
- Body text below title (centered, white)
- "MEHR DAZU" link with thin underline below it

## 4 Service Cards

### Card 1: Interior Design
- Background image: `/images/home-interior.webp` (warm beige room with shelving)
- Title: "Interior Design"
- Body: "Wir bieten Einrichtungsberatung, die Ästhetik, Charakter und Individualität vereint und Räume mit zeitloser Eleganz gestaltet, die Persönlichkeit und Wohlgefühl ausstrahlen."
- Link: "MEHR DAZU"

### Card 2: Licht & Konzept
- Background image: `/images/home-licht.webp` (dramatic lighting room)
- Title: "Licht & Konzept"
- Body: "Licht ist mehr als Funktion. Es formt Atmosphäre und Wohlbefinden. Mit Kreativität und Präzision gestalten wir Konzepte, die Räume im besten Licht erscheinen lassen."
- Link: "MEHR DAZU"

### Card 3: Hospitality & Care
- Background image: `/images/home-hospitality.webp` (warm restaurant/lounge)
- Title: "Hospitality & Care"
- Body: "Mit Leidenschaft für Design gestalten wir Räume für Gastronomie, Hotellerie und Gesundheitsbereich. Ästhetik und Funktionalität vereinen sich zu Orten, an denen sich Menschen wohlfühlen."
- Link: "MEHR DAZU"

### Card 4: Architektur & Planung
- Background image: `/images/home-architektur.webp` (modern architecture, lake view)
- Title: "Architektur & Planung"
- Body: "Wir unterstützen Architekt:innen und Innenarchitekt:innen mit exklusiven Angeboten, enger Zusammenarbeit und kreativen Lösungen für Projekte, die Visionen Wirklichkeit werden lassen."
- Link: "MEHR DAZU"

## DOM Structure
```
<section> (no extra padding, grid fills full width)
  <div.services-grid> (CSS grid 2×2)
    <div.service-card> × 4
      <div.card-bg> (background-image, absolute inset)
      <div.card-overlay> (dark overlay rgba(0,0,0,0.5))
      <div.card-content> (centered text)
        <h3.title> "Service Name"
        <p.body> "description text"
        <div.link-wrapper>
          <a> "MEHR DAZU"
          <div.underline> (thin line below link)
        </div>
      </div>
    </div>
  </div>
</section>
```

## Computed Styles

### Section
- padding: 0
- margin: 0

### Services grid
- display: grid
- grid-template-columns: 1fr 1fr
- grid-template-rows: 1fr 1fr
- width: 100%

### Service card
- position: relative
- height: 600px (half of viewport approximately)
- overflow: hidden
- display: flex
- align-items: center
- justify-content: center

### Card background image
- position: absolute
- inset: 0
- background-size: cover
- background-position: center
- background-repeat: no-repeat

### Dark overlay
- position: absolute
- inset: 0
- background: rgba(0, 0, 0, 0.5)
- z-index: 1

### Card content
- position: relative
- z-index: 2
- text-align: center
- padding: 40px
- max-width: 500px

### Card title
- font-family: "Sixta", Georgia, serif
- font-size: 40px
- color: #ffffff
- font-weight: 500
- margin-bottom: 20px
- line-height: 1.2

### Card body text
- font-family: "Arboria", sans-serif
- font-size: 15px
- color: #ffffff
- line-height: 1.7em
- margin-bottom: 25px

### "MEHR DAZU" link
- font-family: "Arboria", sans-serif
- font-size: 12px
- letter-spacing: 4px
- text-transform: uppercase
- color: #ffffff
- display: inline-block

### Underline below link
- width: 60px
- height: 1px or 2px
- background: #ffffff
- margin: 8px auto 0
- display: block

## Responsive Behavior
- **Desktop (1440px):** 2×2 grid, each card ~700px tall
- **Tablet (768px):** 2×2 grid, cards shorter (~400px)
- **Mobile (390px):** single column, each card ~350-400px tall
- **Breakpoint:** switches to single column at ~600px
