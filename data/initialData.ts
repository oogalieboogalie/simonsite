import { AboutData, BlogPost, Project } from '../types';

export const INITIAL_ABOUT_DATA: AboutData = {
  name: "SiMon",
  headline: "I Write The Stories That Keep You Up At Night.",
  tagline: "Specializing in crime drama and psychological thrillers.",
  bio: "By day, I'm a storyteller. By night, I'm exploring the labyrinth of the human mind, crafting intricate plots where every character has a secret and every shadow hides a clue. My passion is building worlds of suspense that challenge readers to question everything they think they know.",
  socialLinks: [
    { id: '1', platform: 'Twitter', url: '#' },
    { id: '2', platform: 'LinkedIn', url: '#' },
    { id: '3', platform: 'GitHub', url: '#' },
    { id: '4', platform: 'Instagram', url: '#' },
  ],
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Case File: The Crimson Cipher',
    description: 'A novella script for an interactive experience where the audience deciphers clues to catch a serial killer.',
    imageUrl: 'https://picsum.photos/seed/noir1/600/400',
    tags: ['Screenplay', 'Interactive Fiction', 'Mystery'],
    liveSiteUrl: '#',
    sourceCodeUrl: '#',
  },
  {
    id: '2',
    title: 'Character Study: Detective Harding',
    description: 'A deep-dive into the psyche of a burnt-out detective for an upcoming television pilot.',
    imageUrl: 'https://picsum.photos/seed/detective/600/400',
    tags: ['Character Arc', 'TV Pilot', 'Noir'],
    liveSiteUrl: '#',
    sourceCodeUrl: '#',
  },
  {
    id: '3',
    title: 'Plot Outline: Echoes of the Past',
    description: 'A mind-bending plot for a feature film where a cold case from the 80s haunts a modern-day family.',
    imageUrl: 'https://picsum.photos/seed/mystery/600/400',
    tags: ['Feature Film', 'Thriller', 'Plotting'],
    liveSiteUrl: '#',
    sourceCodeUrl: '#',
  },
    {
    id: '4',
    title: 'World-Building: The Neon Docks',
    description: 'Concept and lore for a rain-slicked, futuristic city that serves as the backdrop for a new novel series.',
    imageUrl: 'https://picsum.photos/seed/cityscape/600/400',
    tags: ['Novel', 'World-Building', 'Sci-Fi Noir'],
    liveSiteUrl: '#',
    sourceCodeUrl: '#',
  },
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Anatomy of a Perfect Plot Twist',
    featuredImageUrl: 'https://picsum.photos/seed/crime/800/400',
    publishDate: 'Oct 12, 2025',
    readTime: 6,
    excerpt: 'A great twist isn\'t just a surprise; it\'s an inevitability the audience never saw coming. Let\'s dissect the mechanics of misdirection, foreshadowing, and the art of the reveal.',
    content: `
      <h2>More Than a Surprise</h2>
      <p>Anyone can write a surprise ending. The villain is the hero's long-lost sibling. It was all a dream. The challenge is crafting a twist that, upon reflection, feels earned and inevitable. It should re-contextualize the entire story, making the audience want to immediately start over to see the clues they missed.</p>
      <h3>The Pillars of a Great Twist:</h3>
      <ul>
        <li><strong>Foreshadowing:</strong> Subtle clues must be seeded throughout the narrative. They shouldn't be obvious, but they must be present.</li>
        <li><strong>Misdirection:</strong> Guide the audience's assumptions down the wrong path. Make them confident in a false conclusion. The most effective red herrings are characters or plot points that seem vitally important but are ultimately distractions from the real truth.</li>
        <li><strong>The Reveal:</strong> The moment the truth comes to light. It must be delivered with impact, answer lingering questions, and raise new, more profound ones.</li>
      </ul>
      <p>A successful twist doesn't just shock; it satisfies a deeper narrative craving for order and revelation, even in a world of chaos.</p>
    `,
  },
  {
    id: '2',
    title: 'Building Suspense: A Writer\'s Toolkit',
    featuredImageUrl: 'https://picsum.photos/seed/shadow/800/400',
    publishDate: 'Sep 28, 2025',
    readTime: 4,
    excerpt: 'Suspense isn\'t about what\'s happening; it\'s about what might happen. It\'s the gap between expectation and outcome. Here are a few tools I use to stretch that tension to its breaking point.',
    content: `
      <h2>The Art of Tension</h2>
      <p>Alfred Hitchcock famously distinguished between surprise and suspense. Surprise is a bomb suddenly going off. Suspense is showing the audience the bomb under the table and letting them watch the characters have a normal conversation, unaware of their impending doom.</p>
      <h3>Techniques for Tension:</h3>
      <ul>
        <li><strong>Dramatic Irony:</strong> Let the audience know more than the characters. The reader's knowledge of the danger creates a powerful sense of helplessness and anticipation.</li>
        <li><strong>The Ticking Clock:</strong> Introduce a deadline. The protagonist must find the antidote, defuse the bomb, or uncover the truth before time runs out.</li>
        <li><strong>Pacing:</strong> Use short, punchy sentences to accelerate action. Conversely, use long, descriptive passages to slow time down, making the reader linger in a moment of dread.</li>
      </ul>
      <p>Mastering suspense is about controlling the flow of information and playing with the audience's emotions, making them active participants in the unfolding drama.</p>
    `,
  },
  {
    id: '3',
    title: 'Creating a Memorable Antagonist',
    featuredImageUrl: 'https://picsum.photos/seed/villain/800/400',
    publishDate: 'Sep 15, 2025',
    readTime: 5,
    excerpt: 'Your hero is only as good as your villain. A flat, generic antagonist leads to a boring story. A compelling villain is the hero of their own story, with motivations that are understandable, if not justifiable.',
    content: `
      <h2>The Hero of Their Own Story</h2>
      <p>The most compelling villains don't see themselves as evil. They believe their actions are justified, necessary, or even righteous. Their worldview is internally consistent, even if it's morally skewed from our perspective.</p>
      <h3>Crafting a Better Villain:</h3>
      <ul>
        <li><strong>Give them a Point:</strong> A good villain's argument should have a sliver of truth. It should make the reader, and the hero, question their own convictions.</li>
        <li><strong>Make them Proactive:</strong> The villain should drive the plot. They are the ones with the plan, the ones who create the central conflict that the hero must react to.</li>
        <li><strong>Create a Connection:</strong> The antagonist should be a dark mirror of the protagonist. They might share a similar backstory, goal, or methodology, forcing the hero to confront their own potential for darkness.</li>
      </ul>
      <p>A well-written antagonist elevates the stakes, deepens the theme, and creates a conflict that resonates long after the final page is turned.</p>
    `,
  },
];