export default function Contact() {
  return (
    <main className="container py-12">
      <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">Contact Us</h1>
      <p className="text-slate-600">We'd love to hear from you. This form is non-functional.</p>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <form className="rounded-2xl border p-5 bg-white">
          <div className="grid gap-4">
            <label className="text-sm font-medium text-slate-700">
              Name
              <input className="mt-1 w-full rounded-md border px-3 py-2 focus-ring" placeholder="Your name" />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Email
              <input type="email" className="mt-1 w-full rounded-md border px-3 py-2 focus-ring" placeholder="you@example.com" />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Subject
              <input className="mt-1 w-full rounded-md border px-3 py-2 focus-ring" placeholder="How can we help?" />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Message
              <textarea rows={5} className="mt-1 w-full rounded-md border px-3 py-2 focus-ring" placeholder="Write your message..." />
            </label>
            <button type="button" className="focus-ring inline-flex items-center justify-center rounded-full bg-ftcc-cyan px-5 py-2.5 text-sm font-semibold text-ftcc-white hover:opacity-90">Send</button>
          </div>
        </form>
        <aside className="rounded-2xl border p-5 bg-white">
          <h2 className="font-semibold text-ftcc-blue">General Contact</h2>
          <p className="text-slate-700 mt-2 text-sm">Email: hello@ftcc.example</p>
          <p className="text-slate-700 text-sm">Phone: +63 900 000 0000</p>
        </aside>
      </div>
    </main>
  );
}


