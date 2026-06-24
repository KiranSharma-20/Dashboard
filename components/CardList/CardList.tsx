import { Badge } from "../ui/badge";
import { Card, CardContent, CardFooter, CardTitle } from "../ui/card";
import Image from "next/image";
import p1 from "../../public/asset/person1.jpg";
import p2 from "../../public/asset/person2.jpg";
import p3 from "../../public/asset/person3.jpg";
import p4 from "../../public/asset/person4.jpg";
import p5 from "../../public/asset/person5.jpg";
import p6 from "../../public/asset/person6.jpg";
import p7 from "../../public/asset/person7.jpg";
import p8 from "../../public/asset/person8.jpg";
import p9 from "../../public/asset/person9.jpg";
import p10 from "../../public/asset/person10.jpg";
const popularContent = [
  {
    id: 1,
    title: "JavaScript Tutorial",
    badge: "Coding",
    image: p1,
    count: 4300,
  },
  {
    id: 2,
    title: "Tech Trends 2025",
    badge: "Tech",
    image: p2,

    count: 3200,
  },
  {
    id: 3,
    title: "The Future of AI",
    badge: "AI",
    image: p3,
    count: 2400,
  },
  {
    id: 4,
    title: "React Hooks Explained",
    badge: "Coding",
    image: p4,

    count: 1500,
  },
  {
    id: 5,
    title: "Image Generation with AI",
    badge: "AI",
    image: p5,

    count: 1200,
  },
];
const latestTransaction = [
  {
    id: 1,
    title: "Subscription Renewal",
    badge: "John Doe",
    image: p6,
    count: 1400,
  },
  {
    id: 2,
    title: "Payment for Services",
    badge: "Jane Smith",
    image: p7,

    count: 2100,
  },
  {
    id: 3,
    title: "Subscription Renewal",
    badge: "Michael Johnson",
    image: p8,
    count: 1300,
  },
  {
    id: 4,
    title: "Payment for Services",
    badge: "Luise Adams",
    image: p9,
    count: 2500,
  },
  {
    id: 5,
    title: "Subscription Renewal",
    badge: "Sam Brown",
    image: p10,
    count: 1400,
  },
];
export default function CardList({ title }: { title: string }) {
  const list = title === "Popular Content" ? popularContent : latestTransaction;
  return (
    <div>
      <h1 className="text-lg font-medium mb-6">{title}</h1>
      <div className="flex flex-col gap-8 w-auto">
        {list.map((item) => (
          <Card
            key={item.id}
            className="flex-row items-center pt-0 justify-between gap-4"
          >
            <div className="w-14 h-14 pr-2 relative  overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                width={20}
                height={20}
                className="h-10 w-10 object-cover mt-2 rounded-full border-2 border-primary ml-2"
              />
            </div>
            <CardContent className="p-0 flex-1">
              <CardTitle className="text-sm font-medium">
                {item.title}
              </CardTitle>
              <Badge variant="secondary">{item.badge}</Badge>
            </CardContent>
            <CardFooter className="pr-5 pt-2 bg-transparent border-t-0">
              {item.count / 1000} K
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
