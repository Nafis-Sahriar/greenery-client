import DevelopmentRoadmapSection from "@/components/strength/DevelopmentRoadmapSection";
import GovernanceSection from "@/components/strength/GovernanceSection";
import InfrastructureSection from "@/components/strength/InfrastructureSection";
import MarketLandscapeSection from "@/components/strength/MarketLandscapeSection";
import SustainabilitySection from "@/components/strength/SustainabilitySection";
import TechnicalGlossarySection from "@/components/strength/TechnicalGlossarySection";

export default function Page() {
  return (
    <div >
     <InfrastructureSection></InfrastructureSection>
     <MarketLandscapeSection></MarketLandscapeSection>
     <GovernanceSection></GovernanceSection>
     <SustainabilitySection></SustainabilitySection>
     <DevelopmentRoadmapSection></DevelopmentRoadmapSection>
     <TechnicalGlossarySection></TechnicalGlossarySection>
    </div>
  );
}