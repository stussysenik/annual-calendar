# Annual / constrained calendar — mock

Date: 2026-11-29. Status: proposal, awaiting owner yes. Not production.

## The ask

One printable sheet of a whole year. Scandinavian surface. A constrained
todo system. Design studied from CW&T, whose Annual Week View Calendar is the
closest prior art.

## What CW&T actually does

From the 2027 product and their studio interviews:

- One sheet. The shape of the year is visible at once, not month by month.
- Seven columns are days of the week. Rows are weeks. Weekdays sit as a chunk
  on the left; Saturday and Sunday are a separate, hatched chunk on the right.
- Month names are printed inside the date cell that holds the 1st. No month
  banners, no extra band.
- One quiet ink on the reverse of the sheet. Your writing comes forward;
  the printed structure stays back.
- Their method is subtraction: "this is all it needs to be the thing that we
  want it to be." Simplify from function, not from aesthetics.
- Constraint is a design tool. Time Since Launch refuses backdating so that a
  human is present at every epoch. The limit is the product.

## The interpretation of "constrained todo"

A finite budget, printed into the sheet: **three keepers per week**. Up to
159 possible commitments in a 53-week year, no more. Each week row carries
three small squares that can be filled. The fourth commitment has nowhere to
go. The constraint is physical and visible on the print, not a rule in an app.

The seven day columns stay what CW&T made them: a place for events, rituals
and travel. The keeper rail is the todo half. Events are observed; keepers are
chosen.

## Surface

- Sheet: 400 × 990 mm portrait, standing. CW&T's 990 × 400 landscape turned
  upright so the week rows read down the wall.
- 53 rows for 2026. Week starts Monday. Days of other years and the weekend
  chunk are hatched in the same quiet ink.
- Ink ladder: 92% dates, 88% notes, 64% column labels, 44% metadata, 10%
  hairlines, 30% chunk separators. Pure alpha black on white. No accent.
- Type: Inter with Noto Sans fallback. Sentence case throughout, including
  weekday names — a deliberate break from CW&T's all-caps headers, because
  the Scandinavian voice rule forbids forced uppercase chrome.
- Controls live outside the sheet and disappear in print: year, clear, print.
- Cell editing is inline and needs no instruction. Keeper squares are buttons
  with pressed state and disable themselves at three.

## Proportion deviation

The house default is 60/30/10 (work / controls / state). This sheet runs
**84/11/5**: 84% day cells, 11% keeper rail, 5% masthead and footer. The
deviation is the product — a printable page is the work, and the chrome is
almost entirely absent. The on-screen toolbar is not part of the sheet.

## What was deliberately preserved

- The 7-column / 53-row grid and the hatched weekend chunk.
- Month labels inside date cells rather than as separate headers.
- A single monochrome ink, so writing on the print reads as the darker mark.

## Verification

Mock captured from the real rendered surface at `shot.png`. Interaction
checked in a browser: cell editing, keeper limit at three, year change, clear,
and a one-page print. Production has not been built.
