"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Users,
    Wallet,
    Inbox,
    ArrowLeftRight,
    Handshake,
    Search,
    Bell,
    ChevronDown,
    User,
} from "lucide-react";

type NavItem = {
    label: string;
    href: string;
    icon: React.ElementType;
};

const navItems: NavItem[] = [
    {
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        label: "Members",
        href: "/members",
        icon: Users,
    },
    {
        label: "Fund",
        href: "/fund",
        icon: Wallet,
    },
    {
        label: "Contributions",
        href: "/contributions",
        icon: Inbox,
    },
    {
        label: "Transactions",
        href: "/transactions",
        icon: ArrowLeftRight,
    },
    {
        label: "Connections",
        href: "/connections",
        icon: Handshake,
    },
];

const Header = () => {
    const pathname = usePathname();

    return (
        <header className="flex h-fit items-center justify-between bg-amber-100 p-3">
            {/* ========================================
          LEFT - LOGO
      ======================================== */}
            <Link
                href="/dashboard"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-200"
            >
                <span className="text-lg">💰</span>
            </Link>

            {/* ========================================
          CENTER - NAVIGATION
      ======================================== */}
            <nav className="flex items-center gap-1 rounded-full bg-white/30 p-1 shadow-md backdrop-blur-sm">
                {navItems.map((item) => {
                    const Icon = item.icon;

                    const isActive =
                        pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`
                group flex h-10 items-center gap-2 rounded-full px-2
                transition-all duration-300
                ${isActive ? "bg-white shadow-sm" : "hover:bg-white"}
              `}
                        >
                            <Icon
                                size={18}
                                strokeWidth={1.8}
                                className="shrink-0"
                            />

                            <span
                                className={`
                  overflow-hidden whitespace-nowrap text-sm
                  font-normal transition-all duration-300
                  ${
                      isActive
                          ? "max-w-[120px] opacity-100"
                          : "max-w-0 opacity-0 group-hover:max-w-[120px] group-hover:opacity-100"
                  }
                `}
                            >
                                {item.label}
                            </span>
                        </Link>
                    );
                })}
            </nav>

            {/* ========================================
          RIGHT SIDE
      ======================================== */}
            <div className="flex items-center gap-2">
                {/* Search */}
                <div className="group flex h-10 items-center rounded-full bg-white/30 px-3 shadow-sm transition-all duration-300 focus-within:bg-white">
                    <Search size={18} className="shrink-0 text-gray-600" />

                    <input
                        type="text"
                        placeholder="Search..."
                        className="
              w-0 bg-transparent px-0 text-sm
              outline-none transition-all duration-300
              placeholder:text-gray-500
              group-focus-within:w-40
              group-focus-within:px-2
            "
                    />
                </div>

                {/* Notification */}
                <button
                    type="button"
                    className="
            relative flex h-10 w-10 items-center justify-center
            rounded-full bg-white/30 shadow-sm
            transition-all duration-200
            hover:bg-white
          "
                >
                    <Bell size={18} strokeWidth={1.8} />

                    {/* Notification badge */}
                    <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-amber-100" />
                </button>

                {/* Profile */}
                <button
                    type="button"
                    className="
            flex h-10 items-center gap-2 rounded-full
            bg-white/30 px-1.5 pr-3 shadow-sm
            transition-all duration-200 hover:bg-white
          "
                >
                    {/* Avatar */}
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-200">
                        <User size={17} />
                    </div>

                    {/* User name */}
                    <div className="hidden text-left md:block">
                        <p className="text-xs font-medium leading-tight">
                            Mehedi Hasan
                        </p>
                        <p className="text-[10px] text-gray-500">Admin</p>
                    </div>

                    <ChevronDown size={15} className="hidden md:block" />
                </button>
            </div>
        </header>
    );
};

export default Header;
