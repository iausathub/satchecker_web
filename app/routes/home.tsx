import type { Route } from "./+types/home";
import { Dashboard } from "../dashboard/dashboard";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "SatChecker" },
    { name: "description", content: "Satellite passs prediction" },
    { name: "author", content: "IAU Centre for the Protection of the Dark and Quiet Sky" },
    { property: "og:title", content: "SatChecker - IAU CPS" },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "SatChecker" },
  ];
}

export default function Home() {
  return <Dashboard />;
}
