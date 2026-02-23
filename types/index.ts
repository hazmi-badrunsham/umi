export interface Story {
  id: number;
  title: string;
  excerpt: string;
  category: 'girlfriend' | 'wife' | 'boyfriend' | 'husband';
  readTime: number;
}

export type Category = 'girlfriend' | 'wife' | 'boyfriend' | 'husband';