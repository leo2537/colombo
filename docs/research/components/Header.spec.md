# Header Specification

## Overview
- **Target file:** `src/components/Header.tsx`
- **Interaction model:** Scroll-driven — transparent at top, changes to pink on scroll

## Visual Description
- Fixed header, full-width, sits above all content (z-index: 9999)
- Left: COLOMBO logo (SVG image file at `/images/colombo-logo.svg`, white when transparent, becomes visible on pink bg)
- Right: Hamburger menu icon (three horizontal white lines, ≡)
- At scroll=0: background is transparent
- On scroll (past ~100px): background becomes #ffd0c3 (light pink/peach)

## DOM Structure
```
<header> (fixed, w-full, z-50)
  <div> (container: flex, justify-between, items-center, px ~40px, py ~20px)
    <a href="/"> (logo link)
      <img src="/images/colombo-logo.svg" alt="Colombo" (height ~40px, width auto) />
    </a>
    <button> (hamburger menu toggle)
      <span></span>  (3 lines)
      <span></span>
      <span></span>
    </button>
  </div>
</header>
```

## Computed Styles

### Header (fixed)
- position: fixed
- top: 0
- left: 0
- width: 100%
- z-index: 9999
- transition: background-color 0.3s ease
- background-color: transparent (scroll=0) → rgba(255, 208, 195, 1) on scroll

### Inner container
- display: flex
- justify-content: space-between
- align-items: center
- padding: 20px 40px (desktop), 15px 20px (mobile)
- max-width: 100%

### Logo image
- height: 40px
- width: auto
- display: block

### Hamburger button
- background: none
- border: none
- cursor: pointer
- display: flex
- flex-direction: column
- gap: 5px
- padding: 5px

### Hamburger lines (each span)
- display: block
- width: 30px
- height: 2px
- background-color: #ffffff (always white — visible on both transparent/pink bg)
- transition: transform 0.3s ease

## States & Behaviors

### Scroll-triggered background
- **Trigger:** window scroll > 100px
- **State A (top):** background: transparent
- **State B (scrolled):** background: rgba(255, 208, 195, 1) (#ffd0c3)
- **Transition:** transition: background-color 0.3s ease
- **Implementation:** useEffect + scroll listener, toggle class or inline style

## Assets
- Logo: `public/images/colombo-logo.svg`

## Responsive Behavior
- **Desktop:** padding: 20px 40px, logo height 40px
- **Mobile (390px):** padding: 15px 20px, logo height 32px, hamburger same size
