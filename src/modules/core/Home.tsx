import { Link } from 'react-router-dom';
import { departments } from '../../data/departments';

export default function Home() {
  return (
    <main>
      <section id="what-is-ftcc" className="bg-gradient-to-br from-ftcc-sky/20 to-ftcc-cyan/20">
        <div className="container py-16 md:py-24">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900">Filipino Trusted Care Company</h1>
            <p className="mt-4 text-slate-700">
              FTCC unites seven departments to deliver practical solutions across agriculture, aviation, finance, health,
              maritime trade, transportation, and information technology—driven by trust, care, and service.
            </p>
            <div className="mt-6 flex gap-3">
              <Link to="/departments" className="focus-ring inline-flex items-center rounded-full bg-ftcc-cyan px-5 py-2.5 text-sm font-semibold text-ftcc-white hover:opacity-90">
                View Departments
              </Link>
              <Link to="/contact" className="focus-ring inline-flex items-center rounded-full border border-ftcc-sky px-5 py-2.5 text-sm font-semibold text-ftcc-blue hover:bg-ftcc-sky/10">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-12">
        <h2 className="text-xl font-semibold text-slate-900">Departments</h2>
        <p className="text-slate-600">Explore our seven specialized departments.</p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {departments.map((d) => (
            <Link key={d.id} to={`/departments/${d.slug}`} className="focus-ring group rounded-2xl border shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition bg-white">
              <div className="p-5">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-${d.heroAccent}`} aria-hidden>
                  {d.icon}
                </div>
                <h3 className="mt-3 font-semibold text-slate-900">{d.shortName}</h3>
                <p className="text-sm text-slate-600">{d.tagline}</p>
                <div className="mt-4 text-ftcc-blue text-sm font-medium group-hover:underline">Learn more →</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}


