import { Outlet, useLocation } from "react-router-dom";
import SideFooter from "./SideFooter";
import TopNav from "./TopNav";

const pageTitles = {
  "/": "Dashboard",
  "/articles": "Articles",
  "/playground": "Playground",
  "/about": "About",
};

export default function Layout() {
  const location = useLocation();
  const basePath = "/" + (location.pathname.split("/")[1] || "");
  const title = pageTitles[basePath] || "ReactHub";

  return (
    <div className="flex h-screen bg-[#080c12] text-white overflow-hidden">
      <SideFooter />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNav title={title} />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
