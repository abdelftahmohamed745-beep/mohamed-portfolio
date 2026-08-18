'use client';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-neutral-300 bg-neutral-50 px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
          <div className="text-center sm:text-right">
            <p className="text-sm font-medium text-neutral-600">© 2026 Mohamed</p>
            <p className="text-xs text-neutral-500 mt-2">BUILT WITH INTENTION.</p>
          </div>

          <button
            onClick={scrollToTop}
            className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
            aria-label="Back to top"
          >
            BACK TO TOP
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;