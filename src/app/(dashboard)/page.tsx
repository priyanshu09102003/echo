import { SidebarTrigger } from "@/components/ui/sidebar";

export default function DashboardPage(){
    return(
        <div className="relative flex flex-1 items-center justify-center">
            <SidebarTrigger className="absolute top-3 left-3" />

            <h1 className="text-2xl font-semibold">
                Dashboard
            </h1>

        </div>
    )
}