import { navItems } from "@/lib/constants";
import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";

export default function Navigation() {
    return (
        <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    {/* logo */}
                    <div className="shrink-0">
                        <h1 className="text-2xl font-serif font-bold text-foreground m-0">
                            <Image src="/ASA.png" alt="ASA Logo" width={80} height={80} className="transition-all duration-300 dark:invert"/>
                        </h1>
                    </div>
                    <div className="hidden md:flex items-center space-x-8">                     {/* Desktop Navigation */}
                    {navItems.map((item) => (
                        <Link key={item.name} href={item.href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200">{item.name} </Link> 
                    ))}
                    <ThemeToggle />
                    </div>
                </div>
                   
            </div>
        </nav>
    );

};
