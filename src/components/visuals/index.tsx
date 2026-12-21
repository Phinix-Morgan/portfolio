import type { VisualName } from "@/data/projects";
import DeepTravelVisual from "./DeepTravelVisual";
import EllaVisual from "./EllaVisual";
import GeoFlareVisual from "./GeoFlareVisual";
import HousePriceVisual from "./HousePriceVisual";
import ImdbVisual from "./ImdbVisual";
import RecruiterAgentVisual from "./RecruiterAgentVisual";
import SophonVisual from "./SophonVisual";
import SummarizerVisual from "./SummarizerVisual";
import VoiceIdVisual from "./VoiceIdVisual";

const visuals: Record<VisualName, () => React.JSX.Element> = {
  deepTravel: DeepTravelVisual,
  geoFlare: GeoFlareVisual,
  voiceId: VoiceIdVisual,
  recruiterAgent: RecruiterAgentVisual,
  ella: EllaVisual,
  sophon: SophonVisual,
  summarizer: SummarizerVisual,
  imdb: ImdbVisual,
  housePrice: HousePriceVisual,
};

export default function ProjectVisual({ name }: { name: VisualName }) {
  const Visual = visuals[name];
  return <Visual />;
}
