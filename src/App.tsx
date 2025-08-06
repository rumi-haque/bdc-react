
import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Layout from "./components/Layout";
import SearchResults from "./pages/SearchResults";
import SearchPage from "./pages/SearchPage";
import History from "./pages/History";
import Plans from "./pages/Plans";
import Activation from "./pages/Activation";
import Login from "./pages/Login";
import Register from "./pages/Register";
import OtpVerification from "./pages/OtpVerification";
import ForgotPassword from "./pages/ForgotPassword";
import ApiDocs from "./pages/ApiDocs";
import Settings from "./pages/Settings";
import AiChat from "./pages/AiChat";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

const App: React.FC = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Auth routes outside of Layout */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/otp-verification" element={<OtpVerification />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          
          {/* Routes inside Layout */}
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/search-results" element={<SearchResults />} />
            <Route path="/history" element={<History />} />
            <Route path="/api" element={<ApiDocs />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="/activation" element={<Activation />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/ai-chat" element={<AiChat />} />
          </Route>
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
