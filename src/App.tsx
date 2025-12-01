import type { FC } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Builder from "./pages/Builder";
import { ResumeProvider } from "./context/ResumeContext";
import { TemplateProvider } from "./context/TemplateContext";
import ScrollToTop from "./components/ScrollToTop"; // 1. Import the component

const App: FC = () => {
  return (
    <TemplateProvider>
      <ResumeProvider>
        <BrowserRouter>
          <ScrollToTop /> {/* 2. Add the component here */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/builder" element={<Builder />} />
          </Routes>
        </BrowserRouter>
      </ResumeProvider>
    </TemplateProvider>
  );
};

export default App;