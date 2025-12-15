import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { HeroSection } from "../components/HeroSection";

const HomePage = () => {
  return (
    <>
      <Header />

      <main className="min-h-screen mt-20 sm:mt-40 px-4 sm:px-0">
        <HeroSection />
      </main>

      <Footer />
    </>
  );
};

export default HomePage;
