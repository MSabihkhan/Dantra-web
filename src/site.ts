/** Everything you will want to change is in this file. */
export const site = {
  /** Change it here and it changes everywhere. */
  name: 'Dantra',
  /** Your real address, for example 'https://dantra.pk'. Empty = search engines are told to stay away. */
  url: 'https://dantra-delta.vercel.app',
  /** Digits only, with country code, for example '923001234567'. */
  whatsapp: '',
  email: 'mailmsabih@gmail.com',
  /** From the Loom share link: loom.com/share/THIS_PART. The tour appears under the product video when this is filled in. */
  loom: { id: '', uploaded: '2026-12-25' },
  title: 'Dental Clinic Software in Pakistan',
  description:
    'Dental clinic management software for Pakistan. Stop double bookings, let patients move their own visits, and see who still owes you, from any phone or computer.',
}

/** Google should only list the page once it has a real address and a way to reach you. */
export const ready = Boolean(site.url && (site.whatsapp || site.email))

const hello = `Hello, I would like to see ${site.name} for my dental clinic.`
export const contactLink = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(hello)}`
  : site.email
    ? `mailto:${site.email}?subject=${encodeURIComponent(`${site.name} demo`)}`
    : '#demo'

export const faqs = [
  { q: 'Do I need to install anything?', a: 'No. You get a web link and sign in. It works in the browser on a phone, tablet or computer.' },
  { q: 'Can patients book online?', a: 'Patients can move or cancel a visit they already have, using their private link. New visits are booked by your clinic, so your desk stays in control.' },
  { q: 'Does it send WhatsApp messages by itself?', a: 'It writes the reminder and opens the chat with the right patient. Your staff press send, from your own clinic number.' },
  { q: 'Can my receptionist see the profit?', a: 'No. Everyone has their own sign in. Reports and settings are only for the owner, and refunds can only be made by the owner.' },
  { q: 'What if an emergency patient walks in?', a: 'Add them as a walk-in. If the dentist is already busy you can still book, but you have to write the reason, and it is saved.' },
  { q: 'Does it work without internet?', a: 'No, it needs a connection. If the internet drops while a payment is saving, you can press save again and the money is not taken twice.' },
  { q: 'Can I take my data with me?', a: 'Yes. The owner can download patients and payments as files that open in Excel.' },
]
