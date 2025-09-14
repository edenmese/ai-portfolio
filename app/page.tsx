import HomeContent from "../components/home-content";
import { PROJECTS } from "../data/projects";

export default function Page() {
  return <HomeContent projects={PROJECTS} />;
}
