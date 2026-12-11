import { NotFoundContent } from "@/components/NotFoundContent";
import { cn } from "@/components/ui/utils";
import { MarketingShell } from "./MarketingShell";
import { CONTAINER } from "./classes";

const HOME_ACTION = { href: "/", label: "Go to home page" };

export function SiteNotFound() {
  return (
    <MarketingShell>
      <div className={cn(CONTAINER, "py-16")}>
        <NotFoundContent action={HOME_ACTION} />
      </div>
    </MarketingShell>
  );
}
