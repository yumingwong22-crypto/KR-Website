import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import IndustryDetail from './pages/IndustryDetail';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import KnowledgeHub from './pages/KnowledgeHub';
import PrivacyPolicy from './pages/PrivacyPolicy';
import LifeInsurance from './pages/LifeInsurance';
import { SanityDataProvider } from './context/SanityContext';
import { SanityPost } from './lib/sanity';

export function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:slug" element={<ProductDetail />} />
        <Route path="/industry/:slug" element={<IndustryDetail />} />
        <Route path="/knowledge" element={<KnowledgeHub />} />
        <Route path="/insights" element={<KnowledgeHub />} />
        <Route path="/guides" element={<KnowledgeHub />} />
        <Route path="/claims" element={<KnowledgeHub />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/life-insurance" element={<LifeInsurance />} />
      </Routes>
    </Layout>
  );
}

export default function App({ initialPosts }: { initialPosts?: SanityPost[] }) {
  return (
    <SanityDataProvider initialPosts={initialPosts}>
      <Router>
        <AppRoutes />
      </Router>
    </SanityDataProvider>
  );
}
