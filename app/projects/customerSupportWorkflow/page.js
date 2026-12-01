import { notFound } from "next/navigation";
import WorkflowDetail from "@/components/sections/WorkflowDetail";
import { getWorkflowBySlug, getWorkflows } from "@/lib/workflows";

// Only slugs from data/workflows.js exist; anything else shows a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return getWorkflows().map((workflow) => ({ slug: workflow.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const workflow = getWorkflowBySlug(slug);
  if (!workflow) return {};

  return {
    title: workflow.title,
    description: workflow.summary || workflow.overview,
  };
}

export default async function WorkflowPage({ params }) {
  const { slug } = await params;
  const workflow = getWorkflowBySlug(slug);

  if (!workflow) notFound();

  return <WorkflowDetail workflow={workflow} />;
}
