import type { Metadata } from "next";

import { ArchitectProfile } from "@/components/architects/architect-profile";
import { ARCHITECTS } from "@/data/architects";

const architect = ARCHITECTS[1];

export const metadata: Metadata = {
  title: `${architect.name} | kai.ros Studio`,
  description: architect.description,
};

export default function SanjayPuriArchitectsPage() {
  return <ArchitectProfile architect={architect} />;
}
