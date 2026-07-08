import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Teachers from './pages/Teachers';
import Events from './pages/Events';
import News from './pages/News';
import FAQ from './pages/FAQ';
import Admission from './pages/Admission';
import Result from './pages/Result';
import AdmitCard from './pages/AdmitCard';
import Certificate from './pages/Certificate';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import Gallery from './pages/Gallery';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="teachers" element={<Teachers />} />
        <Route path="events" element={<Events />} />
        <Route path="news" element={<News />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="admission" element={<Admission />} />
        <Route path="student/result" element={<Result />} />
        <Route path="student/admit-card" element={<AdmitCard />} />
        <Route path="student/certificate" element={<Certificate />} />
        <Route path="contact" element={<Contact />} />
      </Route>
      {/* Admin routes without layout for simplicity, or with a different layout */}
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;
