import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategoriesSection from "@/components/CategoriesSection";
import CoursesSection from "@/components/CoursesSection";
import TrainersSection from "@/components/TrainersSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
const Index = () => {
    return (_jsxs("div", { className: "min-h-screen", children: [_jsx(Navbar, {}), _jsxs("main", { children: [_jsx(HeroSection, {}), _jsx(CategoriesSection, {}), _jsx(CoursesSection, {}), _jsx(TrainersSection, {}), _jsx(TestimonialsSection, {}), _jsx(CTASection, {})] }), _jsx(Footer, {})] }));
};
export default Index;
