# Footer Specification

## Overview
- **Target file:** `src/components/Footer.tsx`
- **Interaction model:** Static
- **Background:** #000000 (black)

## Visual Description
Black footer with:
1. **Top section**: 3 columns — COLOMBO ZÜRICH, COLOMBO LICHATELIER, LINKS
2. **Bottom section**: COLOMBO logo (large, white) left-aligned
3. **Very bottom**: "created by unwiderstehlich with love" (centered, small text)

## DOM Structure
```
<footer> (bg: #000000)
  <div.footer-top> (3-column grid)
    <div.col-zurich>
      <h4>"COLOMBO ZÜRICH"</h4>
      <address>...</address>
    </div>
    <div.col-luzern>
      <h4>"COLOMBO LICHATELIER"</h4>
      <address>...</address>
    </div>
    <div.col-links>
      <h4>"LINKS"</h4>
      <nav>
        <a>Services</a>
        <a>Kontakt</a>
        <a>Datenschutzerklärung</a>
        <a>AGBs</a>
      </nav>
      <div.social-icons>
        <a> Instagram icon </a>
        <a> Facebook icon </a>
        <a> LinkedIn icon </a>
        <a> Pinterest icon </a>
      </div>
    </div>
  </div>
  <div.footer-logo>
    <img src="/images/colombo-logo.svg" />
  </div>
  <div.footer-bottom>
    <p>"created by unwiderstehlich with love"</p>
  </div>
</footer>
```

## Computed Styles

### Footer
- background-color: #000000
- padding: 80px 40px 40px
- color: #ffffff

### Footer top (3 columns)
- display: grid
- grid-template-columns: 1fr 1fr 1fr
- gap: 60px
- margin-bottom: 80px
- max-width: 1080px
- margin: 0 auto 80px

### Column heading
- font-family: "Arboria", sans-serif
- font-size: 13px
- letter-spacing: 4px
- text-transform: uppercase
- color: #ffffff
- margin-bottom: 25px

### Address/contact text
- font-family: "Arboria", sans-serif
- font-size: 14px
- color: #ffffff
- line-height: 1.8em
- font-style: normal

### Links (LINKS column)
- display: flex
- flex-direction: column
- gap: 8px

### Nav links
- font-family: "Arboria", sans-serif
- font-size: 14px
- color: #ffffff
- text-decoration: none
- line-height: 1.8em

### Social icons container
- display: flex
- gap: 15px
- margin-top: 25px

### Social icon
- width: 22px
- height: 22px
- color: #ffffff
- opacity: 0.8

### Footer logo area
- max-width: 1080px
- margin: 0 auto
- padding: 40px 0 20px

### Footer logo image
- height: 50px
- width: auto
- filter: brightness(0) invert(1) (make SVG white, since it's black by default)

### Footer bottom (credit)
- text-align: center
- padding: 20px 0
- border-top: 1px solid rgba(255,255,255,0.15)
- margin-top: 20px

### Credit text
- font-family: "Arboria", sans-serif
- font-size: 12px
- color: rgba(255,255,255,0.5)

## Text Content (verbatim)

### COLOMBO ZÜRICH
Address: Seestrasse 9 / 8702 Zollikon
Email: info@colombo-lafamiglia.ch
Phone: +41 43 305 06 06
Hours:
MO: Geschlossen
DI – FR: 10.00 – 18.30 Uhr
SA: 09.30 – 17.00 Uhr

### COLOMBO LICHATELIER
Address: Sempacherstrasse 6 / 6003 Luzern
Email: info@colombo-lafamiglia.ch
Phone: +41 41 417 31 21
Hours:
MO – FR: 10.00 – 12.30 Uhr
MO – FR: 13.30 – 17.00 Uhr
SA: Nach Vereinbarung

### LINKS
- Services
- Kontakt
- Datenschutzerklärung
- AGBs

### Social Icons (use Lucide React icons)
- Instagram → `Instagram` from lucide-react
- Facebook → `Facebook` from lucide-react
- LinkedIn → `Linkedin` from lucide-react
- Pinterest → (use a simple P or Square icon as fallback)

### Credit
"created by unwiderstehlich with love"

## Assets
- Logo: `public/images/colombo-logo.svg`

## Responsive Behavior
- **Desktop:** 3-column grid
- **Tablet (768px):** 2-column (Zürich + Luzern top row, Links bottom)
- **Mobile (390px):** single column stacked
