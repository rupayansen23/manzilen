"use client";
import { useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Bell, LogOut, Menu } from "lucide-react";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "@/app/lib/redux/hooks";
import { logoutUser } from "@/app/lib/redux/features/auth/authSlice";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger, } from "@/components/ui/dropdown-menu";
import { AdminSidebar } from "./AdminSidebar";

const titles: Record<string, string> = {
  products: "Products",
  create: "Create product",
  edit: "Edit product",
  admin: "Dashboard",
};

// Greeting based on Indian Standard Time (IST)
function getGreeting(): string {
  const hour = Number(
    new Intl.DateTimeFormat("en-IN", {
      hour: "numeric",
      hour12: false,
      timeZone: "Asia/Kolkata",
    }).format(new Date())
  ) % 24; // some engines return 24 for midnight

  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  if (hour >= 17 && hour < 21) return "Good evening";
  return "Good night";
}

function subscribeToGreeting(onStoreChange: () => void) {
  const id = setInterval(onStoreChange, 60_000);
  return () => clearInterval(id);
}

const getGreetingSnapshot = () => getGreeting();
const getServerGreetingSnapshot = () => "";

export function AdminHeader() {
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const greeting = useSyncExternalStore(
    subscribeToGreeting,
    getGreetingSnapshot,
    getServerGreetingSnapshot
  );
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  // "create" means a different thing on the locations pages
  const isLocation = pathname.includes("/locations");
  const labelFor = (s: string) =>
    s === "create" && isLocation ? "Create location" : titles[s];

  const parts = pathname
    .split("/")
    .filter(Boolean)
    .filter((s) => titles[s]);

  const title = labelFor(parts[parts.length - 1]) ?? "Dashboard";

  const handleSignOut = async () => {
    setSigningOut(true);

    try {
      await dispatch(logoutUser()).unwrap();
      router.push("/");
      router.refresh();
    } catch (error) {
      toast.error(typeof error === "string" ? error : "Sign out failed. Please try again.");
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b bg-background/90 px-4 backdrop-blur md:px-8">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          className="inline-flex size-9 items-center justify-center rounded-md transition-colors hover:bg-accent hover:text-accent-foreground md:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </SheetTrigger>

        <SheetContent side="left" className="w-64 p-0">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <AdminSidebar onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="min-w-0 flex-1">
        <nav
          className="truncate text-xs text-muted-foreground"
          aria-label="Breadcrumb"
        >
          <Link href="/admin" className="hover:underline">
            Admin
          </Link>
          {parts.slice(1).map((p) => ` / ${labelFor(p)}`)}
        </nav>

        <h1 className="truncate text-lg font-semibold">{title}</h1>
      </div>

      {/* Greeting visible in the header on larger screens */}
      {greeting && (
        <p className="hidden truncate text-sm text-muted-foreground md:block">
          {greeting}, {user?.name ?? "Admin"}
        </p>
      )}

      <Button variant="ghost" size="icon" aria-label="Notifications">
        <Bell className="size-5" />
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger
          className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Account menu"
        >
          <Avatar className="cursor-pointer">
            <AvatarFallback className="bg-accent text-primary">
              AD
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-56">
          <div className="px-2 py-1.5">
            {greeting && (
              <p className="text-xs text-muted-foreground">{greeting} 👋</p>
            )}
            <p className="truncate text-sm font-medium">
              {user?.name ?? "Admin"}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {user?.email}
            </p>
          </div>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            onClick={handleSignOut}
            disabled={signingOut}
            className="cursor-pointer text-destructive focus:text-destructive"
          >
            <LogOut className="mr-2 size-4" />
            {signingOut ? "Signing out..." : "Sign out"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}