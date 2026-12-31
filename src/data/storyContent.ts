export interface ChapterMeta {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  theme: 'midnight' | 'blush' | 'parchment' | 'warm' | 'garden' | 'finale';
}

export interface AppreciationItem {
  id: number;
  title: string;
  text: string;
  backNote: string;
}

export interface ShayariEntry {
  id: string;
  label: string;
  lines: string[];
}

export interface PolaroidPhoto {
  id: string;
  src: string;
  assetName: string;
  alt: string;
  caption: string;
  tiltClass: string;
}

export interface JourneyStop {
  id: string;
  stepNumber: string;
  stopLabel: string;
  routeTag: string;
  title: string;
  paragraphs: string[];
}

export interface FamilyMemoryEntry {
  id: string;
  title: string;
  subtitle: string;
  assetPath: string;
  assetName: string;
  alt: string;
  paragraphs: string[];
  theme: 'childhood' | 'ganpati' | 'cheru';
}

export interface FlowerItem {
  id: 'tulip' | 'rose' | 'cherry' | 'lavender';
  name: string;
  subtitle: string;
  message: string;
  accentColor: string;
  bgTint: string;
}

export interface EverydayDreamItem {
  id: 'coffee' | 'panipuri' | 'cuddle';
  title: string;
  kicker: string;
  text: string;
  imageSrc: string;
  imageAlt: string;
}

/**
 * Privacy & Access Gate Configuration.
 * Set `requirePasscode` to `true` if you want a private welcome passphrase
 * before Rishim enters her universe.
 */
export const STORY_CONFIG = {
  siteTitle: 'BACCHA — MY FAVOURITE PART OF 2027',
  recipientName: 'Rishim',
  nickname: 'Baccha',
  nicknames: ['Baccha', 'Rishu', 'Rish', 'Sweetheart', 'Honeybee', 'Baby'] as const,
  relationshipStart: '11 December 2026',
  celebrationDates: '31 December 2026 – 1 January 2027',
  coreMessage:
    '2026 gave me someone I never knew I needed, and 2027 is the first year in which I get to call her mine.',
  audioTrackTitle: 'Night Changes',
  audioTrackArtist: 'One Direction',
  audioAssetPath: '/assets/night-changes.mp3',
  audioAssetName: 'night-changes.mp3',
  accessGate: {
    requirePasscode: false,
    passcodeHint: 'What do I love calling you? (Hint: Baccha or Rishu)',
    acceptedCodes: ['baccha', 'rishim', 'rishu', 'rish', 'honeybee', '11122026', '2027'],
  },
} as const;

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'chapter-1',
    number: '01',
    shortTitle: 'Universe',
    title: 'Opening Letter & Universe',
    theme: 'midnight',
  },
  {
    id: 'chapter-2',
    number: '02',
    shortTitle: 'Adore',
    title: 'What I Adore & Infinity',
    theme: 'blush',
  },
  {
    id: 'chapter-3',
    number: '03',
    shortTitle: 'Shayaris',
    title: 'Shayaris & Jealousy Files',
    theme: 'parchment',
  },
  {
    id: 'chapter-4',
    number: '04',
    shortTitle: 'Journey',
    title: 'Our Journey, Family & Cheru',
    theme: 'warm',
  },
  {
    id: 'chapter-5',
    number: '05',
    shortTitle: 'Garden',
    title: 'Everlasting Flowers & Dreams',
    theme: 'garden',
  },
  {
    id: 'chapter-6',
    number: '06',
    shortTitle: '2027',
    title: 'New Year Finale & Letter',
    theme: 'finale',
  },
];

/**
 * IMPORTANT: Preserved verbatim as supplied. Do not modify wording.
 */
export const OPENING_LETTER = {
  heading: "Something I've been wanting to tell you...",
  text: "To begin with, I love you with a depth and passion that I have felt for no one else in this life. And if it astonishes you, it astonishes me as well. Not, I hasten to say, because you are not worthy of loving. Far from it. It's just that, first of all, I swore I would not get involved with another woman. Secondly, I have never had such a feeling before, and it's almost frightening. Thirdly, I would never have thought it possible that another human being could occupy my waking and sleeping thoughts to the exclusion of almost everything else.",
  sentences: [
    'To begin with, I love you with a depth and passion that I have felt for no one else in this life.',
    'And if it astonishes you, it astonishes me as well.',
    'Not, I hasten to say, because you are not worthy of loving. Far from it.',
    "It's just that, first of all, I swore I would not get involved with another woman.",
    "Secondly, I have never had such a feeling before, and it's almost frightening.",
    'Thirdly, I would never have thought it possible that another human being could occupy my waking and sleeping thoughts to the exclusion of almost everything else.',
  ],
  ctaLabel: "There's a little universe waiting for you ✨",
} as const;

export const OPENING_CONTENT = {
  greeting: 'Hey Rishu...',
  lead: 'I made a little corner of the internet just for you.',
  bodyParagraphs: [
    "Not a generic New Year wish — just our favourite memories, inside jokes, and all the tiny things I adore about you, sweetheart.",
  ],
  princessLines: [
    "There's only one princess in this universe.",
    "And unfortunately, she's ridiculously gorgeous.",
  ],
  ctaLabel: 'ENTER YOUR UNIVERSE ✨',
} as const;

export const APPRECIATION_HEADING = 'Little things I adore about you, Rish.';

export const APPRECIATION_ITEMS: AppreciationItem[] = [
  {
    id: 1,
    title: 'Softest Cheeks',
    text: 'Your ridiculously soft cheeks. Unlimited kisses mandatory.',
    backNote: 'Impossible to resist, baby.',
  },
  {
    id: 2,
    title: 'Those Eyes & Face',
    text: 'Your gorgeous face, your eyes, and every adorable little expression.',
    backNote: 'My favourite sight every single time.',
  },
  {
    id: 3,
    title: 'The Monstrous Laugh',
    text: 'Your monstrous laugh. How is a laugh this loud and this cute at once? 😭',
    backNote: 'Easily my favourite sound, honeybee.',
  },
  {
    id: 4,
    title: 'The Smallest Things',
    text: 'The way you remember tiny details nobody else notices.',
    backNote: 'You feel things so deeply, Rishu.',
  },
  {
    id: 5,
    title: 'Princess Energy',
    text: 'Your little princess energy and your love for warm hugs and cuddles.',
    backNote: 'My arms are permanently reserved for you.',
  },
  {
    id: 6,
    title: 'Everyday Magic',
    text: 'The way you turn ordinary days into my favourite memories.',
    backNote: 'Everything feels lighter with you around.',
  },
];

export const INFINITY_LOVE_SECTION = {
  heading: 'Infinity times. Still not enough.',
  badges: ['I LOVE YOU', 'I MISS YOU'] as const,
  revealLines: [
    'Some things never get old.',
    'Especially telling you that I love you and miss you.',
    'So, one more time, Baccha...',
    'I LOVE YOU INFINITY. ❤️',
  ],
} as const;

export const UNDERSTANDING_LETTER = {
  heading: 'I understand your little world.',
  paragraphs: [
    "I never get angry when you don't text me, because I know that whenever you get a second, you'll take that little moment to text me.",
    "I don't want you to feel that you have to be available every second.",
    'I understand that you have your own little world, your responsibilities and your moments.',
    'I just love knowing that somewhere in your busy day, you find a little moment for me.',
    'I love you, sweetheart, more than anything, my cutie pie. ❤️',
  ],
} as const;

export const SECRET_ENVELOPE = {
  title: 'One thing I wish you could see through my eyes.',
  paragraphs: [
    "It's not just your face, your eyes or your smile — it's the way you feel things so deeply and remember the tiniest details.",
    'The way you can be the cutest human alive and then suddenly unleash that monstrous laugh.',
    'I love all these little versions of you, honeybee. Never stop being yourself.',
  ],
} as const;

/**
 * IMPORTANT: Both original shayaris are preserved verbatim.
 * Do not rewrite, paraphrase, correct, or modify their wording.
 */
export const SHAYARI_HEADING = 'Two shayaris. One very dangerous girl.';

export const SHAYARIS: ShayariEntry[] = [
  {
    id: 'shayari-01',
    label: 'Shayari 01',
    lines: [
      'Chehra jaise chaand liye firti ho,',
      'Kadmon mein aasmaan liye firti ho.',
      'Mujhe marne ka iraada kar liya hai kya,',
      'Zulfon ka jaal liye firti ho.',
      'Aankhein bhi kamaal liye firti ho,',
      'Dil ka har sawaal liye firti ho.',
      'Waise bhi nazrein tumse hatti nahi,',
      'Aur tum ho ki til wala gaal liye firti ho',
    ],
  },
  {
    id: 'shayari-02',
    label: 'Shayari 02',
    lines: [
      'Jaante hue bhi anjaan banti ho, bevaja muje pareshan karti ho',
      'Aur puchti ho mujhse kya pasand hai?',
      'Jawaab khud ho fir bhi sawal karti ho',
    ],
  },
];

export const SHAYARI_AFTERMATH = [
  'Funny thing is, I still haven’t found enough words for you.',
  'And now, the girl I wrote shayaris for is the girl I get to call mine.',
] as const;

export const JEALOUSY_CONTENT = {
  heading: 'Our very serious relationship investigations.',
  episode1: {
    label: 'Episode 01',
    title: 'THE BHANGYASHREE INCIDENT',
    lines: [
      'Apparently, Bhangyashree was a threat to national security.',
      'One little name and suddenly someone became jealous. Investigation is still ongoing.',
    ],
  },
  episode2: {
    label: 'Episode 02',
    title: 'THE SHUBMAN GILL SITUATION',
    lines: [
      'Meanwhile, Shubman Gill somehow has a permanent seat in our relationship.',
      'And the funniest part? You got SO excited about the whole jealousy situation. 😭',
    ],
  },
  shubmanEvidence: {
    label: 'EVIDENCE NO. 001 — THE SUSPICIOUS BUS INCIDENT.',
    assetPath: '/assets/shubman-bus-ad.jpg',
    assetName: 'shubman-bus-ad.jpg',
    alt: "Secret photograph of Shubman Gill's advertisement on a bus",
    metadata: '18 DECEMBER 2026 | 8:24 AM',
    buttonLabel: 'THE STORY BEHIND THIS PHOTO 👀',
    caseTitle: 'CASE FILE: SHUBMAN GILL',
    storyLines: [
      'So, one fine morning, I was going to college.',
      "And suddenly, I spotted a certain someone's favourite celebrity crush on a bus advertisement.",
      'And guess what?',
      'I actually took out my phone and quickly clicked a photograph of that advertisement.',
      'Did I send it to you?',
      'NO.',
      'Why?',
      'Because, madam, I was a little jealous. 😭',
      "I kept that photograph to myself, and now I'm exposing my own secret.",
      'Imagine being jealous of someone on a BUS advertisement.',
      "Shubman, you've made my life difficult without even knowing me. 😂",
    ],
    stamp: 'JEALOUS BOYFRIEND — CAUGHT IN 4K.',
  },
  verdictTitle: 'BOTH GUILTY OF BEING JEALOUS.',
  verdictSentence: 'Case closed. Both parties are sentenced to unlimited cuddles.',
  stampText: 'LOVE COURT — CASE CLOSED ❤️',
} as const;

export const VIDYAVIHAR_JOURNEY = {
  heading: 'Who knew a delayed train could bring me closer to you?',
  stops: [
    {
      id: 'vidyavihar',
      stepNumber: '01',
      stopLabel: 'Vidyavihar Station',
      routeTag: 'Central Line · Platform Stop',
      title: 'SCENE 01 · VIDYAVIHAR STATION',
      paragraphs: [
        'I remember seeing you for the first time at Vidyavihar station.',
        'Neither of us probably knew that an ordinary day was about to become such a beautiful memory.',
      ],
    },
    {
      id: 'metro',
      stepNumber: '02',
      stopLabel: 'Metro journey',
      routeTag: 'Unexpected Detour · Together',
      title: 'SCENE 02 · THE UNEXPECTED METRO JOURNEY',
      paragraphs: [
        'Our train got late, and somehow we ended up travelling together in the metro.',
        'Maybe it was just a coincidence.',
        "But honestly, it's one of my favourite coincidences ever.",
      ],
    },
    {
      id: 'exhibition',
      stepNumber: '03',
      stopLabel: 'Exhibition',
      routeTag: 'Second Sighting · Conversations',
      title: 'SCENE 03 · THE EXHIBITION',
      paragraphs: [
        'Then I saw you again at the exhibition.',
        'And somewhere around those little meetings, conversations started becoming something more.',
      ],
    },
    {
      id: 'home-journeys',
      stepNumber: '04',
      stopLabel: 'Towards home',
      routeTag: 'Train · Metro · Ghatkopar Rickshaw',
      title: 'SCENE 04 · OUR LITTLE JOURNEYS',
      paragraphs: [
        'Whether it was travelling together on a railway or metro, or taking a rickshaw ride towards Ghatkopar, I remember those little moments.',
        "They might look ordinary to someone else, but they're some of my favourite memories.",
        'I only remember the best moments with you, and I want to create thousands more for my entire life, Baccha.',
      ],
    },
  ] as JourneyStop[],
  finalMessage: 'Our journey has only just begun. ❤️',
} as const;

export const COUPLE_POLAROIDS: PolaroidPhoto[] = [
  {
    id: 'couple-01',
    src: '/assets/couple-01.jpg',
    assetName: 'couple-01.jpg',
    alt: 'Photograph of Rishim and me together',
    caption: 'My favourite person in the frame.',
    tiltClass: '-rotate-2',
  },
  {
    id: 'couple-02',
    src: '/assets/couple-02.jpg',
    assetName: 'couple-02.jpg',
    alt: 'Second photograph of Rishim and me together',
    caption: 'My Love',
    tiltClass: 'rotate-2',
  },
];

export const FAMILY_MEMORIES: FamilyMemoryEntry[] = [
  {
    id: 'childhood',
    title: 'Before you became my Baccha.',
    subtitle: 'Her Childhood With Her Dad',
    assetPath: '/assets/rishim-childhood.jpg',
    assetName: 'rishim-childhood.jpg',
    alt: 'Childhood photograph of Rishim with her father',
    theme: 'childhood',
    paragraphs: [
      "Before you became the gorgeous girl I know today, you were someone's tiny little princess.",
      'I hope life always gives you reasons to smile just as genuinely and innocently as you did right here.',
    ],
  },
  {
    id: 'ganpati',
    title: 'Bappa, please keep my Rishu smiling.',
    subtitle: 'Ganpati Bappa',
    assetPath: '/assets/ganpati-bappa.jpg',
    assetName: 'ganpati-bappa.jpg',
    alt: 'Photograph of Rishim with Ganpati Bappa',
    theme: 'ganpati',
    paragraphs: [
      'My quiet prayer for you is that Bappa always keeps you protected, gives you strength on tough days, and brings every little dream of yours to life.',
      'May peace, warmth and happiness always surround you, sweetheart.',
    ],
  },
  {
    id: 'cheru',
    title: "And then there's little Cheru!",
    subtitle: 'Rishu’s Little Sister',
    assetPath: '/assets/cheru.jpg',
    assetName: 'cheru.jpg',
    alt: 'Photograph of Cheru, Rishim’s younger sister',
    theme: 'cheru',
    paragraphs: [
      "I've heard Cheru on call, and honestly, she might just be the best little sister someone could ever have.",
      "She's so cute, so adorable and has that innocent younger-child energy.",
      "And you know what? She's a little like me too, because I can be just as childish sometimes. 😂",
      "I haven't spent much time with her yet, but from whatever I've seen and heard, she's absolutely lovely.",
      'I hope she always stays this happy, innocent and adorable.',
      "And Rishu, I think you're lucky to have such a little cutie as your sister. ❤️",
    ],
  },
];

export const FLOWER_GARDEN_CONTENT = {
  heading: 'A little garden of flowers that will never fade.',
  subtitle: 'Tap any bloom to read the note tucked inside it, honeybee.',
  flowers: [
    {
      id: 'tulip',
      name: 'Pink Tulip',
      subtitle: 'Soft morning blush',
      message: 'For the girl who makes my ordinary days beautiful.',
      accentColor: '#d95f86',
      bgTint: 'from-[#fff2f6] to-[#fce1ea]',
    },
    {
      id: 'rose',
      name: 'White Rose',
      subtitle: 'Pure & timeless',
      message: 'I wish I could give you a thousand reasons to smile.',
      accentColor: '#b78952',
      bgTint: 'from-[#fffdf9] to-[#f8efe1]',
    },
    {
      id: 'cherry',
      name: 'Cherry Blossom',
      subtitle: 'Never falling away',
      message: "Some beautiful things deserve to stay forever. You're one of them.",
      accentColor: '#c96389',
      bgTint: 'from-[#fff4f8] to-[#f7deea]',
    },
    {
      id: 'lavender',
      name: 'Lavender',
      subtitle: 'Quiet calm',
      message: 'A little peace, a little happiness and a whole lot of love for you.',
      accentColor: '#7d5aa6',
      bgTint: 'from-[#f8f3ff] to-[#ebe0fa]',
    },
  ] as FlowerItem[],
  finalMessageLines: [
    'I know real flowers eventually fade, so I made you a garden where yours will always bloom.',
    'Every flower here belongs to you, Rishu. ❤️',
  ],
} as const;

export const EVERYDAY_DREAMS_HEADING = 'Little things I secretly look forward to.';

export const EVERYDAY_DREAMS: EverydayDreamItem[] = [
  {
    id: 'coffee',
    title: 'Your First Morning Coffee',
    kicker: 'COFFEE',
    text: "I want to make your first coffee of the day, especially on those mornings when you don't feel like getting out of bed.",
    imageSrc: '/src/assets/images/dream_morning_coffee_1798737215074.jpg',
    imageAlt: 'Warm sunlit ceramic mug of morning coffee on a linen tray beside lavender',
  },
  {
    id: 'panipuri',
    title: 'Unlimited Pani Puri Rounds',
    kicker: 'PANI PURI',
    text: 'One day, I want to feed you pani puri with my own hands. And yes, you get unlimited rounds.',
    imageSrc: '/src/assets/images/dream_pani_puri_1798737214453.jpg',
    imageAlt: 'Warm storybook illustration of crispy Indian pani puri with mint water and chutney',
  },
  {
    id: 'cuddle',
    title: 'Falling Asleep in My Arms',
    kicker: 'PEACEFUL CUDDLES',
    text: 'I want to see you fall asleep peacefully in my arms. I genuinely think that would be one of the most beautiful feelings in my life.',
    imageSrc: '/src/assets/images/dream_cozy_cuddle_1798737214493.jpg',
    imageAlt: 'Dreamy moonlit illustration of a couple cuddling peacefully under a cream knit blanket',
  },
];

export const SHIRT_COLLAR_SCENE = {
  kicker: 'DREAM 04 · NOT FORGOTTEN',
  title: 'THE SHIRT COLLAR INCIDENT.',
  lines: [
    'I still remember your shirt-collar plan.',
    "I'm waiting for that little surprise, sweetheart.",
    'Just a warning, I might forget how to behave when you actually do it. 😭❤️',
  ],
} as const;

export const FINAL_LETTER_PARAGRAPHS: string[] = [
  'My dearest Baccha,',
  'We might have started our story just a few days before the year ended, but somehow, those few days became one of my favourite parts of 2026.',
  'From seeing you at Vidyavihar, that unexpected metro journey, the exhibition and all our little journeys towards home, I have collected memories that I genuinely cherish.',
  'I only remember the best moments with you, and I want to create thousands more.',
  'I want to make your morning coffee, feed you pani puri, hold you close and see you fall asleep peacefully in my arms.',
  "I know I'm not perfect, but I'll always try my best to understand you, appreciate you and keep you happy.",
  'I want to celebrate your happiness, support you through difficult days and make even ordinary moments feel special.',
  'Thank you for becoming such a beautiful part of my life.',
  "Here's to our first New Year, our little story and all the beautiful chapters waiting for us.",
  'Happy New Year, my Rishu.',
  "You're my little princess, my sweetheart and my beautiful blessing of 2027.",
  'I love my Baccha wholeheartedly.',
];

export const FINAL_LETTER_SIGN_OFF = ['Yours, ❤️', 'Your favourite human.'] as const;

export const FINAL_PS_LINES = [
  "You're stuck with me in 2027.",
  'No returns. No exchanges.',
  'Lifetime subscription. 😂❤️',
] as const;

export const FINAL_INFINITY_MESSAGE = 'I LOVE YOU BACCHA.';
