import React from "react";
import Link from "next/link";

const BioLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link className="highlight" target="_blank" href={href}>{children}</Link>
);

export const CreativeBackgroundPanel = () => {
  return (
    <div className="space-y-3 leading-relaxed opacity-90">
      <p>
        I told stories through visuals, writing, and design experiments. From shaping the visual voice for the headlines at <BioLink href="https://www.hindustantimes.com/cities/mumbai-news/eknath-shinde-from-a-seat-at-head-table-to-chief-of-rebellion-101655834989218.html">Hindustan Times</BioLink> to documenting atrocity and resilience on the ground for <BioLink href="https://thewire.in/rights/in-photos-documenting-atrocities-against-dalits-in-gujarat">The Wire</BioLink>, I learned how narratives move through people.
      </p>
      <p>
        Rooted in the political and personal, my visual practice was validated by admits and scholarships at <BioLink href="https://calarts.edu/academics/programs-and-degrees/mfa-photography-and-media">CalArts, Los Angeles</BioLink>, and the <BioLink href="https://www.icp.org/sites/default/files/20ICP_MFA_Catalog-low.pdf">ICP, New York</BioLink>. Through fellowships, exhibitions and features, my visual practice traced how art meets resistance.
      </p>
      <p>
        At <BioLink href="https://www.fieldsofview.in/">Fields of View</BioLink>, I wove art, data, and design into participatory games and tools for policymaking. But before all this, at <BioLink href="https://mech.iitm.ac.in/">IIT Madras</BioLink>, I was also coding in Python to study how Rapidly-Exploring Random Tree algorithms shape motion.
      </p>
    </div>
  );
};

export const CurrentRolePanel = () => {
  return (
    <div className="space-y-3 leading-relaxed opacity-90">
      <p>
        At <BioLink href="https://beneathatree.com/">beneathAtree</BioLink>, I build end-to-end features for <BioLink href="https://www.speak2family.com/">Speak2</BioLink>, a senior living platform where residents choose their meals, activities and services through Alexa, an app or the TV. My work runs from the React screens staff use to the serverless AWS backend, messaging and Alexa integration behind them.
      </p>
      <p>
        I occasionally contribute on weekends to <BioLink href="https://uli.tattle.co.in">Uli</BioLink>, an open-source project by <BioLink href="https://tattle.co.in">Tattle Civic Technologies</BioLink> that builds tools and community-led data to detect online abuse in Indian languages and make the internet safer for women and gender minorities.
      </p>
      <p>
        I&apos;m also part of the <BioLink href="https://github.com/ambedkar-reading-circle">Ambedkar Reading Circle</BioLink>, an anti-caste collective in Bengaluru. Among other things, I help build <BioLink href="https://dod.arc-community.in">Dramas of Discrimination</BioLink>, an open-source platform whose <BioLink href="https://dod.arc-community.in/approach">approach</BioLink> invites communities to rehearse responses to caste-based discrimination through forum theatre, then write their own manifestos of inclusion.
      </p>
    </div>
  );
};
