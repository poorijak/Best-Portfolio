import Carousel from "@/feature/components/carousel/carousel";
import WorkHero from "@/feature/components/HeroSection/WorkHero";
import LoadingContent from "@/feature/components/loading/LoadingContent";
import MyJourney from "@/feature/components/journey/journey";
import TextMarqee from "@/feature/components/textMarqee/TextMarqee";
import WorksTimeline from "@/feature/components/timeline/timeline-works";
import WorksGallery from "@/feature/components/work/works-gallery";
import { works } from "@/feature/components/work/data/works";

const marqueeList = [
  "Software Engineer",
  "Creative Frontend Developer",
  "Product Builder",
  "Ux & ui Desginer",
];

export default function Home() {
  const images = works
    .filter(({ selected }) => selected)
    .map(({ mainImage }) => mainImage);

  return (
    <main className="relative">
      <LoadingContent />
      <div className="bg-background relative z-10">
        <WorkHero images={images} />
        <div className="bg-background flex h-fit flex-col gap-10 pt-20">
          <Carousel />
          <TextMarqee />
        </div>
        <div className="bg-background pt-20">
          <WorksTimeline />
        </div>
        <div id="works" />
      </div>
      <WorksGallery embedded />
    </main>
  );
}
