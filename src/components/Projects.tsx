const Projects = () => {
  const projects = [
    {
      number: '01',
      name: 'Dory',
      description: 'نظام لإدارة العيادات والمواعيد وتتبع أدوار المرضى.',
      longDescription:
        'نظام شامل لإدارة العيادات الطبية، يتضمن إدارة المواعيد، تتبع أدوار المرضى، والعمليات الطبية. مركز على الأداء والـ SEO.',
      technologies: ['React', 'Firebase', 'Firestore', 'Vercel', 'SEO'],
    },
    {
      number: '02',
      name: 'DevBox',
      description: 'منصة أدوات ويب مجانية مع توجه Offline-first ودعم عربي وإنجليزي.',
      longDescription:
        'منصة توفر أدوات ويب مفيدة وسهلة الاستخدام، مع دعم كامل للعمل بدون انترنت والعربية والإنجليزية.',
      technologies: ['React', 'TypeScript', 'Vite', 'PWA', 'IndexedDB'],
    },
    {
      number: '03',
      name: 'ASTA Design',
      description: 'منصة للمنتجات الرقمية والتصميم.',
      longDescription:
        'منصة حديثة للمنتجات الرقمية والتصميم، مع دعم عربي كامل وبنية احترافية للمنتجات.',
      technologies: ['React', 'Supabase', 'Cloudinary', 'UI/UX'],
    },
  ];

  return (
    <section
      id="projects"
      className="border-b border-neutral-300 bg-neutral-50 px-4 py-20 sm:py-32"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-16 text-3xl font-bold text-neutral-900 sm:text-4xl">المشاريع</h2>

        <div className="space-y-16">
          {projects.map((project) => (
            <div key={project.number} className="border-b border-neutral-300 pb-16 last:border-b-0 last:pb-0">
              <div className="mb-4 text-sm font-medium text-neutral-500">
                {project.number}
              </div>

              <div className="mb-6">
                <h3 className="mb-2 text-2xl font-bold text-neutral-900">{project.name}</h3>
                <p className="text-lg font-medium text-neutral-600">{project.description}</p>
              </div>

              <p className="mb-8 text-neutral-600 leading-relaxed">{project.longDescription}</p>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-neutral-300 px-3 py-1 text-sm font-medium text-neutral-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;