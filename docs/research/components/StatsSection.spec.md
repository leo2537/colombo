# StatsSection Specification

## Overview
- **Target file:** `src/components/StatsSection.tsx`
- **Interaction model:** Static
- **Background:** White

## Visual Description
Two-part section:
1. **Top area**: Large square image (showroom photo) on the LEFT, pink/peach box on the RIGHT (overlapping the image bottom slightly)
2. **Bottom area**: Three stats in a row: "56 PROJEKTE", "2 SHOWROOM", "72 MARKEN"

The pink box overlaps from the right side of the image area, extending down.

## DOM Structure
```
<section> (white bg)
  <div.image-stats-row> (flex row, desktop)
    <div.image-col> (left, ~65% width)
      <img src="/images/meridiani-featured.jpg" />
    </div>
    <div.pink-box> (right ~40%, pink bg, extends below image)
      <p>body text</p>
      <a>"ÜBER UNS" + underline</a>
    </div>
  </div>
  <div.stats-row> (flex row, 3 columns)
    <div.stat>
      <span.number>"56"</span>
      <span.label>"PROJEKTE"</span>
    </div>
    <div.stat>
      <span.number>"2"</span>
      <span.label>"SHOWROOM"</span>
    </div>
    <div.stat>
      <span.number>"72"</span>
      <span.label>"MARKEN"</span>
    </div>
  </div>
</section>
```

## Computed Styles

### Section
- background-color: #ffffff
- padding: 0 (no top padding, image flush after Colombo's Welt section)

### Image container (left column)
- width: ~65% of section width
- position: relative

### Image
- width: 100%
- height: 600px (or auto)
- object-fit: cover

### Pink box (right column)
- background-color: #ffd0c3 (rgb(255, 208, 195))
- padding: 50px 50px
- width: ~40%
- position: relative (or with negative margin to overlap)
- align-self: flex-end (sits at bottom of image)

### Pink box body text
- font-family: "Arboria", sans-serif
- font-size: 18px
- line-height: 1.8em
- color: #000000 (darker on pink bg)

### "ÜBER UNS" link
- font-family: "Arboria", sans-serif
- font-size: 12px
- letter-spacing: 4px
- text-transform: uppercase
- color: #000000
- display: block
- margin-top: 30px
- position: relative

### "ÜBER UNS" underline decoration
- After the text: thin line (~80px) below, left-aligned
- border-bottom or ::after pseudo-element

### Stats row
- display: flex (or grid 3-col)
- padding: 60px 40px
- max-width: 1080px
- margin: 0 auto
- justify-content: flex-start
- gap: 80px (or space-evenly in left portion)
- Only occupies left ~65% of width (aligns with image column)

### Individual stat
- display: flex
- flex-direction: column
- gap: 10px

### Stat number
- font-family: "Sixta", serif
- font-size: 64px (very large)
- color: #000000
- font-weight: 500
- line-height: 1

### Stat label
- font-family: "Arboria", sans-serif
- font-size: 12px
- letter-spacing: 4px
- text-transform: uppercase
- color: #666666

## Text Content (verbatim)
Pink box text: "Dank unserer Designkompetenz entstehen Räume, die Stil und Behaglichkeit vereinen und Häuser in Zuhause verwandeln."

Pink box link: "ÜBER UNS"

Stats: 56 PROJEKTE | 2 SHOWROOM | 72 MARKEN

## Assets
- Showroom image: `public/images/meridiani-featured.jpg`

## Responsive Behavior
- **Desktop:** image left 65%, pink box right, stats in 3-col row
- **Mobile (390px):** image full-width, pink box full-width below, stats stack or 3-col at smaller sizes
