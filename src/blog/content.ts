export interface BlogCategory {
  slug: string;
  title: string;
  description: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  readMinutes: number;
  tags: string[];
  coverImage?: string;
  coverAlt?: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
}

export const SITE = {
  name: 'Creative Corner',
  eyebrow: 'A NOTEBOOK FOR IMAGINATION',
  heroTitle: 'Every story starts somewhere.',
  introduction: 'Gentle creative prompts for noticing details, collecting ideas, and making something your own.',
  ecosystemUrl: 'https://github.com/simoouahbiGHALINOA/HYPERSCALE-ecosystem',
};

export const CATEGORIES: BlogCategory[] = [
  { slug: 'story-seeds', title: 'Story seeds', description: 'Small creative exercises for turning ordinary observations into characters, scenes, and stories.' },
];

export const ARTICLES: BlogArticle[] = [
  {
    slug: 'make-a-story-from-three-small-observations',
    title: 'Make a story from three small observations',
    summary: 'A flexible writing game that begins with details around you and ends with a story that can go anywhere.',
    category: 'story-seeds',
    publishedAt: '2026-11-30',
    readMinutes: 4,
    tags: ['storytelling', 'creative prompt', 'writing'],
    sections: [
      {
        heading: 'Gather three details',
        paragraphs: [
          'Look around and choose three small details: a color, a sound, and an object. They do not need to be unusual. A blue cup, a soft tapping sound, and a paper ticket are enough to begin. Write them down without deciding what they mean.',
          'If you prefer drawing, sketch the three details instead. The marks do not need to be polished. A quick picture can preserve a shape or mood that is harder to describe in words.',
        ],
      },
      {
        heading: 'Give one detail a surprising job',
        paragraphs: [
          'Choose one detail and imagine it has a purpose nobody else can see. Perhaps the ticket remembers every place it has visited, or the tapping sound is a message from a very patient clock. Pick the idea that makes you want to ask another question.',
          'Now connect the other details to it. The cup might be where the message is heard; the ticket might belong to someone who needs to answer. You have a beginning, but you do not have to know the ending yet.',
        ],
      },
      {
        heading: 'Make one choice at a time',
        paragraphs: [
          'Ask what the main character wants, what makes it difficult, and what small choice they try first. A story grows through those choices. If you get stuck, change one detail or let a new character ask a question.',
          'When you finish, keep the first version. Add a title, share it with someone you trust, or leave it in the notebook for another day. The point of a story seed is to make starting feel possible.',
        ],
      },
    ],
  },
];
