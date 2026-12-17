export const variants = [
  { id: 'classic', name: 'Classic', intro: 'Original headline', grain: 'Grain behind typical results' },
  { id: 'signature', name: 'Signature', intro: 'Framed name', grain: 'Grain behind the topic statement' },
  { id: 'studio', name: 'Studio', intro: 'Stacked name', grain: 'Grain behind the three TikToks' },
] as const;

export type Variant = (typeof variants)[number];

export const kit = {
  first: 'Alanah',
  last: 'Madison',
  pitch: 'I make practical money videos for people earning minimum wage, from budgeting on payday to understanding an ISA.',
  topics: ['Payday routines', 'ISAs & investing', 'Income & mindset'],
  brief: 'Have a partnership in mind? Tell me about the product, who it’s for and where the videos will run. Include the format, dates, paid usage and budget in your brief.',
  platforms: [
    { name: 'TikTok', demographics: 'Viewers', results: 'TikTok' },
    { name: 'Instagram', demographics: 'Accounts reached', results: 'Instagram Reels' },
  ],
  audience: [
    ['Followers on [date]', '[Count]'], ['Top age bands', '[Ages · %]'],
    ['Gender split', '[Groups · %]'], ['Top countries', '[Places · %]'],
  ],
  results: [['Median views', '[Views]'], ['Interactions per 100 views', '[Rate]']],
  method: 'Up to 10 recent unsponsored, unboosted videos per platform, each at least seven days old. Interactions count likes, comments and shares across those videos.',
  clips: ['01', '02', '03'],
} as const;

export const sections = [
  ['intro', 'Intro'], ['audience', 'Audience'], ['results', 'Results'],
  ['clips', 'Top TikToks'], ['contact', 'Contact'],
] as const;
