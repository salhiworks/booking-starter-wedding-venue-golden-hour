# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this wedding venue tours website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. America/New_York>
Spelling and currency: <e.g. en-US, USD>
What the place is, in a few words: <e.g. a stone barn and a walled garden>
Latitude and longitude, and the day the dial shows (these go in src/content/place.ts: open and change that file too): <e.g. 51.75, -1.26, the second Saturday of June>
What happens at which hour on a wedding day: <e.g. 14:00 the ceremony, 17:30 dinner, 22:00 the last dance>
How many people sit in each room: <e.g. 120 in the barn, 40 in the garden room>
What is there, what couples bring, and what happens in rain: <e.g. chairs are there, bring a caterer, the ceremony moves inside>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name, what and where
   - First screen: headline, main button, which day the dial shows, what happens when
   - Tours: heading, what is booked here
   - The place: outside, chairs outside, text, small room, chairs in the small room, text, big room, chairs in the big room, text
   - What comes with it: heading, left list, left list, lines, right list, right list, lines
   - Rain: heading, text
   - Sunsets: heading, text, may, june, july, august, september, october
   - Questions: questions and answers
   - Booking: heading, text
   - Visit: heading, finding us
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The website books visits. It never holds, sells or prices a wedding date, and it says so beside the tours, in the questions and in the booking window.
- The numbers of chairs, the closing hour, the rain plan, what is included and the price list handed over at the end of a tour are examples of one fictional venue. Replace every one with what is true for yours before you publish, and check the numbers against your own permits.
- No awards, reviews, years, number of weddings or press mentions are claimed anywhere.
- The pictures are illustrations of a place that does not exist. A venue has to show itself: replace them all before you publish.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. The page and the booking window list the tours in two groups. A service with “planning” in its name goes under “Once you have a date with us”, everything else under “While you are still looking” (GROUPS in `src/content/words.ts`). A service with “golden” in its name also shows today's sunset. A line starting with “Good for:” at the end of a description is set in italics. The words after a booking change for names with “video” or “planning”.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Check that `src/content/place.ts` holds your own place and day. The curve, the sunset on the dial and the months follow from it.
- Write the moments of your own day in the Website tab (First screen → What happens when). They take a 24-hour time such as 16:30.
- Replace the four first-screen photographs together: same spot, same lens, at noon, an hour before sunset, half an hour after it and at night. Leave calm sky in the upper third.
- Check the numbers of chairs and the closing hour against your permits and your insurance.
- If you print prices for weddings, add them to the first question. If you do not, keep the promise about the price list only if you hand one out.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Bookings are confirmed at once; switch to requests in Booking policies if you prefer to check each one.
