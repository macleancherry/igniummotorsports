/**
 * What Ignium Motorsport can offer a partner, shown on the Sponsors page.
 *
 * Plain hand-edited list. Keep this honest — only list things the team
 * can actually deliver. Edit, add or remove entries freely.
 *
 * Shape:
 *   {
 *     title: string;       // Short name of the offering
 *     description: string; // One or two sentences on what the partner gets
 *   }
 */
export type PartnershipOffer = {
  title: string;
  description: string;
};

export const partnershipOffers: PartnershipOffer[] = [
  {
    title: "Livery Placement",
    description: "Your logo on the Ignium cars our drivers race every week, in league and official iRacing events.",
  },
  {
    title: "Social Content",
    description: "Featured posts and race recaps across our Instagram, YouTube and Twitch channels.",
  },
  {
    title: "Ambassador Feedback",
    description: "Drivers who race on your hardware or gear day in, day out — and can tell you, and the community, what they think.",
  },
  {
    title: "Website & Community",
    description: "A place on this site and in our Discord, in front of sim racers who care about the kit they use.",
  },
];
