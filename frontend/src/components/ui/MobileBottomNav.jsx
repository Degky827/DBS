import { NavLink } from "react-router-dom";
import { Menu } from "lucide-react";

/**
 * Fixed mobile bottom navigation bar (`< lg`).
 * Supports regular route tabs, an optional primary elevated action tab, and a
 * "More" button that opens the full slide-over navigation drawer.
 */
export default function MobileBottomNav({ items, onOpenDrawer, drawerOpen }) {
  return (
    <nav aria-label="Mobile navigation" className="mobile-bottom-nav">
      <div
        className="mx-auto grid max-w-lg items-end px-2 pt-1.5"
        style={{ gridTemplateColumns: `repeat(${items.length + 1}, minmax(0, 1fr))` }}
      >
        {items.map((item) => {
          const Icon = item.icon;
          if (item.featured) {
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className="group flex flex-col items-center justify-center pb-1"
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`-mt-4 flex h-11 w-11 items-center justify-center rounded-2xl shadow-[0_10px_22px_-8px_rgba(23,105,224,.75)] transition-transform duration-150 group-active:scale-95 ${
                        isActive
                          ? "bg-brand-700 text-white ring-4 ring-white"
                          : "bg-brand-600 text-white ring-4 ring-white group-hover:bg-brand-700"
                      }`}
                    >
                      <Icon size={19} strokeWidth={2.2} />
                    </span>
                    <span
                      className={`mt-1 text-[10.5px] font-bold tracking-tight ${
                        isActive ? "text-brand-700" : "text-midnight"
                      }`}
                    >
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            );
          }

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className="relative flex min-h-[50px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-1 text-center transition active:scale-95"
            >
              {({ isActive }) => (
                <>
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 h-0.5 w-6 rounded-full bg-brand-600"
                    />
                  ) : null}
                  <Icon
                    size={19}
                    strokeWidth={isActive ? 2.25 : 1.85}
                    className={isActive ? "text-brand-600" : "text-muted"}
                  />
                  <span
                    className={`text-[10.5px] leading-none tracking-tight ${
                      isActive ? "font-extrabold text-brand-700" : "font-semibold text-muted"
                    }`}
                  >
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}

        <button
          type="button"
          onClick={onOpenDrawer}
          aria-expanded={drawerOpen}
          aria-label="Open full menu"
          className="relative flex min-h-[50px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-1 text-center transition active:scale-95"
        >
          <Menu
            size={19}
            strokeWidth={drawerOpen ? 2.25 : 1.85}
            className={drawerOpen ? "text-brand-600" : "text-muted"}
          />
          <span
            className={`text-[10.5px] leading-none tracking-tight ${
              drawerOpen ? "font-extrabold text-brand-700" : "font-semibold text-muted"
            }`}
          >
            More
          </span>
        </button>
      </div>
    </nav>
  );
}
