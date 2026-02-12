import { PricingTable } from "@clerk/nextjs";

export default function PricingSection() {
  if (process.env.NODE_ENV !== "production") {
    return null;
  }

  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto">
        <PricingTable />
      </div>
    </section>
  );
}
