interface HeroProps {
  title?: string;
  subtitle?: string;
}

export default function Hero({ 
  title = "Bedtime Stories for the Ones You Love",
  subtitle = "Sweet dreams begin with the perfect story"
}: HeroProps) {
  return (
    <section className="hero">
      <div className="container">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}