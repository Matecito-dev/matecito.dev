import type { Work } from "@/lib/portfolio";

const labels = {
  production: "En producción",
  development: "En desarrollo",
};

export function ProjectStatus({ status }: Pick<Work, "status">) {
  return (
    <span className="projectStatus" data-status={status}>
      {labels[status]}
    </span>
  );
}
