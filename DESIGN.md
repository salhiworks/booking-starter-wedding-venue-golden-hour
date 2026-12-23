# Design: Golden Hour

Thornbury Orchard, a fictional orchard and wedding barn in Rhinebeck, New York. What is booked is a tour or a call. It is never a wedding date.

## The idea

Couples choose a venue by its light, and they see it once, at whatever hour they happened to visit. So here the visitor moves the sun. The first screen is one view from one spot at noon, an hour before sunset, at dusk and at night, over a dial that runs from twelve to eleven. It opens at 6:40 PM.

The rest of the page is the same day. It starts on noon chalk, passes linen, turns gold where the months and their sunsets are, goes dusk blue in the barn and ends in the dark at the last Book button and the address. The header takes the colour of whatever hour it is over.

## Colour

| Name | Value | Used for |
| --- | --- | --- |
| Noon chalk | `#f5f3ec` (`--noon`, `--chalk`) | Tours, and light text on the dark grounds |
| Linen | `#efe8d9` (`--linen`) | Who brings what, the orchard, the long room, the booking summary |
| Gold | `#e9b872` | The dial at golden hour, the months |
| Dusk | `#263459` | The dial after sunset, the barn, the questions |
| Night | `#101b33` | The dial at night, Visit, the footer |
| Bark | `#2a1b0f` | Text on every pale ground and on gold |
| Wet barn | `#1d1916` | The rain |
| Rust | `#a94f1c` (`--accent`, the owner's colour) | Buttons and links on pale grounds. White text on it |
| Lamp | the accent mixed into gold (`--glow`) | Buttons and links on dark grounds. Night text on it |

The grounds are flat. Light comes from the photographs, never from a gradient or a glow.

## Type

- **Libre Caslon Display**: headings, tour names, times, months. Very large, tight lines, sentence case.
- **Libre Caslon Text**: everything that is read, 15 to 24 px. Its italic does the small jobs: who a tour is for, the two lists, the day on the dial.

## Composition

1. **First screen**: the view, the headline in its sky, the dial underneath. On wide screens a flag with the time and Book travels with the sun. On upright screens it becomes a full row and the view is a taller picture made for that shape.
2. **Tours**: a photograph that stays while the names pass. The Golden Hour Tour shows today's real sunset.
3. **Who brings what**: a table from above. What is there on its left, what couples bring on its right.
4. **The orchard, the long room, the barn**: three different layouts, set apart by the rain and the months. Each has a table with one mark for every chair, all three to one scale.
5. **Rain**: from inside the barn door.
6. **The months**: six bands on the dial's own hours. Gold is the last hour of sun.
7. **Questions**: the cost question at heading size, the others small.
8. **Book, Visit, footer**: after dinner, then the lane in the dark.

## The signature, exactly

- `src/lib/sun.ts` works out the sun's height from latitude, longitude and date (`src/content/place.ts`). The curve, the sunset mark, the months and the line under the Golden Hour Tour all come from it. No sunset is written as text.
- `src/lib/day.ts` says which photograph shows when. Golden hour always lies underneath, whole, and the others fade over it, so a slow picture never leaves a hole. Only opacity changes.
- The headline stands between two copies of the photographs. The upper copy is cut out along the trees, the hills and the barn (`public/photos/front-*`), so leaves pass in front of the letters. With an owner's own photograph the cut-out is not used.
- The dial is a real slider. Drag or press anywhere on it, or use the arrow keys, Page Up and Down (an hour), Home and End. It says "6:45 PM. Dinner, in this light."
- Only the hour on show is described to a screen reader.
- An hour chosen on the dial goes into the note of the booking, where the visitor can change it.

## Motion

The light follows the hand, and the header changes colour with the page. Nothing plays by itself, nothing waits for scroll and nothing fades up. With reduced motion everything is there and the dial still works.

## Keep it this way

- Keep the day in order. Nothing dark before the rain, nothing pale after the months.
- Change all four first-screen photographs or none. One tripod, calm sky in the upper third.
- Keep the first headline short. A longer one is set smaller by itself (`src/lib/headline.ts`), on two lines or three, so that it always ends above the hills.
- No prices, packages or free dates for weddings. The page sells a visit.
- Square corners, no shadows, no icons, no small label above a heading.
- People stay small in the frame, or are seen from behind.

## Review rounds

1. **First screen.** The headline was one line and the trees hid half of it. It is now two lines in the sky between tree and barn. The photographs covered the headline because of a stacking fault. The introduction crowded the sky and moved into the header as one line.
2. **The hours and the whole page.** Every hour was looked at on both sizes. The button on dark grounds came out pink, so it is now mixed from gold. The accent was too light for white text and was deepened. The three places looked alike: they were given separate layouts and moved apart.
3. **Phones, tablets and odd windows.** On short, wide windows the second line of the headline sank behind the hills: its size now follows the hill line. The open menu pushed the header off a phone. A phone held sideways mixed the tall cut-out with the wide photograph.
4. **In use.** The slider missed its last few minutes at the right end. A picture still loading left a pale hole. The booking window's headings were timid.
5. **With the checks.** Tour names, phone, email and two links were too short to tap safely. A screen reader was told "before sunset" at noon. The tour photograph was soft at 1280. "Wedding" touched the question mark below it on phones.
6. **Other people's words.** A headline of 37 letters broke onto a third line and sank behind the hills. The size now follows how the words can be split. Tried from 12 to 73 letters, and with tour names of about 50 letters, on both sizes.
