"use client";
import Link from "next/link";
import {
  Moon,
  Sun,
  CreditCardIcon,
  LogOutIcon,
  SettingsIcon,
  UserIcon,
  User,
  SquareMenu,
} from "lucide-react";
import { useTheme } from "next-themes";

import logo from "@/public/logo.png";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarTrigger } from "../ui/sidebar";
import { useState } from "react";
export default function Navbar() {
  const { setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  // Function to close the dialog
  const handleLinkClick = () => {
    setIsOpen(false);
  };
  return (
    <nav className="p-4 flex items-center justify-between sticky top-0 bg-background z-10">
      {/* left */}
      <SidebarTrigger></SidebarTrigger>
      {/* right */}
      <div className="flex items-center gap-4">
        <Link href="/">Dashboard</Link>
        {/* theme */}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setTheme("light")}>
              Light
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("dark")}>
              Dark
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("system")}>
              System
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" onClick={() => setIsOpen(true)}>
              <SquareMenu />
            </Button>
          </DropdownMenuTrigger>
          {isOpen && (
            <DropdownMenuContent>
              <DropdownMenuGroup>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuItem>
                  <Link href={`/users/V`}>
                    {" "}
                    <div
                      className="flex items-center gap-2"
                      onClick={() => setIsOpen(false)}
                    >
                      {" "}
                      <User />
                      Profile
                    </div>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setIsOpen(false)}>
                  <Link href={`/payments`}>
                    {" "}
                    <div
                      className="flex items-center gap-2"
                      onClick={() => setIsOpen(false)}
                    >
                      <CreditCardIcon />
                      Billing
                    </div>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={() => setIsOpen(false)}>
                  <UserIcon />
                  Team
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setIsOpen(false)}>
                  <SettingsIcon />
                  Subscription
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-red-600"
                onClick={() => setIsOpen(false)}
              >
                <LogOutIcon className="text-red-600" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          )}
        </DropdownMenu>

        <Image
          src={logo}
          alt="Logo"
          width={15}
          height={15}
          className="h-8 w-8 object-cover p-1 mt-2 rounded-full border-1 border-primary ml-2"
        />
      </div>
    </nav>
  );
}
