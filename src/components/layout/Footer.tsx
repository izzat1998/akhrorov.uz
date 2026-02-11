export default function Footer() {
  return (
    <footer className="border-t border-navy/[0.06] mt-auto mb-20 lg:mb-0">
      <div className="max-w-4xl mx-auto px-4 py-10 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <p className="text-sm font-heading text-navy tracking-tight">
              Amirbek Akhrorov
            </p>
            <p className="text-[0.7rem] text-muted mt-1 font-mono tracking-wider uppercase">
              Economist &middot; Central Asia
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://linkedin.com/in/akhrorovamirbek/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-muted tracking-wide hover:text-gold transition-colors duration-300"
            >
              LinkedIn
            </a>
            <a
              href="mailto:akhrorovamirbek@gmail.com"
              className="text-xs font-mono text-muted tracking-wide hover:text-gold transition-colors duration-300"
            >
              Email
            </a>
            <a
              href="/cv"
              className="text-xs font-mono text-muted tracking-wide hover:text-gold transition-colors duration-300"
            >
              CV
            </a>
          </div>

          <div className="text-[0.65rem] font-mono text-navy/20 tracking-wider">
            &copy; {new Date().getFullYear()}
          </div>
        </div>
      </div>
    </footer>
  );
}
