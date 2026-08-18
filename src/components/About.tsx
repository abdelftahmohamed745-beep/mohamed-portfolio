const About = () => {
  return (
    <section
      id="about"
      className="border-b border-neutral-300 bg-neutral-50 px-4 py-20 sm:py-32"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-3xl font-bold text-neutral-900 sm:text-4xl">أنا محمد.</h2>

        <div className="space-y-6 text-neutral-600 sm:text-lg leading-relaxed">
          <p>
            طالب ومطور مهتم ببناء منتجات رقمية حقيقية. لا أؤمن بكتابة الكود فقط — أبني التجربة
            كاملة من البداية إلى النهاية.
          </p>

          <p>
            أركز على التفاصيل التي تهم: تجربة المستخدم الحقيقية، الأداء، قابلية البحث، والـ
            <span className="font-english font-medium text-neutral-700">SEO</span>. كل مشروع هو
            فرصة للتعلم والتحسين.
          </p>

          <p>
            أعمل مع
            <span className="font-english font-medium text-neutral-700 mx-1">React</span> و
            <span className="font-english font-medium text-neutral-700">Next.js</span> و
            <span className="font-english font-medium text-neutral-700 mx-1">TypeScript</span>
            وأدوات حديثة للبناء السريع والموثوق.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;