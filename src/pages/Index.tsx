import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import AboutSection from "@/components/sections/AboutSection";
import ToolsSection from "@/components/sections/ToolsSection";
import JourneySection from "@/components/sections/JourneySection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import BlogSection from "@/components/sections/BlogSection";
import CertificatesSection from "@/components/sections/CertificatesSection";
import MusicPlayer from "@/components/MusicPlayer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Võ Thành Luận - Software Engineer</title>
        <meta
          name="description"
          content="Võ Thành Luận - Software Engineer specializing in Full Stack Web Development (Node.js, React, ASP.NET Core), Mobile Apps (Flutter), and Backend Systems."
        />
        <meta
          name="keywords"
          content="Software Engineer, Full Stack Developer, Web Development, Mobile App Development, React, Node.js, ASP.NET Core, Flutter, Portfolio, Võ Thành Luận"
        />
        <link rel="canonical" href="https://vothanhluan-portfolio.vercel.app" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <ServicesSection />
          <AboutSection />
          <ToolsSection />
          <JourneySection />
          <PortfolioSection />
          <BlogSection />
          <CertificatesSection/>
        </main>
        <Footer />
        <MusicPlayer />
      </div>
    </>
  );
};

export default Index;
