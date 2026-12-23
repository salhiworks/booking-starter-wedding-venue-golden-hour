/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the orchard',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the orchard',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'the orchard',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'the orchard’s local time',
  /** One booking, singular and plural, and with its article. */
  booking: 'tour',
  bookings: 'tours',
  aBooking: 'a tour',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Tour', title: 'Choose your tour' },
    time: { label: 'Date & time', title: 'Choose a day and an hour' },
    details: { label: 'Your details', title: 'Who should we look out for?' },
  },

  /** The booking summary. */
  lengthLabel: 'Length',
  priceLabel: 'Price',
  /** Said under a price that is not free. */
  payNote: 'Paid here, not online',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price, confirmed with you before anything begins',
  freeNote: 'Holds no wedding date',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: '',
  phoneHint: 'In case you get lost on the way up.',
  notesLabel: 'Anything we should know',
  notesHint: 'How many of you, and the month you have in mind. No card details, please.',

  /** Buttons. */
  confirmButton: 'Book this tour',
  requestButton: 'Send my request',
  againButton: 'Book another tour',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while the owner reviews your request',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the owner',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  if (pending) return 'Until it’s confirmed, this is a request, not a confirmed time.';
  if (/video/i.test(serviceName)) return 'We write to you with the link before the call. Have your questions ready and we will point the camera at them.';
  if (/planning/i.test(serviceName)) return 'Bring your list and your caterer’s phone number. We sit in the long room.';
  return 'Wear shoes that can get wet. Park by the barn and come and find us.';
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [
  { id: 'looking', label: 'While you are still looking', test: /^(?!.*planning)/i },
  { id: 'planning', label: 'Once you have a date with us', test: /planning/i },
];
export const OTHER_GROUP = 'More';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'side',
  picker: 'rows',
};
