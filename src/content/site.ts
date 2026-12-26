import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine. Sunsets are calculated (src/lib/sun.ts), never typed.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const EMPHASIS = 'Wrap a word or two in *asterisks* to emphasise them.';
const HOURS = 'Take all four from exactly the same spot, on a tripod: they lie on top of each other.';
const view = { width: 1000, height: 565 };
const wide = { width: 800, height: 450 };

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Thornbury Orchard', maxLength: 40, required: true },
        { type: 'text', id: 'brand.what', label: 'What and where', help: 'Under the name, on the first screen.', default: 'Weddings in the Hudson Valley', maxLength: 40 },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'Buttons and highlights. Text on it is chosen for you.', default: '#a94f1c' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'One view of your place at four times of day. The dial underneath moves between them.',
      fields: [
        { type: 'text', id: 'hero.title', label: 'Headline', help: 'Short: it stands in the sky, behind the trees.', default: 'See your day at every hour', maxLength: 80, required: true },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book a tour', maxLength: 22, required: true },
        { type: 'text', id: 'hero.day', label: 'Which day the dial shows', help: 'The date behind it is in src/content/place.ts.', default: 'A Saturday in mid September', maxLength: 40 },
        { type: 'image', id: 'hero.golden', label: 'The view, an hour before sunset', help: `Shown first. ${HOURS}`, aspectRatio: 1.77, default: { src: '/photos/golden-1000.webp', alt: 'A long table laid for a wedding dinner between two rows of old apple trees, a grey board barn behind it, the sun low on the left', ...view }, required: true },
        { type: 'image', id: 'hero.noon', label: 'The same view at noon', help: HOURS, aspectRatio: 1.77, default: { src: '/photos/noon-1000.webp', alt: 'The same table and barn in clear midday light', ...view } },
        { type: 'image', id: 'hero.dusk', label: 'The same view at dusk', help: HOURS, aspectRatio: 1.77, default: { src: '/photos/dusk-1000.webp', alt: 'The same table and barn at dusk, the lamps just lit', ...view } },
        { type: 'image', id: 'hero.night', label: 'The same view at night', help: HOURS, aspectRatio: 1.77, default: { src: '/photos/night-1000.webp', alt: 'The same table and barn at night under a string of lamps', ...view } },
        {
          type: 'list',
          id: 'hero.hours',
          label: 'What happens when',
          itemLabel: 'Moment',
          maxItems: 14,
          fields: [
            { type: 'text', id: 'time', label: 'From (24-hour, like 16:30)', default: '', maxLength: 5, required: true },
            { type: 'text', id: 'text', label: 'One line', default: '', maxLength: 52, required: true },
          ],
          default: [
            { time: '12:00', text: 'The tables go out.' },
            { time: '13:30', text: 'Flowers, ice, the band’s van.' },
            { time: '15:00', text: 'The first cars come up the hill.' },
            { time: '16:30', text: 'The ceremony, under the oldest tree.' },
            { time: '17:15', text: 'Cider in the orchard.' },
            { time: '18:00', text: 'Dinner, in this light.' },
            { time: '19:10', text: 'The sun goes and a speech begins.' },
            { time: '19:35', text: 'The lamps come on.' },
            { time: '20:15', text: 'Dancing in the barn.' },
            { time: '21:45', text: 'The lamps, and the last of the wine.' },
            { time: '22:45', text: 'The last song.' },
          ],
        },
      ],
    },
    {
      id: 'services',
      label: 'Tours',
      description: 'The heading above your tours. The tours themselves are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', help: EMPHASIS, default: 'Walk it first', maxLength: 60, required: true },
        { type: 'longText', id: 'services.intro', label: 'What is booked here', help: 'Say plainly that this books a visit, not a date.', default: 'What you book here is a tour or a call. It does not hold a wedding date: we do that together, on paper, once you have walked the place and slept on it.', maxLength: 260 },
        { type: 'image', id: 'services.photo', label: 'Photograph', aspectRatio: 0.8, default: { src: '/photos/tour-560.webp', alt: 'A couple and the owner of the orchard, seen from behind, walking down the grass between apple trees toward the barn', width: 560, height: 700 } },
      ],
    },
    {
      id: 'places',
      label: 'The place',
      description: 'Three parts of the place, each with how many people sit there. One mark is drawn for every chair.',
      fields: [
        { type: 'text', id: 'orchard.title', label: 'Outside', default: 'The orchard', maxLength: 30, required: true },
        { type: 'text', id: 'orchard.seats', label: 'Chairs outside', help: 'A number.', default: '160', maxLength: 4 },
        { type: 'longText', id: 'orchard.text', label: 'Text', default: 'Rows of chairs under the oldest tree at half past four, then one table straight down the grass for dinner.', maxLength: 200 },
        { type: 'image', id: 'orchard.photo', label: 'Photograph', aspectRatio: 1.78, default: { src: '/photos/orchard-800.webp', alt: 'Rows of dark wooden chairs facing a very old apple tree, a man straightening the front row, hills behind', ...wide } },
        { type: 'text', id: 'longroom.title', label: 'Small room', default: 'The long room', maxLength: 30, required: true },
        { type: 'text', id: 'longroom.seats', label: 'Chairs in the small room', help: 'A number.', default: '60', maxLength: 4 },
        { type: 'longText', id: 'longroom.text', label: 'Text', default: 'The old packing room, along the west side of the barn. For small weddings, for the night before, and for whoever needs to sit down.', maxLength: 200 },
        { type: 'image', id: 'longroom.photo', label: 'Photograph', aspectRatio: 1.78, default: { src: '/photos/longroom-800.webp', alt: 'A long whitewashed room with a row of old windows, low sun across the floor and one laid table', ...wide } },
        { type: 'text', id: 'barn.title', label: 'Big room', default: 'The barn', maxLength: 30, required: true },
        { type: 'text', id: 'barn.seats', label: 'Chairs in the big room', help: 'A number.', default: '140', maxLength: 4 },
        { type: 'longText', id: 'barn.text', label: 'Text', default: 'Dinner at long tables, with the middle left clear for dancing. The big doors stay open until the music stops.', maxLength: 200 },
        { type: 'image', id: 'barn.photo', label: 'Photograph', aspectRatio: 1.78, default: { src: '/photos/barn-800.webp', alt: 'Guests dancing on the plank floor of a timber barn under strings of warm bulbs, the doors open to a blue evening', ...wide } },
      ],
    },
    {
      id: 'table',
      label: 'What comes with it',
      description: 'Two short lists on either side of a table seen from above.',
      fields: [
        { type: 'text', id: 'table.title', label: 'Heading', help: EMPHASIS, default: 'Who brings what', maxLength: 50, required: true },
        { type: 'text', id: 'table.here', label: 'Left list', default: 'Here when you arrive', maxLength: 30 },
        {
          type: 'list', id: 'table.hereItems', label: 'Left list, lines', itemLabel: 'Line', maxItems: 5,
          fields: [{ type: 'text', id: 'text', label: 'Line', default: '', maxLength: 70, required: true }],
          default: [{ text: 'Tables and chairs for 160' }, { text: 'The lamps, already hung' }, { text: 'A kitchen for your caterer' }, { text: 'Parking in the lower field' }, { text: 'One of us, until the last car leaves' }],
        },
        { type: 'text', id: 'table.bring', label: 'Right list', default: 'You bring', maxLength: 30 },
        {
          type: 'list', id: 'table.bringItems', label: 'Right list, lines', itemLabel: 'Line', maxItems: 5,
          fields: [{ type: 'text', id: 'text', label: 'Line', default: '', maxLength: 70, required: true }],
          default: [{ text: 'A caterer you like' }, { text: 'Plates, glasses and linen' }, { text: 'Music, until eleven' }, { text: 'Flowers, or cut ours' }, { text: 'Somebody to marry you' }],
        },
        { type: 'image', id: 'table.photo', label: 'A table from above', aspectRatio: 0.5625, default: { src: '/photos/above-430.webp', alt: 'A plank table from directly above, five places laid on each side, asters and apples down the middle', width: 430, height: 764 } },
      ],
    },
    {
      id: 'rain',
      label: 'Rain',
      fields: [
        { type: 'text', id: 'rain.title', label: 'Heading', help: EMPHASIS, default: 'And if it rains', maxLength: 50, required: true },
        { type: 'longText', id: 'rain.text', label: 'Text', default: 'Then it rains, and you get married in the barn. It is kept clear for you all day. At nine that morning we look at the sky together, and if it is no good we carry the chairs in. The umbrellas live by the door.', maxLength: 320 },
        { type: 'image', id: 'rain.photo', label: 'Photograph', help: 'Dark on the left, where the words are.', aspectRatio: 1.78, default: { src: '/photos/rain-800.webp', alt: 'Rain on the orchard and an empty table, seen from inside the barn door, a crate of black umbrellas on the threshold', ...wide } },
      ],
    },
    {
      id: 'year',
      label: 'Sunsets',
      description: 'When the sun sets in each month you hold weddings. The times are calculated for your address (src/content/place.ts).',
      fields: [
        { type: 'text', id: 'year.title', label: 'Heading', help: EMPHASIS, default: 'Your month decides your light', maxLength: 60, required: true },
        { type: 'longText', id: 'year.text', label: 'Text', default: 'The gold is the last hour of sun on the 15th. Most couples put the photographs there and count backwards.', maxLength: 200 },
        { type: 'text', id: 'year.m5', label: 'May', default: 'Blossom, for ten days if we are lucky', maxLength: 60 },
        { type: 'text', id: 'year.m6', label: 'June', default: 'Long grass, the longest evenings', maxLength: 60 },
        { type: 'text', id: 'year.m7', label: 'July', default: 'Fireflies. Hot in the afternoon', maxLength: 60 },
        { type: 'text', id: 'year.m8', label: 'August', default: 'The first apples', maxLength: 60 },
        { type: 'text', id: 'year.m9', label: 'September', default: 'Harvest. Ladders in the trees', maxLength: 60 },
        { type: 'text', id: 'year.m10', label: 'October', default: 'Red hills, cold by nine', maxLength: 60 },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      description: 'The first question is set larger than the others.',
      fields: [
        {
          type: 'list', id: 'questions.items', label: 'Questions and answers', itemLabel: 'Question', maxItems: 7,
          fields: [
            { type: 'text', id: 'q', label: 'Question', default: '', maxLength: 70, required: true },
            { type: 'longText', id: 'a', label: 'Answer', default: '', maxLength: 300, required: true },
          ],
          default: [
            { q: 'What does a wedding here cost?', a: 'It depends on the month and the day of the week, so we don’t print one number. At the end of the tour you get the whole price list on paper, to take home. Nobody rings you the next morning.' },
            { q: 'Can you hold a date for us?', a: 'Not from this website. Ask on the tour and we will tell you which days are still open.' },
            { q: 'Who can come on the tour?', a: 'Whoever has an opinion. If that is more than four of you, write it in the note so we put the coffee on.' },
            { q: 'Can we bring the dog?', a: 'Yes, on a lead. There are sheep behind the barn.' },
            { q: 'We need another time.', a: 'Call or email and we will move your tour by hand. The website cannot change a booking.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The last invitation, and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: EMPHASIS, default: 'Come at the hour you like best', maxLength: 60, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'Pick a tour and a time. Wear shoes that can get wet.', maxLength: 200 },
        { type: 'image', id: 'book.photo', label: 'Photograph', help: 'Dark on the left, where the words are.', aspectRatio: 1.78, default: { src: '/photos/lamps-800.webp', alt: 'The long table late at night after dinner, candles burnt low under the lamps, a jacket left on a chair', ...wide } },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'Up the hill, past the red mailbox', maxLength: 60, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'The lane is gravel and the last bend is tight, so take it slowly. Park by the barn. If nobody comes out, we are in the trees: shout.', maxLength: 320 },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', default: 'Apples from August. Weddings from May.', maxLength: 90 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Thornbury Orchard · Wedding Barn & Orchard, Hudson Valley', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'A wedding barn and apple orchard in Rhinebeck, New York. See the place at noon, golden hour, dusk and night, and book a tour or a video walk-through.', maxLength: 170, required: true },
      ],
    },
  ],
});
