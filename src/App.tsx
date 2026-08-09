import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar/Navbar';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ComparisonPage } from './pages/ComparisonPage';
import { TechPage } from './pages/TechPage';
import { InquiryPage } from './pages/InquiryPage';
import { VerificationPage } from './pages/VerificationPage';
import { DashboardPage } from './pages/DashboardPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import type { Product } from './data/products/types';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return null;
}

export default function App() {
  const [comparedProducts, setComparedProducts] = useState<Product[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const lenis = new Lenis();
    (window as any).__lenis = lenis;

    // Pipe every Lenis scroll tick into ScrollTrigger so it sees scroll position.
    lenis.on('scroll', () => ScrollTrigger.update());

    // Drive Lenis through GSAP's unified ticker instead of a bare RAF loop.
    const tickerCallback = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      (window as any).__lenis = null;
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, []);

  const handleNavigate = (page: string) => {
    const routeMap: Record<string, string> = {
      home: '/',
      products: '/products',
      compare: '/compare',
      tech: '/tech',
      inquiry: '/inquiry',
      dashboard: '/dashboard',
      verification: '/verification',
    };
    const targetRoute = routeMap[page] || page;
    navigate(targetRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <ScrollToTop />
      <Navbar comparedCount={comparedProducts.length} />
      <Routes>
        <Route path="/" element={<HomePage onNavigate={handleNavigate} />} />
        <Route
          path="/products"
          element={
            <ProductsPage
              onNavigate={handleNavigate}
              comparedProducts={comparedProducts}
              setComparedProducts={setComparedProducts}
            />
          }
        />
        <Route
          path="/compare"
          element={
            <ComparisonPage
              comparedProducts={comparedProducts}
              setComparedProducts={setComparedProducts}
              onNavigate={handleNavigate}
            />
          }
        />
        <Route path="/tech" element={<TechPage onNavigate={handleNavigate} />} />
        <Route path="/inquiry" element={<InquiryPage />} />
        <Route path="/verification" element={<VerificationPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

