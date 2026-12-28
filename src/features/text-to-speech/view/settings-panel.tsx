import { History, Settings } from "lucide-react";

import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger
} from "@/components/ui/tabs";

import { SettingsPanelHistory } from "./settings-panel-history";
import { SettingsPanelSettings } from "./settings-panel-settings";



export function SettingsPanel(){
    return(
        <div className="relative z-10 hidden w-105 min-h-0 flex-col border-l bg-background shadow-[-8px_0_24px_-12px_rgba(0,0,0,0.15)] lg:flex">

            <Tabs
                defaultValue="settings"
                className="flex h-full min-h-0 flex-col gap-y-0"
            >
                <TabsList className="m-3 w-fit self-start rounded-xl bg-muted p-1 h-10 group-data-[orientation=horizontal]/tabs:h-10">
                    <TabsTrigger
                        value="settings"
                        className="rounded-lg px-3 text-muted-foreground data-active:bg-background data-active:text-foreground data-active:shadow-sm"
                    >
                        <Settings className="size-4" />
                        Settings
                    </TabsTrigger>
                    <TabsTrigger
                        value="history"
                        className="rounded-lg px-3 text-muted-foreground data-active:bg-background data-active:text-foreground data-active:shadow-sm"
                    >
                        <History className="size-4" />
                        History
                    </TabsTrigger>
                </TabsList>
                <TabsContent
                value="settings"
                className="mt-0 flex min-h-0 flex-1 flex-col overflow-y-auto"
                >
                <SettingsPanelSettings />
                </TabsContent>
                <TabsContent
                value="history"
                className="mt-0 flex min-h-0 flex-1 flex-col overflow-y-auto"
                >
                <SettingsPanelHistory />
                </TabsContent>
            </Tabs>

        </div>
    )
}