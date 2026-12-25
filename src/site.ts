/** Everything you will want to change is in this file. */
export const site = {
  /** Change it here and it changes everywhere. */
  name: 'Dantra',
  /** Your real address, for example 'https://dantra.pk'. Empty = search engines are told to stay away. */
  url: 'https://dantra-delta.vercel.app',
  /** Where the app itself lives. The sign-up and sign-in links go here. */
  app: 'https://13-235-165-107.sslip.io',
  /** Rupees for one clinic for one month, after the free first month. The app's own free days are DENTAL_TRIAL_DAYS. */
  price: 4999,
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

export const signupLink = `${site.app}/signup`
export const loginLink = `${site.app}/login`
export const price = `Rs ${site.price.toLocaleString('en-US')}`

export const more = [
  ['Walk-ins', 'Add someone who just came through the door in a few taps.'],
  ['Follow-up calls', 'A list of who to call today, after treatment or for a regular checkup.'],
  ['X-rays and photos', 'Kept in the patient file, next to their visits.'],
  ['Medical alerts', 'Diabetes, allergies and blood pressure show beside the name.'],
  ['Expenses and profit', 'Write down lab, rent and materials. See each month at a glance.'],
  ['More than one branch', 'Each branch has its own chairs, hours and cash drawer.'],
]

export const priceFaqs = [
  { q: 'Do I need a card to start?', a: 'No. You make your account with your name, phone and email, and start using it.' },
  { q: 'What happens when the free month ends?', a: `To carry on, you pay ${price} for the next month. You get 3 extra days to sort it out. After that you can still open everything, but not add or change anything until you pay.` },
  { q: 'Will I be charged by surprise?', a: 'No. We do not ask for a card, so nothing can be taken automatically. You decide each month.' },
  { q: 'Is my data deleted if I stop?', a: 'Not when a plan ends. Your records stay and you can still look at them.' },
  { q: 'How do I pay?', a: 'There is no online payment yet. Write to us and we will arrange it with you.' },
]

export const faqs = [
  { q: 'Do I need to install anything?', a: 'No. You get a web link and sign in. It works in the browser on a phone, tablet or computer.' },
  { q: 'Can patients book online?', a: 'Patients can move or cancel a visit they already have, using their private link. New visits are booked by your clinic, so your desk stays in control.' },
  { q: 'Does it send WhatsApp messages by itself?', a: 'It writes the reminder and opens the chat with the right patient. Your staff press send, from your own clinic number.' },
  { q: 'Can my receptionist see the profit?', a: 'No. Everyone has their own sign in. Reports and settings are only for the owner, and refunds can only be made by the owner.' },
  { q: 'What if an emergency patient walks in?', a: 'Add them as a walk-in. If the dentist is already busy you can still book, but you have to write the reason, and it is saved.' },
  { q: 'Does it work without internet?', a: 'No, it needs a connection. If the internet drops while a payment is saving, you can press save again and the money is not taken twice.' },
  { q: 'Can I take my data with me?', a: 'Yes. The owner can download patients and payments as files that open in Excel.' },
]
