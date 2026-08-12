import type { Route } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Inbox, LockKeyhole, SearchX } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const variantIcons = {
  empty: Inbox,
  results: SearchX,
  permission: LockKeyhole,
} satisfies Record<string, LucideIcon>;

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
  variant = "empty",
  icon: Icon,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  /** Navigational action. Use instead of `onAction` from a server component. */
  actionHref?: string;
  onAction?: () => void;
  variant?: keyof typeof variantIcons;
  icon?: LucideIcon;
}) {
  const StateIcon = Icon ?? variantIcons[variant];
  // An action label with nothing wired to it renders a control that does
  // nothing when clicked, so the label alone is not enough to show a button.
  const action = actionLabel && (actionHref || onAction) ? actionLabel : undefined;

  // py-0 on the card: the content owns the breathing room, otherwise the
  // card's own padding stacks on top of it and the box grows by 32px.
  return (
    <Card className="border-dashed bg-card/40 py-0 shadow-none">
      <CardContent className="flex flex-col items-center justify-center px-6 py-12 text-center">
        <span className="mb-4 flex size-10 items-center justify-center rounded-lg border bg-background">
          <StateIcon className="size-4 text-muted-foreground" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <h2 className="text-balance text-base font-semibold">{title}</h2>
        <p className="mt-1.5 max-w-md text-balance text-sm leading-6 text-muted-foreground">{description}</p>
        {action ? (
          <Button className="mt-5" variant="outline" asChild={Boolean(actionHref)} onClick={onAction}>
            {actionHref ? <Link href={actionHref as Route}>{action}</Link> : action}
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}
