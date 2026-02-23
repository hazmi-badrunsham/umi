import StoryCard from '@/components/StoryCard';
import { getStoriesByCategory } from '@/data/stories';
import { Story } from '@/types';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Stories for Girlfriend | Bedtime Stories',
  description: 'Sweet stories for your girlfriend',
};

export default function GirlfriendStoriesPage() {
  const stories = getStoriesByCategory('girlfriend');
  
  return (
    <div className="container">
      <h1 className="text-center mt-2">Stories for Girlfriend</h1>
      {stories.length === 0 ? (
        <p className="text-center">No stories yet. Coming soon!</p>
      ) : (
        <div className="story-grid">
          {stories.map((story: Story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      )}
    </div>
  );
}