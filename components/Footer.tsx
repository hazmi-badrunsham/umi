export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container footer-content">
        <p>© {currentYear} Bedtime Stories. Sweet dreams.</p>
      </div>
    </footer>
  );
}