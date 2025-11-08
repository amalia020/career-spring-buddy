import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UploadCV from "./pages/UploadCV";
import RecommendedJobs from "./pages/RecommendedJobs";
import MyJobs from "./pages/MyJobs";
import Applications from "./pages/Applications";
import WrapUp from "./pages/WrapUp";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<UploadCV />} />
          <Route path="/recommended-jobs" element={<RecommendedJobs />} />
          <Route path="/my-jobs" element={<MyJobs />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/wrap-up" element={<WrapUp />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
