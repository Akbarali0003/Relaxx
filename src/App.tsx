import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ItemDetail from "./pages/ItemDetail";
import Order from "./pages/Order";
import About from "./pages/About";
import News from "./pages/News";
import NewsDetail from "./pages/NewsDetail"; 
import Location from "./pages/Location";
import SignIn from "./pages/SignIn";
import Faq from "./pages/Faq";
import Xizmatlar from "./pages/Xizmatlar";
import Dashboard from "./pages/Dashboard";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer"; 
import { CartProvider } from "./contexts/CartContext";
import ScrollToTop from "@/components/ScrollToTop";

// 🔥 qo‘shilganlar
import { NotificationProvider } from "./pages/NotificationProvider";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CartProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <I18nextProvider i18n={i18n}>
          <NotificationProvider>
            <BrowserRouter>
              <ScrollToTop />
              <Navbar />
              <main className="container mx-auto pt-16 px-0 min-h-[70vh] flex flex-col">
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/item/:id" element={<ItemDetail />} />
                  <Route path="/order" element={<Order />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/news" element={<News />} />
                  <Route path="/news/:id" element={<NewsDetail />} />
                  <Route path="/location" element={<Location />} />
                  <Route path="/signin" element={<SignIn />} />
                  <Route path="/xizmatlar" element={<Xizmatlar />} />
                  <Route path="/faq" element={<Faq />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <Footer />
            </BrowserRouter>
          </NotificationProvider>
        </I18nextProvider>
      </TooltipProvider>
    </CartProvider>
  </QueryClientProvider>
);

export default App;
