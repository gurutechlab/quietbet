import { EventsTable } from "@/components/events/EventsTable";
import { mockContracts } from "@/lib/mocks/contracts";
import type { EventCategory } from "@/lib/contracts/types";

type Props = {
  searchParams: Promise<{ category?: string }>;
};

export default async function EventsPage({ searchParams }: Props) {
  const { category } = await searchParams;
  const cat = category as EventCategory | undefined;
  const valid: EventCategory[] = ["politics", "economics", "entertainment", "climate"];
  const filtered =
    cat && valid.includes(cat) ? mockContracts.filter((c) => c.category === cat) : mockContracts;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-rh-text">Event markets</h1>
        <p className="mt-1 text-sm text-rh-text-muted">
          Yes/No contracts priced in cents ($0.01–$0.99) as implied probability. Order book is mocked.
        </p>
      </div>
      <EventsTable contracts={filtered} />
    </div>
  );
}
