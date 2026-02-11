import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Trophy, Map, LayoutDashboard, UserCircle, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/", icon: Trophy },
    { label: "Map", href: "/map", icon: Map },
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Organizer", href: "/organizer", icon: UserCircle },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b-0 rounded-none h-16 px-4 md:px-8 flex items-center justify-between">
      {/* Logo */}
      <Link href="/">
        <a className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center transform group-hover:rotate-12 transition-transform">
            <Trophy className="text-white w-5 h-5" />
          </div>
          <span className="font-heading text-2xl font-bold tracking-wider text-white">
            SPORTS<span className="text-blue-400">FINDER</span>
          </span>
        </a>
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <a
              className={cn(
                "flex items-center gap-2 text-sm font-medium transition-colors hover:text-white",
                location === item.href ? "text-blue-400" : "text-gray-400"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </a>
          </Link>
        ))}
        <Button size="sm" className="btn-gradient rounded-full px-6">
          Sign In
        </Button>
      </div>

      {/* Mobile Nav */}
      <div className="md:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="text-white">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-background/95 backdrop-blur-xl border-white/10 text-white">
            <div className="flex flex-col gap-6 mt-10">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <a
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center gap-4 text-lg font-medium p-2 rounded-lg transition-colors",
                      location === item.href ? "bg-white/10 text-blue-400" : "text-gray-400"
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </a>
                </Link>
              ))}
              <Button className="btn-gradient w-full mt-4">Sign In</Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
