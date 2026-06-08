import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { AdminDataProvider } from './contexts/AdminDataContext';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Governance } from './pages/Governance';
import { Mayor } from './pages/Mayor';
import { Council } from './pages/Council';
import { Services } from './pages/Services';
import { Tourism } from './pages/Tourism';
import { TourismDetail } from './pages/TourismDetail';
import { Invest } from './pages/Invest';
import { Contact } from './pages/Contact';
import { News } from './pages/News';
import { NewsDetail } from './pages/NewsDetail';
import { Events } from './pages/Events';
import { Documentation } from './pages/Documentation';
import { Gallery } from './pages/Gallery';
import { StubPage } from './pages/StubPage';
import { AdminLayout } from './components/admin/AdminLayout';
import { Dashboard } from './pages/admin/Dashboard';
import { AdminNews } from './pages/admin/AdminNews';
import { AdminEvents } from './pages/admin/AdminEvents';
import { AdminDocuments } from './pages/admin/AdminDocuments';
import { AdminGallery } from './pages/admin/AdminGallery';
export function App() {
  return (
    <LanguageProvider>
      <AdminDataProvider>
        <BrowserRouter>
          <Routes>
            {/* Public site */}
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="a-propos" element={<About />} />
              <Route path="gouvernance" element={<Governance />} />
              <Route path="gouvernance/maire" element={<Mayor />} />
              <Route path="gouvernance/conseil" element={<Council />} />
              <Route path="services" element={<Services />} />
              <Route path="tourisme" element={<Tourism />} />
              <Route path="investir" element={<Invest />} />
              <Route path="contact" element={<Contact />} />
              <Route path="tourisme/:id" element={<TourismDetail />} />
              <Route path="actualites" element={<News />} />
              <Route path="actualites/:id" element={<NewsDetail />} />
              <Route path="evenements" element={<Events />} />
              <Route path="documentation" element={<Documentation />} />
              <Route path="galerie" element={<Gallery />} />
              <Route path="*" element={<StubPage />} />
            </Route>

            {/* Admin back-office */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="actualites" element={<AdminNews />} />
              <Route path="evenements" element={<AdminEvents />} />
              <Route path="documents" element={<AdminDocuments />} />
              <Route path="galerie" element={<AdminGallery />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AdminDataProvider>
    </LanguageProvider>);

}