"use client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";


export function HealthCheck(){
    return(
        <div>
            <p>Health check trpc</p>
        </div>
    )
}