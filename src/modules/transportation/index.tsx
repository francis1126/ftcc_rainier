import DepartmentLayout from '../core/DepartmentLayout';
import { findDepartmentBySlug } from '../../data/departments';
import { Link } from 'react-router-dom';

const dept = findDepartmentBySlug('transportation')!;

export default function Transportation() {
  return (
    <DepartmentLayout>
      <section className="bg-gradient-to-br from-ftcc-sky/30 to-ftcc-cyan/30">
        <div className="container py-14">
          <div className="flex items-center gap-4">
            <div className={`text-${dept.heroAccent}`}>{dept.icon}</div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">{dept.shortName} — {dept.fullName}</h1>
              <p className="text-slate-700">{dept.tagline}</p>
            </div>
          </div>
          <div className="mt-6 text-ftcc-blue" aria-hidden>
            <svg width="100%" height="80" viewBox="0 0 600 80" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M0 60h200l40-10h80l40 10h200"/>
              <path d="M120 55h40M280 55h40M440 55h40" opacity=".4"/>
            </svg>
          </div>
        </div>
      </section>

      <section className="container py-10 grid gap-8 md:grid-cols-3">
        <article className="md:col-span-2 space-y-4">
          <p className="text-slate-700">{dept.description}</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-700">
            {dept.features.map((f) => (<li key={f}>{f}</li>))}
          </ul>
        </article>
        <aside className="rounded-2xl border p-5 bg-white h-fit">
          <h2 className="font-semibold text-ftcc-blue">Contact</h2>
          <p className="text-sm text-slate-700">Email: {dept.contact.email}</p>
          <p className="text-sm text-slate-700">Phone: {dept.contact.phone}</p>
        </aside>
      </section>

      <div className="container pb-10"><Link to="/departments" className="text-ftcc-blue hover:underline">← Back to departments</Link></div>
    </DepartmentLayout>
  );
}


