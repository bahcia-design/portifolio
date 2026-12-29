import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import ProjectStage from "@/components/ProjectStage";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <PageTransition>
      <ProjectStage />
    </PageTransition>
  );
}
