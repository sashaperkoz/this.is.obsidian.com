# ArtistStrip

A row of tall, narrow portrait columns with vertical names, adapted from Mayan Warrior's team section. Each column is monochrome at rest and widens to full colour on hover or focus. Use it for past headliners and for the team.

## Use
```html
<ul class="ob-strip">
  <li class="ob-strip__item">
    <img src="adam-ten.jpg" alt="Adam Ten behind the decks at The Shop">
    <p class="ob-strip__name">Adam Ten <span class="ob-strip__year">2026</span></p>
  </li>
  …
</ul>
```

## Consumer provides
6–10 portraits (portrait-oriented, at least 900px tall, face in the upper third), names, and years. A column with no photo yet uses `<div class="ob-slot"><span>Portrait</span></div>`.

## Rules
Keep 6–10 items: fewer looks empty and more gets too thin. On phones it becomes a horizontal, swipeable row of 4:5 portraits that snap into place. If a portrait links somewhere, put the `<a>` inside the item: the colour reveal follows its focus. Don't add `tabindex` to the `<li>`.
