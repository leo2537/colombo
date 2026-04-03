# ColombosWelt Section Specification

## Overview
- **Target file:** `src/components/ColombosWelt.tsx`
- **Interaction model:** Static
- **Background:** White (#ffffff)

## Visual Description
White section with centered content:
1. Section label: "COLOMBO'S WELT" (uppercase, small caps letter-spacing, centered)
2. Thin horizontal divider line (~80px wide) below the label
3. Large body paragraph text (centered, wide max-width)

## DOM Structure
```
<section> (white bg, generous vertical padding)
  <div> (container, max-width ~1080px, mx-auto, text-center)
    <h4 or p.label> "COLOMBO'S WELT" (section label)
    <div.divider> (thin hr/line)
    <p> (large body text paragraph)
  </div>
</section>
```

## Computed Styles

### Section container
- background-color: #ffffff
- padding: 80px 40px (top/bottom ~80px)

### Inner container
- max-width: 1080px
- margin: 0 auto
- text-align: center

### Section label "COLOMBO'S WELT"
- font-family: "Arboria", sans-serif
- font-size: 13px
- letter-spacing: 4px
- text-transform: uppercase
- color: #666666
- margin-bottom: 20px

### Divider line
- width: 80px
- height: 2px
- background: #000000
- margin: 0 auto 50px

### Body paragraph
- font-family: "Arboria", "Open Sans", sans-serif
- font-size: 18px
- line-height: 1.8em
- color: #666666
- max-width: 900px
- margin: 0 auto
- text-align: center

## Text Content (verbatim)
Label: "COLOMBO'S WELT"

Paragraph: "Als Wohnungsexpert:innen gestalten wir für unsere Kund:innen stilvolle Lebensräume mit aussergewöhnlichem Charakter und individuellem Stil. Hinter jedem Projekt steht ein eingespieltes Team, das mit Leidenschaft, Vertrauen, Freiheit, Freude und echter Zugehörigkeit zusammenarbeitet, denn nur so entstehen Räume, die inspirieren und begeistern."

## Responsive Behavior
- **Desktop:** paragraph font-size 18px, max-width 900px
- **Mobile (390px):** font-size 16px, padding 50px 20px
