import {
  FeaturedActivities,
  Hero,
  ImportantNotices,
  LifeStageLinks,
} from "../features/home/HomeSections";

export function HomePage() {
  return (
    <div className="home-page">
      <Hero />
      <FeaturedActivities />
      <ImportantNotices />
      <LifeStageLinks />
    </div>
  );
}
