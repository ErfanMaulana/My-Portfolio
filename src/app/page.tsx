import { PortfolioContent } from "@/components/portfolio-content";
import { getProjects } from "@/lib/database";

export const dynamic = "force-dynamic";

export default function Home() {
  const projects = getProjects();

  return <PortfolioContent projects={projects} />;
}
