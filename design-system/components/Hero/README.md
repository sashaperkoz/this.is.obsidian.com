# Hero

The first screen. A slow, muted dancefloor loop fills the viewport under `scrim`, with the small Obsidian logo in the centre and one call to action under it, Learn more. The incantation is split: "Forged in shadow." sits heavy in the top-left corner and "Lit by fire." sits light in the bottom-right. A straight yellow tape runs across the bottom edge with the house lines. Use `--still` until footage exists.

## Use
```html
<header class="ob-hero">
  <div class="ob-hero__media">
    <video autoplay muted loop playsinline poster="hero-poster.jpg"><source src="hero.mp4" type="video/mp4"></video>
  </div>
  <div class="ob-hero__inner">
    <h1 class="ob-hero__logo"><img src="…/lockup-on-dark.png" alt="Obsidian"></h1>
    <div class="ob-hero__actions">
      <a class="ob-btn ob-btn--secondary" href="#about">Learn more <svg class="ob-arrow" …>…</svg></a>
    </div>
  </div>
  <p class="ob-hero__half ob-hero__half--a">Forged in shadow.</p>
  <p class="ob-hero__half ob-hero__half--b">Lit by fire.</p>
  <div class="ob-tape" aria-label="Afro house, melodic house, indie dance. Seattle. This is Obsidian.">
    <div class="ob-tape__track" aria-hidden="true"><span>Afro house</span><span>Melodic house</span><span>Indie dance</span><span>Seattle</span><span>This is Obsidian</span> … (repeat the set so the loop is seamless)</div>
  </div>
  <span class="ob-hero__scroll" aria-hidden="true"></span>
</header>
```

## Call to action
- **Now (no events announced):** a secondary button, "Learn more", with a down arrow. It jumps to About.
- **Once events are announced:** change it to "Upcoming events", pointing to the event list, and the tape can switch to the next date ("Next chapter Sat 14 Nov", "The Shop, Seattle", "Tickets on DICE").

The hero never uses the lava primary. Lava belongs to Tickets in the nav, so the page has one loudest button.

## Consumer provides
- A 10–20 second muted loop: 1920×1080, H.264, under 6 MB, red-lit crowd or decks.
- A poster frame from the same clip.
- The logo asset. While the logo is being reworked, use `lockup-on-dark.png`; when a new file arrives, swap only the `src`.

## Rules
- The logo stays small (110–190 px wide) and is never boxed or backed by a plate. The scrim does the work.
- The two halves of the incantation stay in opposite corners. Don't recentre them.
- The tape is straight, never rotated. Its `aria-label` carries the same words for screen readers. It pauses on hover and stops under reduced motion.
- The video never plays sound and loops seamlessly. Under reduced motion, show the poster frame only.
