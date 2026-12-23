import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'wedding-venue-golden-hour',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@thornburyorchard.example',
  referencePrefix: 'TO',
  sampleNotes: [
    'There will be four of us. We are thinking about late September.',
    'The hour we care about most: around 6:40 PM.',
    'Could we see the kitchen? Our caterer asked about the doors.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Nora Whitlock', email: 'nora.whitlock@example.com', phone: '+1 212 555 0118' },
    { name: 'Daniel Osei', email: 'daniel.osei@example.com', phone: '+1 845 555 0124' },
    { name: 'Priya Raman', email: 'priya.raman@example.com', phone: '+1 917 555 0131' },
    { name: 'Lucas Ferreira', email: 'lucas.ferreira@example.com', phone: '+1 718 555 0142' },
    { name: 'Hannah Feld', email: 'hannah.feld@example.com', phone: '+1 914 555 0107' },
    { name: 'Marcus Dell', email: 'marcus.dell@example.com', phone: '+1 646 555 0163' },
    { name: 'Yuki Tanabe', email: 'yuki.tanabe@example.com', phone: '+1 347 555 0175' },
    { name: 'Clara Novak', email: 'clara.novak@example.com', phone: '+1 518 555 0189' },
    { name: 'Theo Abrams', email: 'theo.abrams@example.com', phone: '+1 203 555 0192' },
    { name: 'Imani Brooks', email: 'imani.brooks@example.com', phone: '+1 845 555 0136' },
  ],
};
