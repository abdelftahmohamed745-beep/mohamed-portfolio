const Contact = () => {
  return (
    <section
      id="contact"
      className="border-b border-neutral-300 bg-neutral-50 px-4 py-20 sm:py-32"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-6 text-3xl font-bold text-neutral-900 sm:text-4xl">
          Have an idea worth building?
        </h2>

        <p className="mb-12 text-lg font-medium text-neutral-600">خلّي الفكرة تبقى حاجة حقيقية.</p>

        <div className="space-y-4">
          <p className="text-neutral-600">
            <span className="font-medium text-neutral-700">Email:</span> Contact details coming soon
          </p>
          <p className="text-neutral-600">
            <span className="font-medium text-neutral-700">Phone:</span> Contact details coming soon
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;