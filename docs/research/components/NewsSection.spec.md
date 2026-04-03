# NewsSection Specification

## Overview
- **Target file:** `src/components/NewsSection.tsx`
- **Interaction model:** Static
- **Background:** White

## Visual Description
Two-column layout:
- Left: Article text content (title, excerpt, "WEITER LESEN →" link)
- Right: Article featured image

Below: "ALLE BEITRÄGE" dark button (centered)

## DOM Structure
```
<section>
  <div.section-header> (centered)
    <p.label>"NEWS & BLOG"</p>
  </div>
  <div.news-content> (flex row: text left, image right)
    <div.news-text> (left ~50%)
      <h3.article-title>"Neueröffnung Lichtatelier"</h3>
      <p.excerpt>long text...</p>
      <a.read-more>
        "WEITER LESEN" 
        <img src="/images/pfeil.svg" (arrow icon, 47x12px) />
      </a>
    </div>
    <div.news-image> (right ~50%)
      <img src="/images/news-lichtatelier.jpg" />
    </div>
  </div>
  <div.alle-btn> (centered)
    <a.btn-dark>"ALLE BEITRÄGE"</a>
  </div>
</section>
```

## Computed Styles

### Section
- background-color: #ffffff
- padding: 80px 40px

### Section header
- text-align: center
- margin-bottom: 60px

### Section label "NEWS & BLOG"
- font-family: "Arboria", sans-serif
- font-size: 13px
- letter-spacing: 4px
- text-transform: uppercase
- color: #666666

### News content row
- display: flex
- gap: 60px
- align-items: flex-start
- max-width: 1080px
- margin: 0 auto

### News text column (left)
- flex: 0 0 50%
- max-width: 50%

### Article title
- font-family: "Sixta", serif
- font-size: 28px
- color: #000000
- font-weight: 500
- margin-bottom: 25px
- line-height: 1.3

### Excerpt text
- font-family: "Arboria", sans-serif
- font-size: 15px
- line-height: 1.8em
- color: #666666

### "WEITER LESEN" link
- font-family: "Arboria", sans-serif
- font-size: 12px
- letter-spacing: 4px
- text-transform: uppercase
- color: #000000
- display: flex
- align-items: center
- gap: 12px
- margin-top: 30px

### Arrow SVG (pfeil.svg)
- width: 47px
- height: 12px
- display: inline-block

### News image column (right)
- flex: 0 0 50%
- max-width: 50%

### News image
- width: 100%
- height: auto
- display: block
- aspect-ratio: 16/9

### "ALLE BEITRÄGE" button
- background-color: #000000
- color: #ffffff
- font-family: "Arboria", sans-serif
- font-size: 12px
- letter-spacing: 4px
- text-transform: uppercase
- padding: 15px 40px
- display: inline-block
- margin-top: 60px

## Text Content (verbatim)
Label: "NEWS & BLOG"

Article title: "Neueröffnung Lichtatelier"

Excerpt: "Colombo Lichtatelier – Raum für Licht, Ideen und Atmosphäre Mit dem neuen Lichtatelier erweitert Colombo la famiglia AG sein Showroom-Konzept um eine eigenständige Kompetenz im Bereich der Lichtplanung. Der Raum versteht sich nicht nur als Präsentationsfläche für hochwertige Leuchten internationaler Designmarken wie Flos, Vibia oder Giopato&Coombes, sondern als kreatives Atelier für ganzheitliche Lichtkonzepte. Licht wird [...]"

Read more link: "WEITER LESEN"

All posts button: "ALLE BEITRÄGE"

## Assets
- Arrow SVG: `public/images/pfeil.svg`
- Article image: `public/images/news-lichtatelier.jpg`

## Responsive Behavior
- **Desktop:** side-by-side 50/50 columns
- **Mobile:** stacked — text above, image below, button centered
