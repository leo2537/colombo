# NewsletterSection Specification

## Overview
- **Target file:** `src/components/NewsletterSection.tsx`
- **Interaction model:** Static form
- **Background:** #ff7e70 (salmon/coral)

## Visual Description
Salmon/coral colored section with centered content:
- Label: "Newsletter" (Sixta font, large)
- Subtitle: "Inspiration direkt im Postfach" (body font)
- Email input field + "ANMELDEN" button

## DOM Structure
```
<section> (bg: #ff7e70)
  <div.container> (centered)
    <h3.title>"Newsletter"</h3>
    <p.subtitle>"Inspiration direkt im Postfach"</p>
    <form.newsletter-form>
      <input type="email" placeholder="E-Mail Adresse" />
      <button type="submit">"ANMELDEN"</button>
    </form>
  </div>
</section>
```

## Computed Styles

### Section
- background-color: #ff7e70
- padding: 80px 40px

### Container
- max-width: 600px
- margin: 0 auto
- text-align: center

### Title "Newsletter"
- font-family: "Sixta", serif
- font-size: 36px
- color: #ffffff
- font-weight: 500
- margin-bottom: 15px

### Subtitle
- font-family: "Arboria", sans-serif
- font-size: 16px
- color: #ffffff
- margin-bottom: 30px

### Form container
- display: flex
- flex-direction: column OR row
- gap: 10px
- align-items: center
- justify-content: center

### Email input
- padding: 12px 20px
- font-size: 14px
- border: none
- background: #ffffff
- color: #333333
- min-width: 280px
- outline: none

### "ANMELDEN" submit button
- background-color: #000000
- color: #ffffff
- font-family: "Arboria", sans-serif
- font-size: 12px
- letter-spacing: 3px
- text-transform: uppercase
- padding: 12px 30px
- border: none
- cursor: pointer

## Text Content
Title: "Newsletter"
Subtitle: "Inspiration direkt im Postfach"
Button: "ANMELDEN"
Input placeholder: (email field)

## Responsive Behavior
- **Desktop:** form in a row (input + button side by side)
- **Mobile:** form stacked (input above, button below)
