import { UserIcon } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card";
import SectionHeading from "./section-heading";

const steps = [
    {
        number: "1",
        title: "Step 1",
        description: "Create an account",
        icon: <UserIcon className="size-6 text-primary" />
    },
    {
        number: "2",
        title: "Step 2",
        description: "Add your Learning Goals",
        icon: <UserIcon className="size-6 text-primary" />
    },
    {
        number: "3",
        title: "Step 3",
        description: "Select the Communities",
        icon: <UserIcon className="size-6 text-primary" />
    },
    {
        number: "4",
        title: "Step 4",
        description: "Chat with your Buddy",
        icon: <UserIcon className="size-6 text-primary" />
    }
]
export default function HowItWorks(){
    return(
        <section className="section-container section-padding">
            <SectionHeading title="How It Works" description="Find your Learning Buddy in 4 Easy Steps" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">{
                steps.map((steps, index) => (
                    <Card key={index} className="border-2 hover:border-primary/50 transition-all duration-300">
                        <CardHeader>
                            <div className="flex justify-center mb-4">
                            <div className="step-number"> {steps.number}</div>
                            </div>
                            
                            <CardTitle>{steps.title}</CardTitle>
                            <CardDescription>{steps.description}</CardDescription>
                        </CardHeader>
                        
                        
                    </Card>
                ))
                }

            </div>
        </section>
    )
}