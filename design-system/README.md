Obsidian is a Seattle DJ-event series (afro, melodic and indie house) produced by YEVSA. The brand is volcanic glass: dark graphite, sharp, a little broken on purpose. Fire shows only in the cracks. Build every page so that it feels like standing in a dark warehouse at 1 AM, with molten yellow and lava orange showing you where to go.

## Principles

1. **Darkness is the material.** Pages sit on `ground`. Keep the volume down so photography and one lava action can carry the page.
2. **Fire only in the cracks.** The palette is black, yellow and lava orange. `lava` is the single action colour. `yellow` is for labels, lines and live signals. If a screen has two lava buttons, one of them is wrong.
3. **Sharp, not soft.** Every corner is `radius-none`. Obsidian fractures into edges. There are no pills, badges or rounded cards.
4. **Photographs, not decoration.** Use real nights only: crowds, hands, decks, light. No stock, no AI-generated people, no illustrated flames.
5. **Space is luxury.** Desktop sections breathe at `space-32`. Never shrink spacing to fit more in.
6. **Break the layout, never the information.** This is anti-design, not brutalism. Titles split and shove off the grid, and rows flip colour. Nothing is ever tilted: every block, photo and tag sits straight. Dates, venues, prices, buttons and body copy always stay straight, readable and where people expect them.

## Anti-design moves

These are the system's deliberate rule-breaks, taken from the 2026 web trends (anti-design and bold kinetic type). Use them as listed; don't invent new ones per page. Rotation is off the table: no tilted photos, cards, tags or tape.

- **Split headline.** A section title breaks into two lines: the first heavy (Syne 800) and flush left, the second light (Syne 400) and shoved right. Use `.ob-section__title--split` with one `<span>` per line.
- **Corner incantation.** In the hero, "Forged in shadow." sits heavy in the top-left corner and "Lit by fire." sits light in the bottom-right. The logo stays small in the middle.
- **Tape.** One straight yellow strip runs across the bottom of the hero, carrying the house lines (genres, Seattle, This is Obsidian), or the next date once one is announced. Use it once per page.
- **Inversion.** Where the founder's name crosses her portrait, the letters flip colour (`mix-blend-mode: difference`).
- **Kinetic type.** On hover, an event row flips to `bone` and the headliner's weight drops from 800 to 400 while the tracking opens up. This works because Syne is a variable font.
- **Asymmetry.** About is left-aligned, with one photo beside the headline, the body text in the right column, and two square photos to the left of the text, bottom-aligned with it.

## Voice and copy

Obsidian speaks in short, elemental lines, in English, in present tense. The house words are fire, shadow, stone, transformation and connection. Use them sparingly, and never all at once.

- Tagline: *Forged in shadow. Lit by fire.* Set it in `incantation`, except in the hero, where it splits into the two corners.
- Self-description: *Born of fire. United by music.* and *Obsidian: crystal of transformation, sound of connection.*
- Sign-off on announcements: *This is Obsidian.*
- Events are **chapters**: "Past chapters", "Next chapter soon".
- Talk to the reader as *you* and to the crowd as *we*. Never write "Unleash", "ultimate experience", "vibes" or hype adjectives. The lineup does the selling.
- No emoji on the site. Instagram can keep 🌋🖤; the site stays typographic.
- Casing: Syne display styles, nav links and buttons are uppercase (the stylesheet sets this; write the copy in normal case). Everything else, including dates, venues, roles and body copy, is sentence case. Small wide-tracked caps everywhere is the look of a template.
- One fact per line. Don't chain details with middle dots ("Founder · DJ · Seattle"). Use a line break, a short sentence, or a list.
- Dates stack in event rows (weekday, big day, month) and read `Friday, July 31` everywhere else. Times read `9 PM`. Always add `21+` where it applies.
- Credit partners in plain text: *Presented by Obsidian, Opulent Temple & On The Hiyu.*

## Colour

One theme, Night. Use the tokens; never type a hex value.

- **Grounds:** warm graphite, not pure black. `ground` (page) → `surface` (alternating bands, flyer slots) → `raised` (inputs, menus, quiet stickers). Separate bands with `hairline` rules, not shadows.
- **Text:** `ink` for primary, `ink-muted` for secondary, `ink-faint` for captions only. All three pass 4.5:1 on every dark ground.
- **Lava** (`lava`, hover `lava-hover`): the nav's Tickets button (the page's one primary), the active nav underline, link arrows, and text selection. Event-row Tickets are secondary outlines, so lava stays singular. Text on a lava fill is always `on-lava` (dark). Bone on lava fails, at 2.9:1.
- **Yellow** (`yellow`): the focus ring, the scroll cue, portrait years, and two fills: the hero tape and the Tonight sticker. It is never a button fill, so yellow never competes with lava for the click.
- Yellow and lava sit side by side only as small accents. Never fill large areas with both, and never run a yellow-to-orange gradient across UI. The heat belongs in the photography and the video, never in gradients or glows.
- **Error** (`error`) is plain red, used only for form and system errors, always with words. It is kept apart from lava on purpose, so a mistake never looks like a call to action. It is not part of the brand palette.
- **Bone band** (rare): `bone` ground with `ink-inverse` text, `ink-inverse-muted` secondary, `lava-deep` for links. Use it once per page at most, for a press quote or a poster wall, to break the dark.
- **Photography** always carries `scrim` when text sits on it, and `scrim-deep` at the bottom edge where captions land.
- The palette is deliberately warm and flat. There are no gradients, glows or shadows anywhere in the UI. Depth comes from the three grounds, hairlines and photography.

## Type

Two families, both self-hosted in `fonts/`.

- **Syne** (`--font-display`, variable 400–800): a wide, raw grotesk with the club-flyer energy of Maxi Meraki and Keinemusik. Set `display-xl`, `display-l` and `event-name` in uppercase at 800, `display-m` and `title` at 700, and `incantation` (the brand's spoken lines) at 600 in sentence case. Keep tracking tight (0 to -0.01em) at display sizes, because the letters are already wide.
- **Manrope** (`--font-sans`, variable 200–800): a clean, neutral grotesk for everything functional. Use `label` for nav and rail only (caps, lightly tracked at 0.12em), `meta` for date and venue lines (sentence case, tabular figures), `button` (700), and `body-l`, `body` and `caption` at 400.
- Pairing rule: Syne shouts, Manrope informs. Use one Syne line per block, then Manrope. Never set body copy in Syne, and never set headliners or section titles in Manrope.
- Display sizes are fluid (the stylesheet clamps them). `display-xl` lands at 56px on a 375px phone. Keep body at 16px minimum on phones.
- Line length: `body-l` and `body` max out at `measure` (62ch).

## Layout

- Content max width is `container` (1280px), with `space-6` gutters (`space-4` on phones). Video, hero and photo strips run full-bleed.
- Section rhythm: `space-32` block padding on desktop, `space-24` on tablet and `space-16` on phones. Alternate `ground` and `surface` bands.
- A section opens straight on its `display-l` title, with content `space-12` below. There are no kickers or eyebrow labels above headings.
- Desktop sections may carry a **rail**: a vertical `label` in `ink-faint` set in the left `rail-width` (Mayan Warrior). Use it for navigation context ("The experience", "Past chapters"). It hides under 1024px.
- Nav: a thin sticky bar (`nav-height`) with links left, the mark centred, and social icons plus the Tickets button right, on solid `ground` with a `hairline` bottom. Keep it this quiet, the Robot Heart way.
- Page order: Hero → Events (upcoming, then past chapters) → About → Founder → footer. About and Founder follow Maxi Meraki's structure: huge display type, short sentence-case paragraphs, and photography layered behind the words rather than boxed beside them.
- Lists beat grids for events. The event list is a ruled table of rows (date, headliner, venue, status, action), Maxi Meraki-style. Use cards only for the one or two upcoming flyers.

## Imagery

- Real photography and video from Obsidian nights. Grade warm with crushed blacks, keep the red and orange stage light, and add a light film grain. The red-lit crowd shots are the brand's best assets.
- The hero is a slow, muted video loop of the dancefloor under `scrim`, with the logo lockup centred on top. Until footage exists, use the **still** hero: the same logo on plain `ground`.
- Portraits of artists and team are **monochrome at rest and colour on hover or focus** (the `ArtistStrip` component).
- Flyers keep their own art. Show them whole in 4:5 frames and never crop the lineup text.
- Where a photo is still missing in a build, use the hatched `.ob-slot` with a label such as PHOTO or PORTRAIT. Never use a stock image as a stand-in.

## Logo

- The assets live in `assets/Logos/`. Use `lockup-on-dark` in the hero (over the video), `wordmark-on-dark` in the footer, and `mark` alone in the nav (36px tall), the About section and as the favicon source.
- Use the full `lockup-on-dark` on about, press and poster contexts. Use `lockup-yevsa-on-dark` when the producer credit is required (flyers, press).
- The current files draw the mark's rays in a pale champagne gold. When the logo is redrawn, move the rays to `yellow` so the mark matches the palette.
- The mark's thin lines need room. Keep it at least 120px wide wherever the rays should read, and give it clear space equal to the stone's height on every side.
- The stone's dark facets disappear on pure black. Place the mark on plain `ground`, or over the hero video under `scrim`, never on a busy, unshaded photo.
- Never recolour the stone, never typeset the wordmark in a font as a substitute, and never stretch or outline the logo. The logos are 1024px raster files for now, so keep them at most 720px wide on screen.

## Iconography

There is almost none. Use the drawn 16px arrow (`.ob-arrow`, a 1.5px stroke SVG with square caps) in `lava` for link actions, never a typed arrow character, a 1px yellow line for "more below", and a three-line menu icon drawn at 1.5px stroke in `ink`. The one place for brand icons is the nav: the Instagram, SoundCloud and Facebook glyphs, at 18px in `ink-muted`, turning `lava` on hover, with no circles or boxes around them. Elsewhere, social links are words ("SoundCloud" plus the drawn arrow) as ghost buttons. If more icons are ever needed, use thin 1.5px line icons with square caps. Never use emoji.

## Motion

- Slow and heavy, like cooling lava. Use `cubic-bezier(.2,.7,.1,1)`: 200ms for colour and state changes, 600–900ms for reveals and image zooms.
- Sections fade up 16px once as they enter. Never bounce, and never parallax the text.
- No shadows or glows anywhere. Hover feedback is a colour change, never a halo.
- Hover states: lava fills step to `lava-hover`, ghost-link arrows slide 4px, flyer images scale to 1.03, event rows flip to bone while the headliner thins out, and portrait strips widen and regain colour.
- The hero tape runs slowly sideways (28s per loop). It is the page's one continuous motion.
- Everything collapses to instant under `prefers-reduced-motion`. The stylesheet handles this; don't override it.

## Interaction states

- Focus: a 2px `yellow` outline with a 3px offset and `radius-hair` corners, on every interactive element. It is visible on all dark grounds (10:1 or better).
- Hover: lava → `lava-hover`; secondary borders `border` → `ink`; event rows flip to `bone`.
- Status is a small solid block in Syne caps: Tonight is yellow, Few left is bone, On sale is `raised`, and Sold out is bare struck-through text.
- Disabled: transparent with `ink-faint` text and a `hairline` border. Never lower the opacity on lava.
- Errors are written out in `error` text. Colour is never the only signal.
- There is no email signup for now. Add one only when there is something to send.

## Using this system in a build

Load `tokens.css`, the fonts, then `components/bundle.css`. Wrap the page in `.ob-root`, and use the type classes (`.display-l`, `.label`, …) and the `.ob-*` component classes as each component's README shows. Components are plain HTML and CSS with no framework required, so they port straight into Astro, Next.js or a site builder's custom code. `components/bundle.js` adds two optional helpers on `window.Obsidian`: `reveal(nodes)` for the section fade-up, and `blurIn(nodes)` for the About headline sharpening from blur, and `menu(nav)` for the phone menu sheet.
