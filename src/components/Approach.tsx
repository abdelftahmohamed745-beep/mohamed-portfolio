const Approach = () => {
  const steps = [
    {
      number: '01',
      title: 'افهم',
      description: 'أفهم المشكلة قبل البدء في الكود.',
    },
    {
      number: '02',
      title: 'صمّم',
      description: 'أصمم التجربة قبل التفاصيل البصرية.',
    },
    {
      number: '03',
      title: 'ابنِ',
      description: 'أحوّل الفكرة إلى نظام حقيقي قابل للاستخدام.',
    },
    {
      number: '04',
      title: 'حسّن',
      description: 'أراجع الأداء والتجربة والـ SEO والتفاصيل.',
    },
  ];

  return (
    <section
      id="approach"
      className="border-b border-neutral-300 bg-neutral-50 px-4 py-20 sm:py-32"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-16 text-3xl font-bold text-neutral-900 sm:text-4xl">طريقة العمل</h2>

        <div className="grid gap-12 sm:grid-cols-2">
          {steps.map((step) => (
            <div key={step.number}>
              <div className="mb-4 text-sm font-medium text-neutral-500">{step.number}</div>
              <h3 className="mb-3 text-xl font-bold text-neutral-900">{step.title}</h3>
              <p className="text-neutral-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Approach;