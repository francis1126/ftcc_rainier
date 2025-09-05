import { Link } from 'react-router-dom';
import { departments } from '../../data/departments';

export default function DepartmentsIndex() {
  return (
    <main className="container py-12">
      <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">Departments</h1>
      <p className="text-slate-600">Browse our seven specialized departments.</p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {departments.map((d) => (
          <Link key={d.id} to={`/departments/${d.slug}`} className="focus-ring group rounded-2xl border shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition bg-white">
            <div className="p-5">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-${d.heroAccent}`} aria-hidden="true">{d.icon}</div>
              <h3 className="mt-3 font-semibold text-slate-900">{d.shortName}</h3>
              <p className="text-sm text-slate-600">{d.tagline}</p>
              <div className="mt-4 text-ftcc-blue text-sm font-medium group-hover:underline">Learn more →</div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}


