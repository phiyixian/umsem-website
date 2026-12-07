export interface Milestone {
  end: string; // YYYY-MM-DD — the "We are here" marker advances automatically after this date
  when: string;
  what: string;
  isFinish?: boolean;
}

export const milestones: Milestone[] = [
  {
    end: '2026-08-31',
    when: 'Jul–Aug 2026',
    what: 'Buy materials and tools, start assembling parts',
  },
  {
    end: '2026-09-30',
    when: 'Sep 2026',
    what: 'Event location and dates announced',
  },
  {
    end: '2026-11-30',
    when: 'Nov 2026',
    what: 'Preliminary technical report and registration submitted',
  },
  {
    end: '2027-01-15',
    when: 'Dec 2026–Jan 2027',
    what: 'Final assembly, testing and shipping the car',
  },
  {
    end: '2027-02-28',
    when: 'Jan–Feb 2027',
    what: 'Race days in Qatar',
    isFinish: true,
  },
];
