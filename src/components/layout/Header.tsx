"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, X, ChevronDown } from "lucide-react";

const mainNav = [
  { name: "About", href: "/about" },
  { name: "Portfolio", href: "/portfolio" },
  {
    name: "Services",
    href: "#",
    submenu: [
      { name: "Wedding Photography", href: "/services/wedding-photography" },
      { name: "Pre-Wedding Shoot", href: "/services/pre-wedding-shoot" },
      { name: "Cinematic Films", href: "/services/cinematography" },
      { name: "Portrait Photography", href: "/services/portrait-photography" },
      { name: "Destination Weddings", href: "/services/destination-weddings" },
    ],
  },
  { name: "Films", href: "/films" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-raleway ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md py-2 shadow-lg"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="z-50">
          <div className="flex items-center">
            <span className={`font-cinzel text-2xl font-bold transition-colors ${isScrolled ? 'text-brand-text' : 'text-white'}`}>
              PhotoNest Studio
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center space-x-7">
          {mainNav.map((item) =>
            item.submenu ? (
              <DropdownMenu key={item.name}>
                <DropdownMenuTrigger asChild>
                  <button className={`inline-flex items-center transition-colors ${isScrolled ? 'text-brand-text' : 'text-white'} hover:text-brand-primary`}>
                    {item.name}
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 bg-white/90 backdrop-blur-md border-brand-secondary/30">
                  <DropdownMenuGroup>
                    {item.submenu.map((subItem) => (
                      <DropdownMenuItem key={subItem.name} asChild>
                        <Link
                          href={subItem.href}
                          className="cursor-pointer hover:bg-brand-secondary/20 font-raleway"
                        >
                          {subItem.name}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className={`transition-colors relative group ${isScrolled ? 'text-brand-text' : 'text-white'} hover:text-brand-primary`}
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-primary transition-all duration-300 group-hover:w-full" />
              </Link>
            )
          )}
        </nav>

        <div className="hidden lg:block">
          <Button
            variant="outline"
            className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
            asChild
          >
            <Link href="/contact-us">Contact Us</Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className={`lg:hidden transition-colors ${isScrolled ? 'text-brand-text' : 'text-white'} hover:bg-brand-primary/20`}
            >
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="p-0 bg-white">
            <div className="h-full flex flex-col">
              <div className="p-4 border-b border-brand-secondary/30">
                <div className="flex items-center justify-between">
                  <Link href="/" className="flex items-center">
                    <span className="font-cinzel text-xl font-bold text-brand-text">
                      PhotoNest Studio
                    </span>
                  </Link>
                  <SheetTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-brand-text hover:bg-brand-primary/20"
                    >
                      <X className="h-5 w-5" />
                      <span className="sr-only">Close menu</span>
                    </Button>
                  </SheetTrigger>
                </div>
              </div>
              <nav className="flex-1 overflow-auto py-4">
                <ul className="space-y-2 px-2">
                  {mainNav.map((item) => (
                    <li key={item.name}>
                      {item.submenu ? (
                        <div className="py-2">
                          <p className="px-4 py-2 text-brand-text font-semibold font-cinzel">
                            {item.name}
                          </p>
                          <ul className="mt-1 pl-4 border-l border-brand-secondary/30">
                            {item.submenu.map((subItem) => (
                              <li key={subItem.name}>
                                <Link
                                  href={subItem.href}
                                  className="block px-4 py-2 text-brand-text/80 hover:text-brand-primary font-raleway"
                                >
                                  {subItem.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <Link
                          href={item.href}
                          className="block px-4 py-2 text-brand-text hover:text-brand-primary font-raleway"
                        >
                          {item.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="p-4 border-t border-brand-secondary/30">
                <Button
                  className="w-full bg-brand-primary hover:bg-brand-dark text-white"
                  asChild
                >
                  <Link href="/contact-us">Contact Us</Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
