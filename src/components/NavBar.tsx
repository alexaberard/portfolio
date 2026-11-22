import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/react-demo", label: "React demo" },
];

export default function NavBar({ pathname }: { pathname: string }) {
  return (
    <header className="border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-6 py-3">
        <a href="/" className="font-semibold tracking-tight">
          Portfolio
        </a>
        <NavigationMenu>
          <NavigationMenuList>
            {links.map(({ href, label }) => {
              const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <NavigationMenuItem key={href}>
                  <NavigationMenuLink
                    href={href}
                    active={active}
                    className={cn(navigationMenuTriggerStyle(), active && "bg-muted")}
                  >
                    {label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
  );
}
