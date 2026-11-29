# Button

The action element: `primary` (lava fill) for the one thing a screen wants, `secondary` (outline) for the alternative, `ghost` (text + lava arrow) for quiet links.

## Use
- `<a class="ob-btn ob-btn--primary" href="…">Tickets</a>` or a `<button>`. Write copy in normal case; the class sets uppercase.
- One primary per screen, and on the page that's the nav's Tickets. Event rows use secondary `ob-btn--sm`.
- Ghost needs the arrow: `<a class="ob-btn ob-btn--ghost">Past chapters <svg class="ob-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg></a>`.

## Consumer provides
Label text (1–3 words: Tickets, Waitlist, Recap), `href` or `type`, and `aria-busy="true"` while a form submits.

## States
Hover: lava → `lava-hover` + `glow-lava`; secondary border → `ink`. Focus: yellow ring. Disabled: `disabled` or `aria-disabled="true"` (transparent, `ink-faint`). Busy: `aria-busy="true"` adds a spinner.

## Don't
Round the corners, put bone text on lava, or use lava for a destructive or secondary action.
