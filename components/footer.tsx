export default function Footer() {
  return (
    <footer className="border-t border-border py-12 bg-background">
      <div className="max-w-5xl mx-auto px-6 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Rafael Mizo. Built with Next.js and love.</p>
        <p className="mt-2">Feel free to customize this portfolio with your own information.</p>
      </div>
    </footer>
  );
}
