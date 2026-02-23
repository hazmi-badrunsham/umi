import { Story } from '@/types';

const stories: Story[] = [
  {
    id: 1,
    title: "Midnight Garden",
    excerpt: "A magical tale of two souls meeting under the stars...",
    category: "girlfriend",
    readTime: 5
  },
  {
    id: 2,
    title: "Forever Yours",
    excerpt: "A story about growing old together, hand in hand...",
    category: "wife",
    readTime: 7
  },
  {
    id: 3,
    title: "Adventure Awaits",
    excerpt: "Two hearts finding their way through life's journey...",
    category: "boyfriend",
    readTime: 4
  },
  {
    id: 4,
    title: "Home at Last",
    excerpt: "Coming home to the one who makes life complete...",
    category: "husband",
    readTime: 6
  }
];

export function getStoriesByCategory(category: string): Story[] {
  return stories.filter(story => story.category === category);
}