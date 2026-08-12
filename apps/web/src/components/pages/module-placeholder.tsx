import { FolderKanban, Plus } from "lucide-react";

import { EmptyState } from "@/components/kit/empty-state";
import { FilterBar, type FilterDefinition } from "@/components/kit/filter-bar";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { PAGE_MEASURE } from "@/lib/design/layout";
import { cn } from "@/lib/utils";

const filters: readonly FilterDefinition[] = [
  { id: "status", label: "Status", type: "enum", options: [{ label: "Active", value: "active" }] },
  { id: "owner", label: "Owner", type: "entity" },
  { id: "window", label: "Date window", type: "date-range" },
] as const;

export function ModulePlaceholder({
  title,
  description,
  eyebrow,
  breadcrumbs,
}: {
  title: string;
  description: string;
  eyebrow: string;
  breadcrumbs: { label: string; href?: string }[];
}) {
  return (
    <>
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        breadcrumbs={breadcrumbs}
        actions={<Button><Plus className="size-4" />Create</Button>}
      />
      <div className={cn(PAGE_MEASURE, "grid gap-4 pb-12 pt-2")}>
        <FilterBar definitions={filters} />
        <EmptyState
          icon={FolderKanban}
          title="Route ready for registration"
          description="The shell owns this scaffold. A feature module registers navigation, permissions, help, and filters here without editing the sidebar."
          actionLabel="Review component states"
          actionHref="/design"
        />
      </div>
    </>
  );
}
