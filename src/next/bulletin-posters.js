const cloud = 'https://res.cloudinary.com/diy08lj9x/image/upload';

export const bulletinPosters = [
  {
    title: 'Student Showcase, January 15',
    flyerImage: `${cloud}/v1794839709/09650b81-a9f0-4d5f-b8ac-fc3d96386eb4.png`,
    flyerAlt: 'Student showcase flyer. Friday, January 15, 6:30 to 9:30 PM at Cross Roads Pizza and Pub in Rocklin. Sign-ups at the front desk.',
    startsAt: '2027-01-15T18:30:00-08:00',
    endsAt: '2027-01-15T21:30:00-08:00',
    location: 'Cross Roads Pizza & Pub, Rocklin, CA',
    description: 'Our next student showcase at Cross Roads Pizza. All levels are welcome. Sign up at the front desk.',
    action: { label: 'Sign up at the front desk', href: 'mailto:admin@headlinermusicacademy.com?subject=Student%20showcase%20January%2015' },
  },
  {
    title: 'Student Showcase at Cross Roads Pizza',
    flyerImage: `${cloud}/v1794837136/a52026b9-0267-4104-94c9-80879c6e1b5f.png`,
    flyerAlt: 'Student showcase flyer. November 13, 2026, 6:30 to 9:30 PM at Cross Roads Pizza and Pub in Rocklin. All levels welcome.',
    startsAt: '2026-11-13T18:30:00-08:00',
    endsAt: '2026-11-13T21:30:00-08:00',
    location: 'Cross Roads Pizza & Pub, Rocklin, CA',
    description: 'Anomaly Syndrome played their first show, with Nirvana and Paramore covers and songs of their own, plus sets from our other students. All levels are welcome.',
    action: { label: 'Sign up at the front desk', href: 'mailto:admin@headlinermusicacademy.com?subject=Student%20showcase' },
  },
  {
    title: 'Grand Opening and Ribbon Cutting',
    flyerImage: `${cloud}/c_crop,h_1046,w_1104,g_north/v1792683210/ef577d7e-7893-4d54-9891-bb7231b64d1b.png`,
    flyerAlt: 'Grand opening flyer. Friday, November 6. Ribbon cutting at 3 PM, cocktails and finger food at 5 PM, and live music at 5 PM, at 2311 Sunset Blvd in Rocklin.',
    startsAt: '2026-11-06T15:00:00-08:00',
    description: 'We cut the ribbon with the Rocklin Chamber of Commerce at 3 PM, then celebrated with cocktails, finger food, and live music from Sunkast, Traktion, Londyn, AJ, and Samme.',
  },
  {
    title: 'Closed November 26 and 27',
    flyerImage: `${cloud}/v1794836859/5913ef26-a3a4-424d-bfbe-9c91c4783ea0.png`,
    flyerAlt: 'Closure flyer. Headliner will be closed November 26 and 27. No lessons will be held or billed on these dates. Enjoy the holiday.',
    startsAt: '2026-11-26T00:00:00-08:00',
    endsAt: '2026-11-28T00:00:00-08:00',
    allDay: true,
    description: 'Headliner will be closed November 26 and 27 for Thanksgiving. No lessons will be held or billed on these dates. Enjoy the holiday.',
  },
  {
    title: 'Halloween Sidewalk Showcase',
    flyerImage: `${cloud}/v1792525200/32d5df78-d533-4af8-b163-2ccb5bab2bf2.png`,
    flyerAlt: 'Halloween Sidewalk Showcase flyer. October 31, 6–8 PM, at 2311 Sunset Blvd. All levels welcome. Contact the front desk to sign up.',
    startsAt: '2026-10-31T18:00:00-07:00',
    endsAt: '2026-10-31T20:00:00-07:00',
    description: 'Join us for the Halloween Sidewalk Showcase at 2311 Sunset Blvd. All levels are welcome, and sign-ups are open through the front desk.',
    action: { label: 'Contact the front desk to sign up', href: 'mailto:admin@headlinermusicacademy.com?subject=Halloween%20Sidewalk%20Showcase' },
  },
  {
    title: 'Leave us a review',
    flyerImage: `${cloud}/v1792525426/277c9121-7340-4931-a6a2-89bf04cc637c.png`,
    flyerAlt: 'Leave us a review on Google or Yelp. Flyer includes a QR code for each platform.',
    description: 'Share your experience at Headliner Music Academy. Scan the Google or Yelp QR code on the flyer to leave a review.',
  },
  {
    title: 'Little Rockers',
    flyerImage: `${cloud}/v1792525452/787f8caf-f20d-4e83-adb2-8dd59786cf4e.png`,
    flyerAlt: 'Little Rockers music classes for ages 3–5. Tuesdays 4–4:45 PM, Thursdays 5–5:45 PM, and Saturdays 10:30–11:15 AM.',
    description: 'Music classes for ages 3–5 with singing, dancing, rhythm games, instrument exploration, and musical storytelling. Classes meet Tuesdays from 4 to 4:45 PM, Thursdays from 5 to 5:45 PM, and Saturdays from 10:30 to 11:15 AM.',
    action: { label: 'Explore Little Rockers', href: '/little-rockers' },
  },
];

// Announcements belong on the board, but only dated events belong on the calendar.
// Events without an end time show their start time, matching published website content.
export const bulletinEvents = bulletinPosters.filter(poster => poster.startsAt);
