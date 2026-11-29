# EventRow

One line of the event list: a stacked date (weekday, big day number, month), the headliner, the venue and city on two lines, the status, and the action, separated by hairlines. It's the main way people browse chapters, adapted from Maxi Meraki's tour list.

## Use
Wrap rows in `<ol class="ob-events">`. Each `<li class="ob-event">` has five cells:
- `.ob-event__date`: weekday, `.ob-event__day`, month.
- `.ob-event__name event-name`, with `.ob-event__support meta` (one short line, ending in "21+" where it applies).
- `.ob-event__where meta`: venue in `<strong>`, city or boarding note under it.
- `.ob-event__tag`.
- `.ob-event__cta`.

Add `ob-event--past` for archive rows and `ob-event--tba` while the lineup is secret.

## Consumer provides
Date, headliner, one support line, venue, city, status, and the DICE or recap URL.

## Rules
- Row actions are secondary (outline) Tickets buttons. The nav's Tickets is the page's only lava button.
- Use Recap (ghost, with the drawn arrow) for past rows. For Sold out upcoming rows, use Waitlist (secondary). A TBA row has no button.
- Upcoming rows come first, soonest at the top, then past rows newest first. Put the list in a section that opens with a SectionHeader `h2` ("Upcoming", "Past chapters"), so the heading order runs h1 → h2 → h3.
- On a boat night, say so: "Boat boards at Lake Union", never just "Boarding".
- On phones the row stacks: date on the left, everything else on the right.
