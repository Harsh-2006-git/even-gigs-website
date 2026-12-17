import CtaBanners from "@/components/CtaBanners";
import Footer from "@/components/Footer";
import HeroBanner from "@/components/HeroBanner";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import TrustStrip from "@/components/TrustStrip";
import WhatYouWillFind from "@/components/WhatYouWillFind";
import WhyEvenGigs from "@/components/WhyEvenGigs";

function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="w-full bg-white py-1 sm:py-2"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center gap-4 px-5 sm:px-8">
        <div className="h-[1.5px] flex-1 bg-[#2F2A85]/25" />
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#F5B800]" />
          <span className="h-1.5 w-7 rounded-full bg-[#2F2A85]/35" />
          <span className="h-2 w-2 rounded-full bg-[#F5B800]" />
        </div>
        <div className="h-[1.5px] flex-1 bg-[#2F2A85]/25" />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-white text-[#1D1A55]">
      <Navbar />
      <main>
        <HeroBanner />
        <TrustStrip />
        <SectionDivider />
        <WhatYouWillFind />
        <SectionDivider />
        <WhyEvenGigs />
        <SectionDivider />
        <HowItWorks />
        <SectionDivider />
        <CtaBanners />
      </main>
      <Footer />
    </div>
  );
}
