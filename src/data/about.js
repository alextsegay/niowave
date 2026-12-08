export const aboutHero = {
  eyebrow: 'About Niowave',
  titleLead: 'We make ideas',
  titleAccent: 'move.',
  lede: 'Niowave is an independent studio where design, motion and engineering are made in the same room. We build digital experiences that feel considered from the first impression to the last interaction.',
  meta: ['Independent studio', 'Design + build', 'Motion-led'],
  primaryAction: { label: 'Start a project', to: '/contact' },
  secondaryAction: { label: 'See capabilities', href: '#capabilities' },
  cue: 'Scroll to explore',
}

export const whoWeAre = {
  eyebrow: 'Who we are',
  statement:
    'A small studio for teams that want their digital presence to feel as considered as their ambition.',
  paragraphs: [
    'Niowave is an independent digital studio. We design brands and build the sites, products and systems that carry them — for people who care about the difference between something that works and something that feels right.',
    'We kept the team deliberately small. The people shaping the idea are the people designing it and the people shipping it, so there is no translation layer between what you ask for and what gets made.',
  ],
  visionLabel: 'Our vision',
  vision:
    'Digital work that behaves like a considered piece of design — not a template with a new coat of paint.',
  facets: [
    { label: 'Studio model', value: 'Independent, focused' },
    { label: 'How we work', value: 'Direct, one team' },
    { label: 'What we make', value: 'Brand, web, motion' },
    { label: 'What matters', value: 'Craft over volume' },
  ],
}

export const philosophy = {
  eyebrow: 'Our philosophy',
  titleLead: 'Creativity meets',
  titleAccent: 'technology.',
  lede: 'The best digital work is not an idea with technology bolted on, or engineering with a visual layer painted over it. It happens where the two are designed together, from the first sketch.',
  principles: [
    {
      title: 'Idea first',
      text: 'A concept earns its motion. We decide what a page needs to say before we decide how it should move.',
    },
    {
      title: 'Made to be felt',
      text: 'Type, colour and movement carry meaning. They guide attention, explain sequence and give an interface a rhythm.',
    },
    {
      title: 'Engineered quietly',
      text: 'Interactions are built with CSS, small hooks and native browser APIs — nothing that costs more than it gives.',
    },
  ],
}

export const capabilities = [
  {
    title: 'Creative design',
    summary:
      'Identity, art direction and interface design that give a brand one clear visual language across every surface.',
    items: ['Brand identity', 'Art direction', 'UI & interaction design'],
  },
  {
    title: 'Video production',
    summary:
      'Motion-led storytelling for launches, product films and social — written, edited and finished with the same eye as the rest of the brand.',
    items: ['Concept & storyboards', 'Edit & colour', 'Motion graphics'],
  },
  {
    title: 'Web development',
    summary:
      'Fast, accessible front ends built with modern tooling: responsive layouts, considered motion, and no dependency we cannot justify.',
    items: ['React & Vite builds', 'Responsive front end', 'Performance & accessibility'],
  },
  {
    title: 'Digital systems',
    summary:
      'The structures underneath the surface — design systems, content architecture and the small automations that keep a site maintainable.',
    items: ['Design systems', 'CMS & content models', 'Automation & integrations'],
  },
]

export const thinking = {
  eyebrow: 'How we think',
  titleLead: 'Every problem gets a',
  titleAccent: 'point of view.',
  lede: 'Our approach is a short, honest loop rather than a stage-gated formula. We would rather show you something real early than present a perfect deck late.',
  steps: [
    {
      title: 'Start with the real question',
      text: 'Before layout or language, we work out what the work has to do. A clear problem statement makes every later decision easier to defend.',
    },
    {
      title: 'Make it visible early',
      text: 'Ideas stay abstract until they exist on a screen. We get to a rough, real thing quickly, so the conversation is about what is there rather than what was imagined.',
    },
    {
      title: 'Design the system',
      text: 'Screens are outputs, not the product. We define the type, spacing, colour and motion rules once, so the experience holds together as it grows.',
    },
    {
      title: 'Refine in the browser',
      text: 'The last ten percent is judgement: how it moves, how it feels on a phone, how it survives real content. That work happens in code, not in a mockup.',
    },
  ],
  note: 'No theatre, no mystery phases — just a tight loop of question, prototype, critique and refinement.',
}
