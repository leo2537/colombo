# InstagramSection Specification

## Overview
- **Target file:** `src/components/InstagramSection.tsx`
- **Interaction model:** Static — 3-column image grid
- **Background:** #f6f6f6 (light grey)

## Visual Description
- Light grey background section
- Left-aligned title: "Folge uns auf Instagram" (large, Sixta font)
- 3-column equal grid of Instagram photos (portrait-oriented, tall)
- Below grid: "FOLLOW US ON INSTAGRAM" dark button (centered)

## DOM Structure
```
<section> (bg: #f6f6f6)
  <div.container>
    <h2.section-title>"Folge uns auf Instagram"</h2>
    <div.instagram-grid> (3 col)
      <div.ig-card> × 3
        <img src="[instagram image]" />
      </div>
    </div>
    <div.follow-btn>
      <a.btn-dark>"FOLLOW US ON INSTAGRAM"</a>
    </div>
  </div>
</section>
```

## Instagram Images (3 photos from Trustindex feed)
Photo 1: People toasting wine glasses at sunset rooftop — warm lifestyle scene
Photo 2: Woman on green sofa/couch on a tennis court — furniture product scene
Photo 3: Hand holding architectural poster of lamp "Colombo Lichtatelier Eröffnung"

Note: Since these are external Trustindex feed images that may change, use placeholder images from the public/images folder or the actual CDN URLs:
- `https://cdn.trustindex.io/feed/Instagram/80/c3/80c3f0afeed2f2f0aa16e4870fb7001583d6064e/0.webp`
- `https://cdn.trustindex.io/feed/Instagram/d4/24/d424249a2e9008ff3b93a299c1959a1f4f6b0b69/0.webp`
- `https://cdn.trustindex.io/feed/Instagram/00/53/005351030cd8c66e0db1e3b2fceb10698898d2c0/0.webp`

Use <img> with these external CDN URLs directly (no Next.js Image optimization needed).

## Computed Styles

### Section
- background-color: #f6f6f6
- padding: 80px 40px

### Container
- max-width: 1080px
- margin: 0 auto

### Section title
- font-family: "Sixta", serif
- font-size: 48px
- color: #000000
- font-weight: 500
- margin-bottom: 50px
- text-align: left (NOT centered — left aligned)

### Instagram grid
- display: grid
- grid-template-columns: 1fr 1fr 1fr
- gap: 20px
- margin-bottom: 50px

### Individual card
- position: relative
- overflow: hidden
- background: #e0e0e0 (placeholder)
- border: 1px solid rgba(0,0,0,0.1)
- padding: 10px

### Card image
- width: 100%
- height: auto
- display: block
- aspect-ratio: 4/5 (portrait)
- object-fit: cover

### "FOLLOW US ON INSTAGRAM" button
- background-color: #000000
- color: #ffffff
- font-family: "Arboria", sans-serif
- font-size: 12px
- letter-spacing: 4px
- text-transform: uppercase
- padding: 15px 40px
- display: block
- margin: 0 auto
- text-align: center
- cursor: pointer

## Text Content
Title: "Folge uns auf Instagram"
Button: "FOLLOW US ON INSTAGRAM"

## Responsive Behavior
- **Desktop:** 3-column grid, title large (48px)
- **Tablet:** 3-column maintained
- **Mobile:** single column or 2-column, title smaller (28px)
