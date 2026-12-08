import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "VISION INFOTECH | Transforming Ideas Into Digital Excellence.",
  description:
    "VISION INFOTECH (Viztech Soft Solutions Pvt. Ltd.) — Global IT Solutions & Custom Software Development Company specializing in Web, Mobile, AI Automation, UI/UX, and Cloud Consulting.",
};

export default function HomePage() {
  return <HomeClient />;
}
