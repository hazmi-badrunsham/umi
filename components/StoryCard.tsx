import { Story } from '@/types';

interface StoryCardProps {
  story: Story;
}

export default function StoryCard({ story }: StoryCardProps) {
  return (
    <article className="story-card">
      <h3>{story.title}</h3>
      <p>{story.excerpt}</p>
      <div className="story-meta">
        <span>{story.readTime} min read</span>
        <span>✨</span>
      </div>
    </article>
  );
}