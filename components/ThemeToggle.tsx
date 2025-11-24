"use client"

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Switch } from "./ui/switch";
import React, { useEffect, useState } from "react";


export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  });

  if (!mounted) {
    return (<div className="flex items-center space-x-2">
      <Sun className="h-4 w-4"></Sun>
      <Switch disabled></Switch>
      <Moon className="h-4 w-4"></Moon>
    </div>)
  }

  return (
    <div className="flex items-center space-x-2">
      <Sun className={`h-4 w-4 transition-colors ${theme === "light" ? "text-yellow-500" : "text-muted-foreground"}`}></Sun>
      <Switch checked={theme === "dark"} onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}></Switch>
      <Moon className={`h-4 w-4 transition-colors ${theme === "dark" ? "text-yellow-500" : "text-muted-foreground"}`}></Moon>
    </div>
  )
}


