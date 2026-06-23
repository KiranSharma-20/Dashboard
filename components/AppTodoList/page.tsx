"use client";

import { ScrollArea } from "../ui/scroll-area";
import { Card } from "../ui/card";
import { Checkbox } from "../ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { useState } from "react";
import { format } from "date-fns";
import { Calender } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";

export default function AppTodoList() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [open, setOpen] = useState(false);

  return (
    <div className="p-4">
      <h1 className="text-lg font-medium mb-6">Todo List</h1>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild className="m-2">
          <Button variant="outline" className="w-[97%]">
            {/* <Calendar /> */}
            {date ? format(date, "PPP") : <span>Select Date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0">
          <Calendar
            mode="single"
            selected={date}
            onSelect={(date) => {
              setDate(date);
              setOpen(false);
            }}
            className="rounded-lg border"
          />
        </PopoverContent>
      </Popover>

      {/* List */}
      <ScrollArea className="max-h-[400px] overflow-y-auto scrollbar-none">
        <div className="flex flex-col gap-4">
          {/* List items */}
          <Card className="p-4 mt-2 mx-2">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" />
              <label htmlFor="item1" className="text-sm text-muted-foreground">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.{" "}
              </label>
            </div>
          </Card>
          <Card className="p-4 mx-2">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" checked />
              <label htmlFor="item1" className="text-sm text-muted-foreground">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.{" "}
              </label>
            </div>
          </Card>
          <Card className="p-4 mx-2">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" />
              <label htmlFor="item1" className="text-sm text-muted-foreground">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.{" "}
              </label>
            </div>
          </Card>
          <Card className="p-4 mx-2">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" />
              <label htmlFor="item1" className="text-sm text-muted-foreground">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.{" "}
              </label>
            </div>
          </Card>
          <Card className="p-4 mx-2">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" />
              <label htmlFor="item1" className="text-sm text-muted-foreground">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.{" "}
              </label>
            </div>
          </Card>
          <Card className="p-4 mx-2">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" checked />
              <label htmlFor="item1" className="text-sm text-muted-foreground">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.{" "}
              </label>
            </div>
          </Card>
          <Card className="p-4 mx-2">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" checked />
              <label htmlFor="item1" className="text-sm text-muted-foreground">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.{" "}
              </label>
            </div>
          </Card>

          <Card className="p-4 mx-2">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" checked />
              <label htmlFor="item1" className="text-sm text-muted-foreground">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.{" "}
              </label>
            </div>
          </Card>
          <Card className="p-4 mx-2">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" checked />
              <label htmlFor="item1" className="text-sm text-muted-foreground">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.{" "}
              </label>
            </div>
          </Card>
          <Card className="p-4 mx-2">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" />
              <label htmlFor="item1" className="text-sm text-muted-foreground">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.{" "}
              </label>
            </div>
          </Card>
        </div>
      </ScrollArea>
    </div>
  );
}
