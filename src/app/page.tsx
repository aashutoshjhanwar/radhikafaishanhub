import HeroCarousel from "@/components/home/HeroCarousel";
import TrustBadges from "@/components/home/TrustBadges";
import CategoryGrid from "@/components/home/CategoryGrid";
import MostPopular from "@/components/home/MostPopular";
import SaleBanner from "@/components/home/SaleBanner";
import VideoShowcase from "@/components/home/VideoShowcase";
import NewArrivals from "@/components/home/NewArrivals";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import Newsletter from "@/components/home/Newsletter";

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <TrustBadges />
      <CategoryGrid />
      <MostPopular />
      <SaleBanner />
      <VideoShowcase />
      <NewArrivals />
      <WhyChooseUs />
      <Testimonials />
      <Newsletter />
    </>
  );
}
