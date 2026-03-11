import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getBlips } from "@/lib/blip";
import IntroCard from "./components/IntroCard";
import IntroText from "./components/IntroText";
import BlipModal from "./components/BlipModal";
import BlipFeed from "./components/BlipFeed";

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'blip',
  description: 'short thoughts, updates, and quick notes from sumit sute',
  alternates: {
    canonical: 'https://sumitsute.com/blip',
  },
};

const BlipPage = async () => {
  const blips = await getBlips();

  return (
    <div className="container flex flex-col py-10 px-2 sm:px-0 font-roboto-mono lowercase">
      {/* <div className='page-title my-2'>
        <p className="font-bold">blip</p>
      </div> */}
      <IntroCard>
        <IntroText />
      </IntroCard>
      
      <div className="mt-2">
        <Suspense fallback={<div className="text-center py-10 text-slate-400">loading...</div>}>
          <BlipFeed blips={blips} />
        </Suspense>
      </div>

      {/* Modal — must be wrapped in Suspense because it uses useSearchParams */}
      <Suspense fallback={null}>
        <BlipModal blips={blips} />
      </Suspense>
    </div>
  );
};

export default BlipPage;
