const Hero = () => {
  return (
    <section
      id="home"
      className="relative border-b border-neutral-300 bg-neutral-50 px-4 py-20 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 space-y-6">
          <h1 className="text-4xl font-bold text-neutral-900 sm:text-5xl lg:text-6xl leading-tight">
            أبني أشياء تعمل فعلًا.
          </h1>

          <p className="text-lg text-neutral-600 sm:text-xl leading-relaxed max-w-2xl">
            أحوّل الأفكار إلى منتجات ويب حقيقية — من الـ
            <span className="font-english font-medium text-neutral-700">UI</span> والـ
            <span className="font-english font-medium text-neutral-700">UX</span> إلى الـ
            <span className="font-english font-medium text-neutral-700">database</span> والـ
            <span className="font-english font-medium text-neutral-700">SEO</span> والـ
            <span className="font-english font-medium text-neutral-700">deployment</span>.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
          <a
            href="#projects"
            className="inline-flex items-center justify-center border border-neutral-900 bg-neutral-900 px-8 py-3 font-medium text-neutral-50 hover:bg-neutral-800 hover:border-neutral-800 transition-colors"
          >
            شوف المشاريع
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center border border-neutral-300 bg-transparent px-8 py-3 font-medium text-neutral-900 hover:border-neutral-900 transition-colors"
          >
            تواصل معي
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;