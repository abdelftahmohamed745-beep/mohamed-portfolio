const Engineering = () => {
  return (
    <section className="border-b border-neutral-300 bg-neutral-50 px-4 py-20 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-3xl font-bold text-neutral-900 sm:text-4xl">
          قصة هندسية: Dory
        </h2>

        <div className="space-y-8 text-neutral-600 leading-relaxed">
          <div>
            <h3 className="mb-3 text-lg font-bold text-neutral-900">المشكلة</h3>
            <p>
              تطبيق <span className="font-english font-medium text-neutral-700">Vercel</span> كان
              يرجع أخطاء
              <span className="font-english font-medium text-neutral-700 mx-1">HTTP 500</span> عند
              استدعاء الـ Serverless Functions.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-lg font-bold text-neutral-900">السبب الجذري</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>
                استخدام <span className="font-english font-medium">Firebase Client SDK</span> في
                الـ serverless path
              </li>
              <li>
                مشاكل توافق <span className="font-english font-medium">ESM/CJS</span>
              </li>
              <li>
                عدم وضوح الحدود بين <span className="font-english font-medium">Client</span> و
                <span className="font-english font-medium">Server</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-lg font-bold text-neutral-900">الحل</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>فصل مسؤوليات client و server بشكل واضح</li>
              <li>
                إزالة <span className="font-english font-medium">Firebase Client SDK</span> من
                serverless path
              </li>
              <li>إعادة بناء معمارية الخادم بشكل صحيح</li>
              <li>تحسين dynamic sitemap generation</li>
              <li>تحسين قابلية indexing صفحات العيادات</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-lg font-bold text-neutral-900">النتيجة</h3>
            <p>
              بناء نظام موثوق وسريع مع Vercel، مع ضمان SEO قوي وأداء عالية. كل شيء يعمل بسلاسة
              وبدون أخطاء.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Engineering;