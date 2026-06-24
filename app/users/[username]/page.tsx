import CardList from "@/components/CardList/CardList";
import { Badge } from "@/components/ui/badge";
import EditUser from "@/components/UserEdit/UserEdit";

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import logo from "@/public/logo.png";
import { Progress } from "@/components/ui/progress";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BadgeCheck, Candy, Citrus, ShieldCheck } from "lucide-react";
import AppLineChart from "@/components/AppLineChart/AppLineChart";
import Image from "next/image";

export default function SingleUser() {
  return (
    <div>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/users">Users</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>V</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      {/* container */}
      <div className="mt-4 flex flex-col xl:flex-row gap-8">
        {/* left */}
        <div className="w-full xl:w-1/3 space-y-6">
          {/* user badges container */}
          <div className="bg-primary-foreground p-4 rounded-lg">
            <h2 className="text-xl font-semibold">User Badges</h2>
            <div className="flex  gap-2 mt-4">
              <HoverCard>
                <HoverCardTrigger>
                  <BadgeCheck
                    size={28}
                    className=" rounded-full bg-blue-500/30 border-1 border-blue-500/50"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Verified User</h1>
                  <p className="text-sm text-muted-foreground">
                    This user has been verified by the admin.
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <ShieldCheck
                    size={28}
                    className=" rounded-full bg-green-800/30 border-1 border-green-800/50"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Admin</h1>
                  <p className="text-sm text-muted-foreground">
                    Admin users have access to all features and can manage
                    users.
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Candy
                    size={28}
                    className=" rounded-full bg-yellow-500/30 border-1 border-yellow-500/50"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Awarded</h1>
                  <p className="text-sm text-muted-foreground">
                    This user has been awarded for their contributions.
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Citrus
                    size={28}
                    className=" rounded-full bg-orange-500/30 border-1 border-orange-500/50"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Popular</h1>
                  <p className="text-sm text-muted-foreground">
                    This user has been popular in the community.
                  </p>
                </HoverCardContent>
              </HoverCard>
            </div>
          </div>
          {/* information container */}
          <div className="bg-primary-foreground p-4 rounded-lg">
            {" "}
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">User Information</h2>
              <Sheet>
                <SheetTrigger asChild>
                  <Button>Edit User</Button>
                </SheetTrigger>
                <EditUser />
              </Sheet>{" "}
            </div>
            <div className="space-y-4 mt-4">
              <div className="flex  flex-col gap-2 mb-8">
                <p className="text-sm text-muted-foreground">
                  Profile Completion
                </p>
                <Progress value={75} className="w-full" />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">Username:</span>
                <span>V</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">Email :</span>
                <span>v@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">Contact :</span>
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">Role :</span>
                <Badge>Admin</Badge>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Joined on 01.05.2025
            </p>
          </div>
          {/* card list container */}
          <div className="bg-primary-foreground p-4 rounded-lg">
            <CardList title="Recent Transaction"></CardList>
          </div>
        </div>
        {/* right */}
        <div className="w-full xl:w-2/3 space-y-6">
          {/* user card container */}
          <div className="bg-primary-foreground p-4 rounded-lg">
            <div className="flex items-center gap-2">
              <Image
                src={logo}
                alt="Logo"
                width={15}
                height={15}
                className="h-8 w-8 object-cover p-1 mt-2 rounded-full border-1 border-primary ml-2"
              />

              <h2 className="text-xl font-semibold pt-2 pl-2">V</h2>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt
              hic repellendus a, deleniti ducimus recusandae atque maxime
              perspiciatis, dolores, id sapiente. Mollitia ipsum ab atque velit
              ipsa, qui iste sequi.
            </p>
          </div>
          {/* chart container */}
          <div className="bg-primary-foreground p-4 rounded-lg">
            <AppLineChart />
          </div>
        </div>
      </div>
    </div>
  );
}
