import { workflows, MAX_WORKFLOWS } from "@/data/workflows";

// Only valid entries (slug + title), limited to the maximum
export function getWorkflows() {
  const valid = workflows.filter((workflow) => workflow.slug && workflow.title);

  if (process.env.NODE_ENV === "development" && valid.length > MAX_WORKFLOWS) {
    console.warn(
      `data/workflows.js has ${valid.length} workflows. Only the first ${MAX_WORKFLOWS} are shown.`,
    );
  }

  return valid.slice(0, MAX_WORKFLOWS);
}

export function getWorkflowBySlug(slug) {
  return getWorkflows().find((workflow) => workflow.slug === slug);
}

// Steps can be plain strings or { title, description }
export function normalizeSteps(steps = []) {
  return steps.map((step) =>
    typeof step === "string"
      ? { title: "", description: step }
      : { title: step.title ?? "", description: step.description ?? "" },
  );
}

// Tools can be plain strings or { name, description }
export function normalizeTools(tools = []) {
  return tools
    .map((tool) =>
      typeof tool === "string"
        ? { name: tool, description: "" }
        : { name: tool.name ?? "", description: tool.description ?? "" },
    )
    .filter((tool) => tool.name);
}

export function getToolNames(workflow) {
  return normalizeTools(workflow.tools).map((tool) => tool.name);
}
