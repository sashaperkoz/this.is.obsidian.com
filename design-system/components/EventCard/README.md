# EventCard

The flyer-first card for the one or two featured upcoming chapters: the 4:5 flyer, a status tag, the date line in yellow, the headliner, and the venue.

## Use
```html
<div class="ob-cards">
  <a class="ob-card" href="…">
    <div class="ob-card__media"><img src="flyer.jpg" alt="Flyer: Obsidian presents Monkey Safari, July 3, The Hiyu"><span class="ob-card__tag ob-tag ob-tag--few">Few left</span></div>
    <h3 class="ob-card__name event-name">Monkey Safari</h3>
    <p class="ob-card__meta meta">Friday, July 3. Boat boards 5 PM. 21+</p>
    <p class="ob-card__where meta">On The Hiyu, Lake Union</p>
  </a>
</div>
```

## Consumer provides
The flyer (4:5, at least 1080 × 1350), descriptive alt text including the date and lineup, status, date line, headliner, and venue.

## Rules
Show the whole flyer and never crop the lineup text. Use at most two cards side by side inside `.ob-cards`, which drops to one column under 600px so the flyer's lineup stays readable. Everything else goes in EventRow. The whole card is the link, and its hover turns the name `lava-hover`.
