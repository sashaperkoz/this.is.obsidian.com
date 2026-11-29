# Nav

The thin sticky top bar: section links on the left, the mark in the centre, social icons and Tickets on the right. It sits on solid `ground` with a `hairline` bottom, as quiet as Robot Heart's.

## Use
Place it first inside `.ob-root` and set `aria-current="page"` on the active link (it gets the lava underline). Social links are `ul.ob-social`, each `<a>` a 44px target with an `aria-label` ("Obsidian on Instagram") and an SVG in `fill: currentColor`. Copy the icon SVGs from the preview.

Under 768px the links and social icons move into the menu sheet, `.ob-menu`. Tickets stays in the bar, so the path to buy is always one tap away. Add the sheet after the nav and call `Obsidian.menu(navElement)`. That wires `aria-expanded`, Esc to close, focus moves, and closing on link tap.

## Consumer provides
3–4 links (Events, About, Founder), the mark (`assets/Logos/mark.png`, 36px tall), social URLs (Instagram @this.is.obsidian, SoundCloud, Facebook), and the current DICE URL.

## Rules
- The nav's Tickets is the page's one lava button. Show it only while something is on sale.
- Icons are `ink-muted` at rest and `lava` on hover, with no circles or boxes around them.
- Don't add a second row, put the wordmark in the bar, or blur the bar's background.
