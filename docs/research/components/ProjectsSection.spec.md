# ProjectsSection Specification

## Overview
- **Target file:** `src/components/ProjectsSection.tsx`
- **Interaction model:** Click-driven slider — Swiper with 5 project slides
- **Background:** White for header, images for slider

## Visual Description
Two sub-sections:
1. **Header row**: Section title "UNSERE PROJEKTE" + body text (left ~50%), numbered pagination (right)  
2. **Projects slider**: Full-width slides, each a large background image with centered title/button overlay
3. **Below slider**: "ALLE PROJEKTE" black button centered

## Header Area

### Left side
- Label: "UNSERE PROJEKTE" (uppercase, letter-spaced)  
- Body: "Ausgewählte Projekte, die unsere Leidenschaft für Design, Qualität und Individualität widerspiegeln. Jeder Raum ist einzigartig, geprägt von Stil, Charakter und Liebe zum Detail."

### Right side (pagination numbers)
- Shows "1 2 3 4 5" clickable numbers OR "1/5" current/total
- Numbers are clickable to navigate slides

## Project Slides (5 total)

### Slide 1: Hotel Saratz
- Background: `/images/projekt-hotel-saratz.jpg`
- Title: "Projekt Hotel Saratz"
- Button: "ENTDECKEN"

### Slide 2: Fortimo
- Background: `/images/projekt-fortimo.jpg`
- Title: "Projekt Fortimo"
- Button: "ENTDECKEN"

### Slide 3: Fitnessstudio
- Background: `/images/projekt-fitnessstudio.jpg`
- Title: "Projekt Fitnessstudio"
- Button: "ENTDECKEN"

### Slide 4: Boathouse Kehrsiten
- Background: `/images/projekt-boathouse-kehrsiten.jpg`
- Title: "Projekt Boathouse Kehrsiten"
- Button: "ENTDECKEN"

### Slide 5: Fürigen
- Background: `/images/projekt-fuerigen.jpg`
- Title: "Projekt in Fürigen"
- Button: "ENTDECKEN"

## DOM Structure
```
<section>
  <div.projects-header> (flex row: left text + right pagination)
    <div.header-left>
      <p.label>"UNSERE PROJEKTE"</p>
      <p.body>description text</p>
    </div>
    <div.header-right>
      <span.page-num> "1 2 3 4 5" (clickable)
    </div>
  </div>

  <div.projects-slider> (relative, overflow hidden)
    <div.slides-track> (flex, transition: transform)
      <div.slide> × 5
        <div.slide-bg> (background-image)
        <div.slide-overlay> (dark semi-transparent)
        <div.slide-content> (centered)
          <h3.title>
          <div.btn-wrapper>
            <a.btn>"ENTDECKEN"</a>
            <div.underline>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div.all-projects-btn>
    <a.btn-dark>"ALLE PROJEKTE"</a>
  </div>
</section>
```

## Computed Styles

### Section
- background-color: #ffffff
- padding: 80px 0 60px

### Projects header area
- display: flex
- justify-content: space-between
- align-items: flex-start
- padding: 0 40px 50px
- max-width: 1080px
- margin: 0 auto

### Section label "UNSERE PROJEKTE"
- font-family: "Arboria", sans-serif
- font-size: 13px
- letter-spacing: 4px
- text-transform: uppercase
- color: #666666
- margin-bottom: 20px

### Description text
- font-family: "Arboria", sans-serif
- font-size: 16px
- line-height: 1.7em
- color: #666666
- max-width: 500px

### Pagination numbers
- font-family: "Arboria", sans-serif
- font-size: 14px
- color: #666666
- display: flex
- gap: 8px
- active number: color: #000000, font-weight: bold

### Project slider container
- width: 100%
- overflow: hidden
- position: relative
- height: 600px

### Each slide
- width: 100% (one at a time)
- height: 600px
- background-size: cover
- background-position: center
- position: relative
- flex-shrink: 0

### Slide dark overlay
- position: absolute
- inset: 0
- background: rgba(0, 0, 0, 0.45)

### Slide content (center-bottom)
- position: absolute
- left: 50%
- top: 50%
- transform: translate(-50%, -50%)
- text-align: center
- background: rgba(0, 0, 0, 0.45) (extra dark box around content)
- padding: 30px 60px

### Slide title
- font-family: "Sixta", serif
- font-size: 36px
- color: #ffffff
- font-weight: 500

### "ENTDECKEN" button/link
- font-family: "Arboria", sans-serif
- font-size: 12px
- letter-spacing: 4px
- text-transform: uppercase
- color: #ffffff
- display: inline-block
- margin-top: 15px

### Underline below ENTDECKEN
- width: 60px
- height: 1px
- background: #ffffff
- margin: 8px auto 0

### "ALLE PROJEKTE" button
- background-color: #000000
- color: #ffffff
- font-family: "Arboria", sans-serif
- font-size: 12px
- letter-spacing: 4px
- text-transform: uppercase
- padding: 15px 40px
- display: inline-block
- margin: 50px auto 0
- cursor: pointer

## Responsive Behavior
- **Desktop:** Full width slider, header in 2-col layout
- **Mobile:** Slider full width, header stacked, smaller title fonts
