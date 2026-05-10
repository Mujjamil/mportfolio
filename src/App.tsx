import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Index from "./pages/Index";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import FDPServicePage from "./pages/services/FDPServicePage";
import SDPServicePage from "./pages/services/SDPServicePage";
import AIYPlatformPage from "./pages/services/AIYPlatformPage";
import CustomAIPage from "./pages/services/CustomAIPage";
import ConsultationPage from "./pages/services/ConsultationPage";
import TeacherCommunityPage from "./pages/TeacherCommunityPage";
import StudentCommunityPage from "./pages/StudentCommunityPage";
import BlogPostDetail from "./pages/BlogPostDetail";
import WorkWithMePage from "./pages/WorkWithMePage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/faculty-development-program" element={<FDPServicePage />} />
            <Route path="/services/student-development-program" element={<SDPServicePage />} />
            <Route path="/services/aivalytics-platform" element={<AIYPlatformPage />} />
            <Route path="/services/custom-ai" element={<CustomAIPage />} />
            <Route path="/services/consultation" element={<ConsultationPage />} />
            <Route path="/community/teacher" element={<TeacherCommunityPage />} />
            <Route path="/community/student" element={<StudentCommunityPage />} />
            <Route path="/blog/:postId" element={<BlogPostDetail />} />
            <Route path="/work-with-me" element={<WorkWithMePage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
