# HeroSlider Specification

## Overview
- **Target file:** `src/components/HeroSlider.tsx`
- **Interaction model:** Auto-cycling slider, 3 slides with dot navigation

## Visual Description
- Full viewport height (100vh) slider
- Each slide: full-bleed background image with dark semi-transparent overlay
- Center of slide: Large headline text (Sixta font, 58px, white) 
- Below text: CTA button with dark background
- Bottom: 3 dot indicators (salmon/coral color when active, grey when inactive)

## Slides Content (Hero)
Slide 1 (slider1.webp): 
- Background: `/images/slider1.webp` (beige/taupe interior room)
- Text: "Tauche ein in die Welt des stilvollen Wohnens und zeitlosen Designs."
- Button: "UNSERE NEUIGKEITEN" (black bg, white text)

Slide 2 (slider2.webp):
- Background: `/images/slider2.webp` (dark collectibles/figurines shelf)  
- Text: "Tauche ein in die Welt des stilvollen Wohnens und zeitlosen Designs."
- Button: "UNSERE NEUIGKEITEN" (black bg, white text)

Slide 3 (slider3.webp):
- Background: `/images/slider3.webp` (another interior)
- Text: "Tauche ein in die Welt des stilvollen Wohnens und zeitlosen Designs."
- Button: "UNSERE NEUIGKEITEN" (black bg, white text)

## Computed Styles

### Slider container
- position: relative
- width: 100%
- height: 100vh (full viewport)
- overflow: hidden

### Each slide
- position: absolute (or relative in flex)
- width: 100%
- height: 100%
- background-size: cover
- background-position: center center
- background-repeat: no-repeat

### Dark overlay on each slide
- position: absolute
- inset: 0
- background: rgba(32, 32, 32, 0.6)  ← exact value from computed styles

### Slide content (centered)
- position: absolute or flex center
- display: flex
- flex-direction: column
- align-items: center
- justify-content: center
- text-align: center
- padding: 0 40px
- z-index: 2

### Headline text (p element, using Sixta font)
- font-family: sixta-regular, Georgia, "Times New Roman", serif → use "Sixta"
- font-size: 58px
- color: rgb(255, 255, 255)
- font-weight: 500
- text-align: center
- line-height: 1.3em
- max-width: 900px

### CTA Button "UNSERE NEUIGKEITEN"
- background-color: rgb(0, 0, 0)
- color: rgb(255, 255, 255)
- padding: 6px 20px
- font-family: arboria-book → "Arboria"
- letter-spacing: 3.5px
- text-transform: uppercase
- font-size: 11px
- border: none
- cursor: pointer
- margin-top: 30px
- display: inline-block

### Dot indicators
- position: absolute
- bottom: 30px
- left: 50%
- transform: translateX(-50%)
- display: flex
- gap: 8px
- z-index: 10

### Each dot
- width: 10px
- height: 10px
- border-radius: 50%
- background: rgba(255,255,255,0.5) (inactive)
- active dot: background: #ff7e70 (salmon/coral color, matching site accent)
- cursor: pointer
- transition: background 0.3s ease

## States & Behaviors

### Auto-cycling
- Interval: ~4000ms (4 seconds between slides)
- Transition: cross-fade (opacity transition) or slide left
- Transition duration: 0.6s

### Dot click
- Click dot → jump to that slide

## Responsive Behavior
- **Desktop:** headline 58px, full viewport height
- **Mobile (390px):** headline ~32px, maintain full viewport height, button smaller

## Assets
- Slide 1: `public/images/slider1.webp`
- Slide 2: `public/images/slider2.webp`  
- Slide 3: `public/images/slider3.webp`
