// Using public assets - no need to import, just reference the path
import { useLocation, Link } from "react-router";
import { Home, Satellite, Wrench, Telescope } from "lucide-react";

export function Sidebar() {
  const location = useLocation();
  
  const navItems = [
    { to: "/", icon: Home, label: "Home" },
    { to: "/field-of-view", icon: Telescope, label: "Field of View" },
    { to: "/satellite-passes", icon: Satellite, label: "Find Satellite Passes" },
    { to: "/tools", icon: Wrench, label: "Tools" }
  ];

  const getNavLinkClasses = (path: string) => {
    const isActive = location.pathname === path;
    return `group flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-accent2/30 hover:shadow-md hover:scale-[1.02] active:scale-[0.98] ${
      isActive ? "bg-accent1/40 border-l-4 border-accent1" : ""
    }`;
  };

  const getIconClasses = (path: string) => {
    const isActive = location.pathname === path;
    return `w-5 h-5 mr-3 transition-colors ${
      isActive ? "text-light" : "text-primary dark:text-light group-hover:text-accent1-subtle"
    }`;
  };

  const getSpanClasses = (path: string) => {
    const isActive = location.pathname === path;
    return `transition-colors ${
      isActive ? "text-light font-semibold" : "text-primary dark:text-light group-hover:text-accent1-subtle"
    }`;
  };

  return (
    <aside className="w-72 bg-accent2 dark:bg-primary h-screen flex flex-col border-r border-accent3/20 shadow-lg">
      {/* Header Section */}
      <div className="flex flex-col items-center py-6 px-6">
        <div className="w-20 h-20 mb-4 rounded-full bg-accent1 p-1 shadow-lg">
          <div className="w-full h-full rounded-full bg-white dark:bg-primary flex items-center justify-center">
            <img
              src="/images/CPS_Logo_Col.png"
              alt="IAU CPS"
              className="block w-16 h-16 dark:hidden"
            />
            <img
              src="/images/CPS_Logo_Mono_Alt.png"
              alt="IAU CPS"
              className="hidden w-16 h-16 dark:block"
            />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-primary dark:text-light text-center">
          SatChecker
        </h1>
      </div>

      {/* Navigation Section */}
      <nav className="flex-1 py-6 px-4 space-y-1">
        <div className="space-y-1">
          {navItems.map(({ to, icon: IconComponent, label }) => (
            <Link 
              key={to}
              to={to} 
              className={getNavLinkClasses(to)}
            >
              <IconComponent className={getIconClasses(to)} />
              <span className={getSpanClasses(to)}>{label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </aside>
  );
}
