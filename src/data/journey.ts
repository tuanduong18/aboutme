// The five journey chapters. Edit text here; components only handle layout.
// Sources: context/achievements.md (certificates), the VOV profile of 22 Jul 2023, and the owner's answers.
import type { ImageMetadata } from 'astro';
import firstGold from '../assets/photos/first-gold-2016.jpg';
import simoc from '../assets/photos/simoc-2019.jpg';
import apho from '../assets/photos/apho-2023.jpg';
import ipho from '../assets/photos/ipho-2023.jpg';
import labourOrder from '../assets/photos/labour-order.jpg';
import recent from '../assets/photos/recent.jpg';

/**
 * gold = gold or first place · silver · ring = honourable mention · honour = state honour ·
 * plain = a milestone that isn't a contest result (short dash, not in the legend)
 */
export type ResultKind = 'gold' | 'silver' | 'ring' | 'honour' | 'plain';

export interface Result {
  kind: ResultKind;
  text: string;
  year?: string;
  note?: string;
}

export interface Photo {
  src: ImageMetadata;
  alt: string;
  caption: string;
  /**
   * Aspect-ratio treatment of the frame; omit to keep the photo's own ratio.
   * portrait = 4:5 anchored to the bottom edge. Never use a frame on medal or trophy photos.
   */
  frame?: 'square' | 'portrait';
}

export interface Chapter {
  id: string;
  year: string;
  place: string;
  title: string;
  paragraphs: string[];
  quote?: { vi: string; en: string; lead: string; after: string };
  results: Result[];
  photos: Photo[];
  /** A closing line; the words "my résumé" in it become a link to the PDF. */
  resumeNote?: string;
}

export const chapters: Chapter[] = [
  {
    id: 'ch-2016',
    year: '2016',
    place: 'Hanoi',
    title: 'A maths gold at 10',
    paragraphs: [
      "It started with Toán Tuổi Thơ, Vietnam's children's maths magazine. I mailed in answers to its monthly problems, and in June 2016 its national club contest gave me my first national gold.",
    ],
    results: [{ kind: 'gold', text: 'Gold, National Toán Tuổi Thơ Club contest', year: '2016' }],
    photos: [
      {
        src: firstGold,
        frame: 'square',
        alt: 'Ten-year-old Duong in a school uniform holding his certificate, medal around his neck, at the 2016 closing ceremony in Hanoi.',
        caption: 'Closing ceremony, Hanoi, June 2016.',
      },
    ],
  },
  {
    id: 'ch-2019',
    year: '2019',
    place: 'Singapore',
    title: 'Competing abroad at 13',
    paragraphs: [
      'Grade 8 was my busiest year of maths contests. That July I travelled to Singapore for SIMOC and came home with a silver.',
    ],
    results: [
      { kind: 'gold', text: 'Gold, Singapore Mathematical Olympiad (Junior)', year: '2019' },
      { kind: 'gold', text: 'National Champion, International Kangaroo Math Contest, Vietnam', year: '2019' },
      { kind: 'gold', text: 'Top scorer of Grade 8, Mathematical Young Talent Search, Vietnam Mathematical Society', year: '2019' },
      { kind: 'silver', text: 'Silver, SIMOC, Singapore', year: '2019' },
    ],
    photos: [
      {
        src: simoc,
        alt: 'Duong in a red Vietnam team shirt with a medal, in the SIMOC 2019 auditorium in Singapore.',
        caption: 'SIMOC 2019, Singapore.',
      },
    ],
  },
  {
    id: 'ch-2020',
    year: '2020–23',
    place: 'Hải Phòng',
    title: 'Switching to physics',
    paragraphs: [
      'For high school I applied to the maths class at Tran Phu High School for the Gifted, with physics as my backup. I placed near the top in both and ended up in physics.',
      'Much of what I learned came from past olympiad papers I found online, translated and worked through on my own. Computational thinking ran alongside: I won the national Bebras challenge three times.',
    ],
    results: [
      { kind: 'gold', text: 'First Prize, Vietnam National Physics Olympiad', year: '2023', note: 'Second Prize in Grade 11, 2022' },
      { kind: 'gold', text: 'National Champion, Bebras Vietnam Computational Thinking Challenge', year: '2020 · 2022 · 2023' },
      { kind: 'gold', text: 'Overall Champion, International Junior Math Olympiad', year: '2021' },
      { kind: 'ring', text: 'Honourable Mention, Asian Physics Olympiad, Ulaanbaatar', year: '2023' },
    ],
    photos: [
      {
        src: apho,
        alt: 'Duong in a suit with a team lanyard, giving a thumbs-up in front of a monument in Ulaanbaatar.',
        caption: 'Ulaanbaatar, May 2023, during the Asian Physics Olympiad.',
      },
    ],
  },
  {
    id: 'ch-2023',
    year: '2023',
    place: 'Tokyo',
    title: 'Silver at the IPhO',
    paragraphs: [],
    quote: {
      lead: "I was one of five students on Vietnam's team at the 53rd International Physics Olympiad. After the practical exam, this is what I told our team's observer:",
      vi: 'Thầy ơi, em rơi mất vàng rồi…',
      en: "Teacher, I've dropped the gold…",
      after: 'I came home with silver, and Vietnam awarded me the Third-Class Labour Order for it.',
    },
    results: [
      { kind: 'silver', text: 'Silver medal, International Physics Olympiad, Tokyo', year: '2023' },
      { kind: 'honour', text: 'Third-Class Labour Order, a Vietnamese state honour' },
    ],
    photos: [
      {
        src: ipho,
        alt: 'Duong holding the Vietnamese flag, silver medal around his neck, at the IPhO 2023 closing ceremony in Tokyo.',
        caption: 'Closing ceremony, IPhO 2023.',
      },
      {
        src: labourOrder,
        alt: 'Duong holding the framed Labour Order certificate beside the presenting official at the Presidential Palace in Hanoi.',
        caption: 'Receiving the Labour Order at the Presidential Palace, Hanoi.',
      },
    ],
  },
  {
    // Owner's answers, 2026-12-13: almost no programming before NUS; the reason for switching is
    // "I enjoy overcoming the odds and I love writing code to create realistically useful projects".
    // The TA role, Dean's List and internship may be named in one line each; details stay on the résumé.
    id: 'ch-2024',
    year: '2024–now',
    place: 'Singapore',
    title: 'Physics to code, from scratch',
    paragraphs: [
      'In August 2024 I started Computer Science at NUS on an ASEAN Undergraduate Scholarship, five years after I competed at SIMOC here. I had written almost no code before.',
      'Why switch? I enjoy overcoming the odds, and I love writing code that turns into something genuinely useful.',
    ],
    results: [
      { kind: 'plain', text: 'Teaching Assistant, CS1231S Discrete Structures, NUS', year: '2025' },
      { kind: 'plain', text: "Dean's List, NUS", year: 'AY2025/26 Sem 2' },
      { kind: 'plain', text: 'Software Engineering Intern, Aastar Trading', year: 'Jun – Dec 2026' },
    ],
    photos: [
      {
        src: recent,
        frame: 'portrait',
        alt: 'Duong today, smiling in a white T-shirt on the open deck of a boat under a cloudy sky.',
        caption: 'Off the clock.',
      },
    ],
    resumeNote: 'The details are on my résumé.',
  },
];
