import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Index from "./pages/Index";
import Reconstitute from "./pages/Reconstitute";
import PeptideLibrary from "./pages/PeptideLibrary";
import PeptideDetail from "./pages/PeptideDetail";
import Compare from "./pages/Compare";
import Supplies from "./pages/Supplies";
import FAQs from "./pages/FAQs";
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
            <Route path="/reconstitute" element={<Reconstitute />} />
            <Route path="/peptides" element={<PeptideLibrary />} />
            <Route path="/peptides/:slug" element={<PeptideDetail />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/supplies" element={<Supplies />} />
            <Route path="/faqs" element={<FAQs />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
