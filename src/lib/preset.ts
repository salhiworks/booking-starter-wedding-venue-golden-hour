import type { Preset } from '@profitstudio/booking-engine';

/**
 * This business's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one private tour for one couple and their guests
 */
export const sitePreset = {
  id: 'wedding-venue',
  label: 'Wedding Venue Tours',
  terminology: { customer: 'couple', customers: 'couples', booking: 'tour', bookings: 'tours' },
  previewBusiness: {
    name: 'Thornbury Orchard',
    currency: 'USD',
    locale: 'en-US',
    contact: { email: 'hello@thornburyorchard.example', phone: '(845) 555-0159', address: '480 Orchard Road, Rhinebeck, NY' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 1440,
    maxAdvanceDays: 90,
    autoConfirm: true,
    requirePhone: false,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  // Late on two evenings, so couples can see the lamps on; short on Saturdays, because Saturdays are weddings.
  workingHours: [
    { weekday: 3, start: '12:00', end: '20:00' },
    { weekday: 4, start: '12:00', end: '20:00' },
    { weekday: 5, start: '10:00', end: '16:00' },
    { weekday: 6, start: '09:00', end: '13:00' },
    { weekday: 7, start: '11:00', end: '18:00' },
  ],
  services: [
    {
      name: 'The Orchard Tour',
      description: 'The whole place on foot: the orchard, the barn, the long room, the kitchen and where the cars go. Good for: a first look',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Golden Hour Tour',
      description: 'The same walk in the light everyone wants. Choose a start about an hour before sunset. Good for: thinking about photographs',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Tour with Your Parents',
      description: 'A slower walk with chairs along the way, and coffee in the long room at the end. Good for: a second visit, with family',
      durationMinutes: 75,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Video Walk-Through',
      description: 'We carry the phone, you say where to point it. A video call; we email you the link. Good for: couples who live far away',
      durationMinutes: 30,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Planning Visit',
      description: 'For couples who already have a date with us. Tables, times, trucks and the rain plan, at one table with a pencil. Good for: the last three months',
      durationMinutes: 90,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
  ],
} satisfies Preset;
