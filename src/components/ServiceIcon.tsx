import {
  AppWindow,
  Bot,
  Briefcase,
  Code2,
  Globe,
  Megaphone,
  Palette,
  PenTool,
  SearchCheck,
  Smartphone,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

const iconMap = {
  Globe,
  Smartphone,
  Code2,
  Palette,
  ShoppingBag,
  Megaphone,
  SearchCheck,
  PenTool,
  AppWindow,
  Briefcase,
  Bot,
  Wrench,
};

export function ServiceIcon({
  name,
  className = "w-6 h-6",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  const Icon = iconMap[name] ?? Globe;
  return <Icon className={className} aria-hidden="true" />;
}
