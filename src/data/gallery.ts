import type { ImageMetadata } from 'astro';
import wsTeam from '../assets/img/ws-team.jpg';
import visitGiga from '../assets/img/visit-giga.jpg';
import revSteer from '../assets/img/rev-steer.jpg';
import racerPoster from '../assets/img/racer-poster.jpg';
import wsWide from '../assets/img/ws-wide.jpg';
import revDrive from '../assets/img/rev-drive.jpg';
import visitBike from '../assets/img/visit-bike.jpg';
import meet from '../assets/img/meet.jpg';
import social from '../assets/img/social.jpg';
import keychain from '../assets/img/keychain.jpg';
import wsAdvisor from '../assets/img/ws-advisor.jpg';
import deptA from '../assets/img/dept-a.jpg';
import deptB from '../assets/img/dept-b.jpg';
import deptC from '../assets/img/dept-c.jpg';

export type GalleryCategory = 'Workshop' | 'Industry' | 'Events' | 'Team';

export interface GalleryItem {
  img: ImageMetadata;
  alt: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  tall?: boolean;
}

export const galleryItems: GalleryItem[] = [
  {
    img: wsTeam,
    alt: 'Members working on the existing car in the lab',
    title: 'Workshop days',
    caption: 'Stripping down and studying the existing car before the new build.',
    category: 'Workshop',
  },
  {
    img: visitGiga,
    alt: 'UM-SEM members at Gigafactory Malaysia, NMB',
    title: 'Industrial visit',
    caption: "Learning how it's done at Gigafactory Malaysia (NMB).",
    category: 'Industry',
  },
  {
    img: revSteer,
    alt: 'A member presenting steering design to the team',
    title: 'Design reviews',
    caption: 'Each department presents its design to the whole team for feedback.',
    category: 'Workshop',
  },
  {
    img: racerPoster,
    alt: 'Poster for the UM-SEM Racer game',
    title: 'UM-SEM Racer',
    caption: 'Our energy-saving driving game at TEF 2026, 13–17 October 2026.',
    category: 'Events',
    tall: true,
  },
  {
    img: wsWide,
    alt: 'Team working in the chassis dynamometer test lab',
    title: 'In the test lab',
    caption: 'Hands-on sessions in the chassis dynamometer lab.',
    category: 'Workshop',
  },
  {
    img: revDrive,
    alt: 'Drivers and Strategy presentation',
    title: 'Drivers & Strategy',
    caption: 'Planning how to finish the race on as little energy as possible.',
    category: 'Workshop',
  },
  {
    img: visitBike,
    alt: 'Team members listening to an industry engineer next to motorcycles',
    title: 'Learning from industry',
    caption: 'Time with practising engineers, beside real machines.',
    category: 'Industry',
  },
  {
    img: meet,
    alt: 'Planning session in the lab',
    title: 'Planning sessions',
    caption: 'Budgets, parts lists and next steps, worked out together.',
    category: 'Team',
  },
  {
    img: social,
    alt: 'Members cheering in a classroom',
    title: 'General meetings',
    caption: 'Where the whole team gets together.',
    category: 'Team',
  },
  {
    img: keychain,
    alt: 'Yellow UM-SEM keychain',
    title: 'First merch',
    caption: 'The UM-SEM keychain.',
    category: 'Events',
    tall: true,
  },
  {
    img: wsAdvisor,
    alt: 'Team members with the existing UM-SEM car, number 201, in the workshop',
    title: 'Car #201 returns to the workshop',
    caption: "The team's existing car, serving as the reference point for the new build.",
    category: 'Workshop',
  },
  {
    img: deptA,
    alt: 'Chassis and Body, Steering and Brakes, and Data and Telemetry teams',
    title: 'Mechanical & Telemetry crews',
    caption: 'Chassis & Body, Steering & Brakes, and Data & Telemetry teams.',
    category: 'Team',
  },
  {
    img: deptB,
    alt: 'UM-SEM technical team in the workshop, including Energy and Power',
    title: 'Workshop & Energy team',
    caption: 'Technical members collaborating in the Universiti Malaya workshop.',
    category: 'Team',
  },
  {
    img: deptC,
    alt: 'Motor Control and Circuitry team',
    title: 'Motor Control & Circuitry',
    caption: 'Designing the powertrain electronics, MCU and VCU.',
    category: 'Team',
  },
];
