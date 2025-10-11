
import { useTheme } from "../hooks/useTheme";
import { Sun, Moon } from "lucide-react";

export function Dashboard() {
  const { isDark, toggleTheme } = useTheme();
  return (
    <main 
      className="flex items-center justify-center pt-16 pb-4" 
      style={{ backgroundColor: isDark ? 'var(--color-dark)' : 'var(--color-light)' }}
    >
      <div className="flex-1 flex flex-col items-center gap-16 min-h-0">
        {/* Theme Toggle Button */}
        <div className="fixed top-4 right-4 z-50">
          <button
            onClick={toggleTheme}
            className="p-3 rounded-full bg-secondary hover:bg-accent1 text-white transition-colors duration-200 shadow-lg"
            aria-label="Toggle theme"
          >
            {isDark ? (
              <Sun className="w-6 h-6" />
            ) : (
              <Moon className="w-6 h-6" />
            )}
          </button>
        </div>

        
      </div>
    </main>
  );
}
