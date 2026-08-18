const Toolbox = () => {
  const technologies = [
    'React',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Tailwind CSS',
    'Firebase',
    'Firestore',
    'Supabase',
    'Vite',
    'PWA',
    'Vercel',
    'Three.js',
    'GSAP',
  ];

  return (
    <section className="border-b border-neutral-300 bg-neutral-50 px-4 py-20 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-3xl font-bold text-neutral-900 sm:text-4xl">الأدوات</h2>

        <div className="flex flex-wrap gap-3">
          {technologies.map((tech) => (
            <div
              key={tech}
              className="border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:border-neutral-500 transition-colors"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Toolbox;