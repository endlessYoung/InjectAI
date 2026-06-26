import { Hero } from '@/components/home/Hero';
import { ResearchAreas } from '@/components/home/ResearchAreas';
import { KnowledgeGraph } from '@/components/home/KnowledgeGraph';
import { FeaturedResearch } from '@/components/home/FeaturedResearch';
import { Experiments } from '@/components/home/Experiments';
import { OpenSource } from '@/components/home/OpenSource';

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <div className="mx-auto w-full max-w-6xl px-4">
        <ResearchAreas />
        <KnowledgeGraph />
        <FeaturedResearch />
        <Experiments />
        <OpenSource />
      </div>
    </div>
  );
}
