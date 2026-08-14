"use client"
import { MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger } from "../ui/sheet";
import Image from "next/image";

export const Header = () => {
    return (
        <header className="flex items-center justify-between p-5">
            <Image src="/Logo.svg" alt="Logo Bewear" width={100} height={26.14} />
            <div className="flex items-center">
                <Button variant="outline" size="icon">
                    <Sheet>
                        <SheetTrigger>

                        </SheetTrigger>
                    </Sheet>
                </Button>
            </div>
        </header>
    )
}