import { PageHeader } from "@/components/page-header";
import { HeroPattern } from "../dashboard/hero-pattern";
import { DashboardHeader } from "../dashboard/dashboard-header";
import { TextInputPanel } from "@/components/text-input-panel";
import { QuickActionsPanel } from "@/components/quick-actions-panel";

export default function DashboardView(){
    return(
       <div className="relative">
            <PageHeader title="Home" className="lg:hidden relative z-10"/>
            <HeroPattern />
            <div className="relative space-y-8 p-4 lg:p-16">
                <DashboardHeader/>
                <TextInputPanel/>
                <QuickActionsPanel/>
            </div>
       </div>
    )
}