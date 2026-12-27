"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import { Skeleton } from "@/components/ui/skeleton";
import { 
  OrganizationSwitcher,
  UserButton,
  useClerk
} from "@clerk/nextjs";

import {
  type LucideIcon,
  Home,
  LayoutGrid,
  AudioLines,
  Volume2,
  Settings,
  Headphones,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";


interface MenuItem {
  title: string;
  url?: string;
  icon: LucideIcon;
  onClick?: () => void;
};

interface NavSectionProps {
  label?: string;
  items: MenuItem[];
  pathname: string;
};

function NavSection({ label, items, pathname }: NavSectionProps) {
  return (
    <SidebarGroup>
      {label && (
        <SidebarGroupLabel className="text-[13px] uppercase text-muted-foreground">
          {label}
        </SidebarGroupLabel>
      )}
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                    render={item.url ? <Link href={item.url} /> : undefined}
                    isActive={
                        item.url
                        ? item.url === "/"
                            ? pathname === "/"
                            : pathname.startsWith(item.url)
                        : false
                    }
                    onClick={item.onClick}
                    tooltip={item.title}
                    className="h-9 px-3 py-2 text-[13px] tracking-tight font-medium border border-transparent data-active:bg-blue-50 data-active:text-blue-700 data-active:border-blue-100 data-active:hover:bg-blue-50 data-active:hover:text-blue-700 data-active:shadow-[0px_1px_1px_0px_rgba(44,54,53,0.03),inset_0px_0px_0px_2px_white]"
                    >
                    <item.icon />
                    <span>{item.title}</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}


export function DashboardSidebar() {
    const pathname = usePathname();
    const clerk = useClerk();
    const [voiceDialogOpen, setVoiceDialogOpen] = useState(false);

    const mainMenuItems: MenuItem[] = [
        {
        title: "Home",
        url: "/",
        icon: Home,
        },
        {
        title: "Explore voices",
        url: "/voices",
        icon: LayoutGrid,
        },
        {
        title: "Text to speech",
        url: "/text-to-speech",
        icon: AudioLines,
        },
        {
        title: "Voice cloning",
        icon: Volume2,
        onClick: () => setVoiceDialogOpen(true),
        },
    ];

    const othersMenuItems: MenuItem[] = [
        {
        title: "Settings",
        icon: Settings,
        onClick: () => clerk.openOrganizationProfile(),
        },
        {
        title: "Help and support",
        url: "mailto:paulpriyanshu704@gmail.com",
        icon: Headphones,
        },
    ];

    return(
        <Sidebar collapsible="icon" className="shadow-[6px_0_24px_-2px_rgba(0,0,0,0.18)]">
            <SidebarHeader className="flex flex-col gap-4 pt-4">
                <div 
                className="flex items-center gap-2 pl-1 group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:pl-0">
                <Image
                    src="/logo.svg"
                    alt="Echo"
                    width={40}
                    height={40}
                    className="rounded-sm"
                />
                <span className="group-data-[collapsible=icon]:hidden font-bold text-lg tracking-tighter text-foreground">
                    Echo
                </span>

                <div
                    aria-hidden="true"
                    className="flex h-5 items-center gap-[3px] animate-in fade-in slide-in-from-left-2 duration-500 group-data-[collapsible=icon]:hidden"
                    >
                    {[8, 14, 20, 12, 18, 10].map((height, i) => (
                        <span
                        key={i}
                        className="w-[3px] rounded-full bg-linear-to-t from-blue-600 to-sky-400 motion-safe:animate-[voice-wave_1.2s_ease-in-out_infinite]"
                        style={{ height, animationDelay: `${i * -0.18}s` }}
                        />
                    ))}
                </div>
                <SidebarTrigger className="ml-auto group-data-[collapsible=icon]:hidden" />
                </div>
                <SidebarMenu>
                <SidebarMenuItem>
                    <OrganizationSwitcher
                    hidePersonal
                    fallback={
                        <Skeleton
                        className="h-8.5 w-full group-data-[collapsible=icon]:size-8 rounded-md border bg-white"
                        />
                    }
                    appearance={{
                        elements: {
                        rootBox: 
                            "w-full! group-data-[collapsible=icon]:w-auto! group-data-[collapsible=icon]:flex! group-data-[collapsible=icon]:justify-center!",
                        organizationSwitcherTrigger:
                            "w-full! justify-between! bg-white! border! border-border! rounded-md! pl-1! pr-2! py-1! gap-3! group-data-[collapsible=icon]:w-auto! group-data-[collapsible=icon]:p-1! shadow-[0px_1px_1.5px_0px_rgba(44,54,53,0.03)]!",
                        organizationPreview: "gap-2!",
                        organizationPreviewAvatarBox: "size-6! rounded-sm!",
                        organizationPreviewTextContainer: 
                            "text-xs! tracking-tight! font-medium! text-foreground! group-data-[collapsible=icon]:hidden!",
                        organizationPreviewMainIdentifier: "text-[13px]!",
                        organizationSwitcherTriggerIcon:
                            "size-4! text-sidebar-foreground! group-data-[collapsible=icon]:hidden!",
                        },
                    }}
                    />
                </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <div className="border-b border-dashed border-border" />
            <SidebarContent className="max-lg:gap-0 max-lg:overflow-hidden">
            <NavSection items={mainMenuItems} pathname={pathname} />
            <NavSection
            label="Others"
            items={othersMenuItems}
            pathname={pathname}
            />
            </SidebarContent>
            <div className="border-b border-dashed border-border" />
            <SidebarFooter className="gap-3 py-3">
        
            <SidebarMenu>
                <SidebarMenuItem>
                    <UserButton
                    showName
                    fallback={
                        <Skeleton className="h-8.5 w-full group-data-[collapsible=icon]:size-8 rounded-md border border-border bg-white" />
                    }
                    appearance={{
                        elements: {
                        rootBox:
                            "w-full! group-data-[collapsible=icon]:w-auto! group-data-[collapsible=icon]:flex! group-data-[collapsible=icon]:justify-center!",
                        userButtonTrigger:
                            "w-full! justify-between! bg-linear-to-br! from-blue-50! to-blue-200/80! border! border-blue-300! rounded-xl! pl-2! pr-2! py-2! shadow-[0px_3px_10px_-2px_rgba(37,99,235,0.3)]! transition-shadow! hover:shadow-[0px_5px_16px_-4px_rgba(37,99,235,0.45)]! group-data-[collapsible=icon]:w-auto! group-data-[collapsible=icon]:p-1! group-data-[collapsible=icon]:after:hidden! [--border:color-mix(in_srgb,transparent,var(--clerk-color-neutral,#000000)_15%)]!",
                        userButtonBox: "flex-row-reverse! gap-2!",
                        userButtonOuterIdentifier: "text-[13px]! tracking-tight! font-semibold! text-slate-800! pl-0! group-data-[collapsible=icon]:hidden!",
                        userButtonAvatarBox: "size-7! ring-2! ring-blue-500/30! ring-offset-1!",
                        }
                    }}
                    />
                </SidebarMenuItem>
            </SidebarMenu>
            </SidebarFooter>
            <SidebarTrigger className="absolute top-5 -right-3.5 z-30 hidden rounded-full border border-border bg-white shadow-md md:group-data-[collapsible=icon]:flex" />
            <SidebarRail />
        </Sidebar>
    )


}