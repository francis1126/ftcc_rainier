import { Outlet, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './modules/core/Home';
import DepartmentsIndex from './modules/core/DepartmentsIndex';
import About from './modules/core/About';
import Contact from './modules/core/Contact';
import Agriculture from './modules/agriculture';
import Aircraft from './modules/aircraft';
import FinancialTechnology from './modules/financial-technology';
import Health from './modules/health';
import Marine from './modules/marine';
import Transportation from './modules/transportation';
import IT from './modules/it';

function Shell() {
  return (
    <div className="min-h-full flex flex-col bg-ftcc-white text-slate-900">
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route path="/" element={<Home />} />
        <Route path="/departments" element={<DepartmentsIndex />} />
        <Route path="/departments/agriculture" element={<Agriculture />} />
        <Route path="/departments/aircraft" element={<Aircraft />} />
        <Route path="/departments/financial-technology" element={<FinancialTechnology />} />
        <Route path="/departments/health" element={<Health />} />
        <Route path="/departments/marine" element={<Marine />} />
        <Route path="/departments/transportation" element={<Transportation />} />
        <Route path="/departments/it" element={<IT />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}
