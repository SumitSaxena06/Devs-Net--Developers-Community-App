import Link from "next/link";
import { Button } from "../ui/button";
import SectionHeading from "./section-heading";
import { HeroGradient } from "./background";

export default function CtaSection() {
  return (
    <section className="relative section-container section-padding overflow-hidden">
      
      

      {/* Content */}
      <div className="relative z-10 border rounded-lg p-8 sm:p-12 text-center bg-background/80 backdrop-blur">
        <SectionHeading
          title="Compete and Grow with your Fellow Devs"
          description="Share learnings, Collaborate and Grow!"
        />

        <Link href="/sign-up">
          <Button size="lg">Try Now</Button>
        </Link>
      </div>
    </section>
  );
}
