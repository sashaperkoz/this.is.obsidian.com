# About

The manifesto section. It borrows Maxi Meraki's big two-line headline but sits on a straight, asymmetric grid.

- **Top:** the mark and the headline on the left, one 4:5 photo on the right, beside the headline and never over it. The headline's second line is light and shoved right.
- **Below:** the short sentence-case paragraphs sit in the right column. Two square photos sit to their left, side by side, with their bottom edge aligned to the bottom of the text.

## Use
```html
<section class="ob-about" id="about">
  <div class="ob-about__inner">
    <div class="ob-about__head">
      <div>
        <img class="ob-about__mark" src="…/mark.png" alt="">
        <h2 class="ob-about__title"><span>Born of fire.</span><span>United by music.</span></h2>
      </div>
      <figure class="ob-about__shot ob-about__shot--top"><img src="crowd.jpg" alt="…"></figure>
    </div>
    <div class="ob-about__text">
      <div class="ob-about__body"><p>…</p><p>…</p><p>…</p></div>
      <div class="ob-about__pair">
        <figure class="ob-about__shot"><img src="boat.jpg" alt="…"></figure>
        <figure class="ob-about__shot"><video autoplay muted loop playsinline src="shop.mp4"></video></figure>
      </div>
    </div>
  </div>
</section>
```

## Consumer provides
- One 4:5 photo for the top: a crowd or a wide room shot.
- Two square photos or short muted clips for under the text, ideally one from the boat and one from The Shop.
- Approved copy. The current text is a draft built from the Instagram bio plus facts.

## Rules
- Photos never cover the headline or the text, and nothing is tilted.
- The body is sentence case, left-aligned in the right column, and capped at 52ch, with 3 short paragraphs at most. Lead with facts (venues, artists, dates), then one line of the brand's voice.
- On phones everything stacks: headline, the top photo at about two-thirds width aligned right, the text, then the pair of photos under it.
