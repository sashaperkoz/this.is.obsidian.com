# SectionHeader

The way every section opens: the vertical rail label (desktop), a `display-l` title, and an optional lede. There's no kicker above the title. The title carries itself.

## Use
```html
<section class="ob-section">
  <div class="ob-rail" aria-hidden="true"><span>The experience</span></div>
  <div class="ob-section__inner">
    <header class="ob-section__head">
      <h2 class="ob-section__title display-l">Born of fire</h2>
      <p class="ob-section__lede body-l">…</p>
    </header>
    …content
  </div>
</section>
```
Add `ob-section--surface` to alternate bands.

## Consumer provides
Title (2–4 words), optional lede (1–2 sentences), and a rail label (the section's role, written lower case; the class sets caps).

## Rules
One `display-l` per section. The rail is decorative, so mark it `aria-hidden`. Keep the lede under `measure`.
