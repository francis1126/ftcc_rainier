export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 bg-ftcc-blue text-ftcc-white">
      <div className="container py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a className="hover:underline" href="/#what-is-ftcc">What is FTCC</a></li>
            <li><a className="hover:underline" href="/departments">Departments</a></li>
            <li><a className="hover:underline" href="/about">About</a></li>
            <li><a className="hover:underline" href="/contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Contact</h3>
          <p className="text-sm">Email: ftccsolutionsinc@ftcc.com.ph</p>
          <br />
          <p className="text-sm">Phone: +63 (2) 8123 4567</p>
          <br />
          <p className="text-sm">Address: Penthouse Floor, Global Link Center, 710 Shaw Blvd, Wack Wack Greenhills, Mandaluyong City</p>
        </div>
        
        <div>
          <h3 className="font-semibold mb-3">Follow</h3>
          <div className="flex items-center gap-3">
            <a aria-label="Twitter" href="#" className="p-2 rounded-md bg-white/10 hover:bg-white/20">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-ftcc-white" aria-hidden="true">
                <path d="M22 5.8c-.6.3-1.3.6-2 .7.7-.4 1.2-1 1.5-1.8-.6.4-1.4.7-2.1.9A3.4 3.4 0 0 0 12 7.8c0 .3 0 .6.1.9A9.6 9.6 0 0 1 3 5.2a3.4 3.4 0 0 0 1 4.6c-.5 0-1-.2-1.5-.4 0 1.6 1.1 3 2.7 3.4-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.4 1.8 2.4 3.3 2.4A6.9 6.9 0 0 1 2 17.6a9.7 9.7 0 0 0 5.2 1.5c6.2 0 9.6-5.2 9.6-9.6v-.4c.7-.4 1.3-1 1.8-1.7Z"/>
              </svg>
            </a>
            <a aria-label="LinkedIn" href="#" className="p-2 rounded-md bg-white/10 hover:bg-white/20">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-ftcc-white" aria-hidden="true">
                <path d="M4.98 3.5C4 3.5 3.2 4.3 3.2 5.3s.8 1.8 1.8 1.8c1 0 1.8-.8 1.8-1.8S6 3.5 5 3.5zM3.5 8.8h3v11.8h-3V8.8zm5.2 0h2.9v1.6h.1c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.7 2 3.7 4.6v5.9h-3V14c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v6.7h-3L8.7 8.8z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/20">
        <div className="container py-4 text-xs" style={{ textAlign: 'center' }}>© {year} Filipino Trusted Care Company</div>
      </div>
    </footer>
  );
}


