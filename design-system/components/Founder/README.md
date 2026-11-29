# Founder

The YEVSA section, built the Maxi Meraki way. Her name is set large in the display face and overlaps the bottom of the portrait. Where the letters cross the photo they invert (`mix-blend-mode: difference`). The portrait is monochrome until hover. Under it sit her roles, a short sentence-case bio, the chapters she has produced as a plain list, and her links.

## Use
```html
<section class="ob-founder" id="founder">
  <div class="ob-founder__stage">
    <div class="ob-founder__portrait"><img src="yevsa.jpg" alt="YEVSA behind the decks on The Hiyu"></div>
    <h2 class="ob-founder__name">Yevsa</h2>
    <p class="ob-founder__roles meta">Founder, producer and DJ, Seattle</p>
  </div>
  <div class="ob-founder__bio"><p>…</p></div>
  <div class="ob-founder__chapters"><h3>Chapters she has produced</h3><ul><li>Omri.</li><li>Caiiro</li>…</ul></div>
  <div class="ob-founder__links"><a class="ob-btn ob-btn--ghost" href="…">SoundCloud <svg class="ob-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg></a> …</div>
</section>
```

## Consumer provides
A 4:5 portrait at least 1200px tall (face in the upper half, since the name covers the lower third), a 60–90 word bio in her own words, and her SoundCloud and Instagram URLs. The chapters line lists real headliners only, oldest first.

## Rules
- The name is one word in the display face. Don't add a surname or a second line.
- The bio is sentence case and centred under the name, capped at 52ch, with at most 2 paragraphs.
- The name scales from 48px on phones to 128px, and the portrait from 200px to 280px wide. Keep the section compact; it is one block of the page, not a second hero.
- Links are ghost buttons. There's no lava fill in this section.
