import { PricingTable } from "@clerk/nextjs";
import SectionHeading from "./section-heading";

export default function PricingSection(){
    return(
        <section className="section-padding section-container" id="pricing">
            <SectionHeading title="Our Plans and Offers" description="Customize according to your budget"

            />
            <div className="max-w-6xl mx-auto"><PricingTable/>
            </div>
            
        </section>
    )
}