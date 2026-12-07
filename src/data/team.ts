export interface TeamUnit {
  grp?: string;
  name: string;
  hodLabel?: string;
  hod: string[];
  members: string[];
}

export interface TeamGroup {
  id: 'technical' | 'admin';
  title: string;
  columns: number;
  units: TeamUnit[];
}

export const leadership = {
  president: 'Phi Yi Xian',
  vicePresident: 'Mariam',
  commercialAdvisors: ['Lee Wuen Han', 'Teoh Chi Yang'],
  technicalAdvisors: ['Dr. Nursyahirah', 'Dr. Rahizar', 'Dr. Adeeb', 'Dr. Anis'],
  industrialAdvisor: {
    name: 'Mr. Jagjeet Singh',
    role: 'Founder & CEO, Wheelspin Motorsports Sdn. Bhd.',
  },
};

export const teamGroups: TeamGroup[] = [
  {
    id: 'technical',
    title: 'Technical team',
    columns: 3,
    units: [
      {
        grp: 'Mechanical',
        name: 'Chassis & Body',
        hodLabel: 'HODs',
        hod: ['Shaktyamurthy Rama Murthy', 'Muhammad Isyraf'],
        members: [
          'Shayeed Athir Karim',
          'Tan Yik Hui',
          'Muhammad Iqmal Ameer',
          'Henry Leong CHS',
          'Nicholas',
        ],
      },
      {
        grp: 'Mechanical',
        name: 'Steering & Brakes',
        hod: ['Chee Wei Ian'],
        members: [
          'Chew Chin Siang',
          'Eizral Eizarel bin Ezrin',
          'Ong Jing Zhen',
          'Teah Tze Junn',
          'Jared Chow Zhekai',
          'Lai Sheng Jun',
        ],
      },
      {
        grp: 'Electrical',
        name: 'Motor Control & Circuitry',
        hod: ['Hong Rui Leong'],
        members: [
          'Tiong Jia Hui',
          'Ng Anson',
          'Goh Yong Qin',
          'Darrent Meah',
          'Janisah Goh',
        ],
      },
      {
        grp: 'Electrical',
        name: 'Energy & Power',
        hod: ['Ooi Qian Ken'],
        members: [
          'Loh Yuan Qi',
          'Tan Jia Shun',
          'Joo Eu-Jin',
          'Lim Zheng Hao',
          'Lee Wen Yi',
          'Wei Xuen (Bob)',
        ],
      },
      {
        grp: 'Electrical',
        name: 'Data & Telemetry',
        hod: ['Noel Lim'],
        members: ['Yong Chee Shean', 'Benson Choong Xin Li'],
      },
      {
        grp: 'On track',
        name: 'Drivers & Strategy',
        hod: ['Wong Zhi Sean'],
        members: ['Muhammad Mahathir Shahid', 'Aniq Aiman', 'Fan Zhi Xuan'],
      },
    ],
  },
  {
    id: 'admin',
    title: 'Admin team',
    columns: 4,
    units: [
      {
        name: 'Industrial Relations',
        hod: ['Lim Zheng Hao'],
        members: [
          'Goh Yu Xian',
          'Lim Yong Hen',
          'Lee Wen Yi',
          'Yu Er Xiang',
          'Riva Salwa Eldiama',
          'Jerrald Chong Hung Yi',
        ],
      },
      {
        name: 'Finance & Sponsorship',
        hod: ['Nicholas (Nick)'],
        members: [
          'Khandaker Rafi Ahmed',
          'Ooi Zi Chen',
          'Yip Wang Hing Daniel',
          'Ho Jin Xian',
        ],
      },
      {
        name: 'Multimedia & Publicity',
        hod: ['Daryl Goh U Jyn'],
        members: [
          'Joelyn Low Joe Xing',
          'Nisrina Amalia Chairani',
          'Liu Wei Quan',
          'Yee Chin Hooi',
          'Liew Yi Ling',
        ],
      },
      {
        name: 'I.T. Specialist',
        hodLabel: 'Specialist',
        hod: ['Dhaneesh a/l Kannan'],
        members: [],
      },
    ],
  },
];
