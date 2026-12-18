import type { Metadata } from "next";

import { ArchitectProfile } from "@/components/architects/architect-profile";
import { ARCHITECTS } from "@/data/architects";

const architect = ARCHITECTS[2];

export const metadata: Metadata = {
  title: `${architect.name} | kai.ros Studio`,
  description: "Explore Ronak Chugh's profile and selected work at kai.ros Studio.",
};

export default function RonakChughPage() {
  return <ArchitectProfile architect={architect} />;
}
