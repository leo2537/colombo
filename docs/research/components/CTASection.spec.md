# CTASection Specification

## Overview
- **Target file:** `src/components/CTASection.tsx`
- **Interaction model:** Static
- **Background:** #000000 (black)

## Visual Description
Full-width black section with centered content:
- Large italic/serif quote text (Sixta font, white)
- "Let's Talk" CTA button (white/outlined or salmon)

## DOM Structure
```
<section> (bg: #000000)
  <div.container> (centered, max-width)
    <p.quote>quote text</p>
    <a.cta-btn>"Let's Talk"</a>
  </div>
</section>
```

## Computed Styles

### Section
- background-color: #000000
- padding: 100px 40px

### Container
- max-width: 900px
- margin: 0 auto
- text-align: center

### Quote text
- font-family: "Sixta", Georgia, serif
- font-size: 36px
- color: #ffffff
- font-weight: 500
- line-height: 1.5em
- margin-bottom: 50px

### "Let's Talk" button
- font-family: "Arboria", sans-serif
- font-size: 14px
- letter-spacing: 3px
- text-transform: uppercase
- color: #ffffff
- background: transparent
- border: 1px solid #ffffff
- padding: 15px 50px
- cursor: pointer
- display: inline-block
- transition: all 0.3s ease

### Button hover
- background: #ffffff
- color: #000000

## Text Content (verbatim)
Quote: "Unsere Einrichtung erzählt Geschichten von Kunst, Zeitlosigkeit, und Komfort. Gemeinsam erzählen wir deine."

Button: "Let's Talk"

## Responsive Behavior
- **Desktop:** large text 36px, generous padding 100px
- **Mobile:** text 24px, padding 60px 20px
