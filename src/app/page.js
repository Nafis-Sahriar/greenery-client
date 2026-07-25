import Banner from "@/components/homepage/Banner";
import Ecosystem from "@/components/homepage/Ecosystem";
import FeaturedCurriculum from "@/components/homepage/FeaturedCurriculum";
import FlagshipTeaser from "@/components/homepage/FlagshipTeaser";
import Foreword from "@/components/homepage/Foreword";
import OriginStoryShort from "@/components/homepage/OriginStoryShort";
import Image from "next/image";
export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <div className="">
      <Banner></Banner>
      <Foreword></Foreword>
      <OriginStoryShort></OriginStoryShort>
      <Ecosystem></Ecosystem>
      <FlagshipTeaser></FlagshipTeaser>
      <FeaturedCurriculum></FeaturedCurriculum>
    </div>
  );
}
