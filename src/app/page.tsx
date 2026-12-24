"use client";
import { ThemeToggler } from "@/components/ui/ThemeToggler";
import { Clapperboard } from "lucide-react";
import { ScanSearch } from "lucide-react";
import Cards from "@/components/ui/Cards";
import HeaderCard from "@/components/ui/HeaderCard";

export default function Home() {
  return (
    <div className="">
      <div className="flex justify-between px-8 mt-3.25 pb-3.5 border-b items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-[10px] bg-[#9f0712] p-2 flex items-center justify-center text-white">
            <Clapperboard />
          </div>
          <h1 className="text-[24px] font-black ">Box Office</h1>
        </div>

        <div className="flex gap-4 items-center">
          <p className="font-normal text-[14px] ">Now showing</p>
          <div className="border w-9 h-9 flex items-center justify-center rounded-[10px]">
            <ScanSearch className="w-5 h-5" />
          </div>
          <ThemeToggler />
        </div>
      </div>

      <div>
        <HeaderCard />
        <div className="px-20">
          <Cards />
        </div>
      </div>
    </div>
  );
}
