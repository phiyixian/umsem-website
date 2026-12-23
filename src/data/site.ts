export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  name: 'UM-SEM',
  fullName: 'Universiti Malaya Shell Eco-marathon Team',
  tagline: 'We build energy-efficient vehicles, period.',
  description:
    "UM-SEM is Universiti Malaya's Shell Eco-marathon team: students designing, building and racing a battery-electric prototype.",
  location: 'Faculty of Engineering, Universiti Malaya, 50603 Kuala Lumpur, Malaysia',
  shortLocation: 'Kuala Lumpur, Malaysia',
  email: 'umsem40@gmail.com',
  season: 'Season 2026/27',
  raceEvent: 'Shell Eco-marathon United States, Indianapolis Motor Speedway',
  // Official dates from shellecomarathon.com (Shell notes they are subject to change)
  raceTargetDate: '2027-04-06',
  raceEndDate: '2027-04-10',
  socials: {
    linkedin: {
      label: 'LinkedIn · umsem',
      handle: 'umsem',
      url: 'https://www.linkedin.com/company/umsem',
    },
    instagram: {
      label: 'Instagram · @umsem2026',
      handle: '@umsem2026',
      url: 'https://www.instagram.com/umsem2026/',
    },
  },
  // Flip `open` to true and add your application form URL when recruitment opens
  recruitment: {
    open: false,
    intakeLabel: '2026/27 Season',
    nextIntakeNote:
      'Recruitment is closed for this season. Follow us on Instagram or email us to hear when the next intake opens.',
    applyUrl: '',
  },
  // Add a PDF file to public/docs/umsem-sponsorship-deck.pdf and set path below when ready
  sponsorshipDeckUrl: '',
  nav: [
    { label: 'About', href: '/about' },
    { label: 'The Car', href: '/car' },
    { label: 'Team', href: '/team' },
    { label: 'Sponsors', href: '/sponsors' },
    { label: 'Updates', href: '/updates' },
    { label: 'Join Us', href: '/join' },
    { label: 'Contact', href: '/contact' },
  ] satisfies NavItem[],
  quickFacts: [
    { value: '50+', label: 'students across faculties' },
    { value: '10', label: 'technical and admin departments' },
    { value: '1', label: 'battery-electric prototype' },
    { value: '2nd', label: 'place at SEM Asia 2012, as Team UMech' },
  ],
} as const;
