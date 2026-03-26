import ClinicNavbar from "@/components/welcome/ClinicNavbar";
import HeroSection from "@/components/welcome/HeroSection";
import FeaturesSection from "@/components/welcome/FeaturesSection";
import ClinicFooter from "@/components/welcome/ClinicFooter";

const Welcome = () => {
  return (
    <div className="min-h-screen font-body">
      <ClinicNavbar />
      <main className="pt-[73px]">
        <HeroSection />
        <FeaturesSection />
      </main>
      <ClinicFooter />
    </div>
  );
};

export default Welcome;
