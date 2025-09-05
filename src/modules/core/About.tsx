export default function About() {
  return (
    <main className="container py-12">
      <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">About FTCC</h1>
      <div className="mt-4 grid gap-6 md:grid-cols-3">
        <section className="rounded-2xl border p-5 bg-white">
          <h2 className="font-semibold text-ftcc-blue">Our Story</h2>
          <p className="text-slate-700 mt-2">Founded on the values of trust and care, FTCC brings together specialized departments to solve real-world challenges for communities and partners.</p>
        </section>
        <section className="rounded-2xl border p-5 bg-white">
          <h2 className="font-semibold text-ftcc-blue">Mission</h2>
          <p className="text-slate-700 mt-2">Deliver dependable, inclusive services across key industries, creating impact through professionalism and compassion.</p>
        </section>
        <section className="rounded-2xl border p-5 bg-white">
          <h2 className="font-semibold text-ftcc-blue">Values</h2>
          <ul className="text-slate-700 mt-2 list-disc pl-5 space-y-1">
            <li>Integrity and accountability</li>
            <li>Service and empathy</li>
            <li>Excellence and learning</li>
          </ul>
        </section>
      </div>
    </main>
  );
}


