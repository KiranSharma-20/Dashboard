import AppAreaChart from "@/components/AppAreaChart/AppAreaChart";
import AppBarChart from "@/components/AppBarChart/AppBarChart";
import AppPieChart from "@/components/AppPieChart/AppPieChart";
import AppTodoList from "@/components/AppTodoList/AppTodoList";
import CardList from "@/components/CardList/CardList";

export default function Home() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 2xl:grid-cols-4 gap-4">
      <div className="  bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-2 2xl:col-span-2">
        <AppBarChart />
      </div>
      <div className=" bg-primary-foreground p-4 rounded-lg  ">
        <CardList title="Latest Transactions" />
      </div>
      <div className="  bg-primary-foreground p-4 rounded-lg ">
        <AppPieChart />
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg ">
        <AppTodoList />
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg ">
        {" "}
        <CardList title="Popular Content" />
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-3 2xl:col-span-2 ">
        <AppAreaChart />
      </div>
    </div>
  );
}
