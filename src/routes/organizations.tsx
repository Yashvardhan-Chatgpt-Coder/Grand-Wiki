import { createFileRoute, Navigate } from "@tanstack/react-router";
import { OrganizerLayout } from "@/components/dashboard/OrganizerLayout";
import { SoftwareHeader } from "@/components/dashboard/SoftwareHeader";
import { FIBCommands } from "@/components/dashboard/FIBCommands";
import { GangCommands } from "@/components/dashboard/GangCommands";

export const Route = createFileRoute("/organizations")({
  head: () => ({
    meta: [{ title: "Organizations | Grand Wiki" }],
  }),
  validateSearch: (search: Record<string, unknown>): { org?: string; server?: string } => ({
    org: typeof search.org === "string" ? search.org : undefined,
    server: typeof search.server === "string" ? search.server : undefined,
  }),
  component: OrganizationsPage,
});

const ORG_FULL_NAMES: Record<string, string> = {
  lspd: "Los Santos Police Department",
  fib: "Federal Investigation Bureau",
  sahp: "San Andreas Highway Patrol",
  ng: "National Guard",
  government: "Government",
  ems: "Emergency Medical Services",
  lifeinvader: "Lifeinvader",
  gangs: "Gangs"
};

const ORG_LOGOS: Record<string, string> = {
  lspd: "LSPD.png",
  fib: "FIB.webp",
  sahp: "SAHP.png",
  ng: "NG.png",
  government: "Government.png",
  ems: "EMS.png",
  lifeinvader: "Lifeinvader.png"
};

const SERVER_LABELS: Record<string, string> = {
  en1: "EN #1",
  en2: "EN #2",
  en3: "EN #3",
};

function OrganizationsPage() {
  const search = Route.useSearch();
  const { org, server } = search;
  const orgKey = org?.toLowerCase() || "";
  const serverKey = server?.toLowerCase() || "en2";
  const serverLabel = SERVER_LABELS[serverKey];

  if (orgKey === "department") {
    return <Navigate to="/department-radio" replace />;
  }

  const orgName = ORG_FULL_NAMES[orgKey] || org?.toUpperCase() || "ORGANIZATIONS";

  return (
    <OrganizerLayout header={<SoftwareHeader title="Organizations" />}>
      <div className="flex min-w-0 flex-1 flex-col min-h-0">
        <header className="shrink-0 border-b border-[#e7e9f0] bg-white px-8 py-6">
          <div className="flex items-center gap-3">
            {orgKey && ORG_LOGOS[orgKey] && (
              <img
                src={`/Organization Logos/${ORG_LOGOS[orgKey]}`}
                alt={`${orgName} Logo`}
                className="h-14 w-14 object-contain shrink-0"
              />
            )}
            <div className="flex items-center gap-3">
              <h1 className="text-[30px] font-semibold text-[#000000]">{orgName}</h1>
              {serverLabel && (
                <span className="rounded-[6px] border border-[#e2e5ec] bg-[#f4f5f7] px-2.5 py-1 text-[12px] font-semibold text-[#4d5568]">
                  {serverLabel}
                </span>
              )}
            </div>
          </div>
        </header>
        <main className="relative min-h-0 flex-1 overflow-y-auto px-8 pb-8 pt-0">
          {["fib", "lspd", "sahp", "ng", "government"].includes(orgKey) && (
            <FIBCommands
              orgKey={orgKey}
              orgLabel={
                orgKey === "government"
                  ? "GOV"
                  : orgKey === "fib"
                    ? "FIB"
                    : orgKey.toUpperCase()
              }
            />
          )}
          {orgKey === "gangs" && <GangCommands />}
        </main>
      </div>
    </OrganizerLayout>
  );
}
