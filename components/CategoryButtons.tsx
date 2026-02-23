import Link from 'next/link';

interface CategoryItem {
  href: string;
  label: string;
}

const categories: CategoryItem[] = [
  { href: '/for-girlfriend', label: 'For Girlfriend' },
  { href: '/for-wife', label: 'For Wife' },
  { href: '/for-boyfriend', label: 'For Boyfriend' },
  { href: '/for-husband', label: 'For Husband' },
];

export default function CategoryButtons() {
  return (
    <section className="category-section">
      <div className="container">
        <div className="category-grid">
          {categories.map((cat) => (
            <Link 
              key={cat.href} 
              href={cat.href} 
              className="category-btn"
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}