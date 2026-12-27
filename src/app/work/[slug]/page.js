import { notFound } from "next/navigation";
import CaseStudy from "../../components/CaseStudy";
import WipeSection from "../../components/WipeSection";
import Contacts from "../../pages/Contacts";
import { PROJECTS } from "../../data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) return {};

  return {
    title: `${project.name} | Lakshya Sharma`,
    description: project.hook,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function WorkCasePage({ params }) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <main id="main" tabIndex={-1} className="bg-[#0A0A0A]">
      <CaseStudy project={project} next={next} />

      <WipeSection theme="dark" prev="light">
        <Contacts />
      </WipeSection>
    </main>
  );
}
