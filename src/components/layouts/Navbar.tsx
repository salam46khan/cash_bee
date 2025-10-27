
import { CircleUser, HouseIcon, InboxIcon, LayoutDashboard, ZapIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuList,
} from "@/components/ui/navigation-menu"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Link } from "react-router"
import { ModeToggle } from "../ui/mode.toggle"
import { useUserInfoQuery } from "@/Redux/Feature/auth.api"
import { UserToggle } from "../ui/user.toggle"
import Logo from "../logo"

// Navigation links array to be used in both desktop and mobile menus
const navigationLinks = [
    { href: '/', label: "Home", icon: HouseIcon, role: "PUBLIC"},
    { href: "/about", label: "About", icon: InboxIcon, role: "PUBLIC" },
    { href: "#", label: "Insights", icon: ZapIcon, role: "PUBLIC"},
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard, role: "ADMIN"},
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard, role: "SUPER_ADMIN"},
    { href: "/user", label: "Dashboard", icon: LayoutDashboard, role: "USER"},
    { href: "/agent", label: "Dashboard", icon: LayoutDashboard, role: "AGENT"},
]

export default function Navbar() {
    const {data}= useUserInfoQuery(undefined) 
    const userEmail = data?.data?.data?.email

    return (
        <header className="border-b px-4 md:px-6 fixed top-0 w-full bg-secondary z-50">
            <div className="flex h-16 items-center justify-between gap-4 container mx-auto">
                {/* Left side */}
                <div className="flex flex-1 items-center gap-2">
                {/* Mobile menu trigger */}
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                                className="group size-8 md:hidden"
                                variant="ghost"
                                size="icon"
                            >
                                <svg
                                className="pointer-events-none"
                                width={16}
                                height={16}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                xmlns="http://www.w3.org/2000/svg"
                                >
                                <path
                                    d="M4 12L20 12"
                                    className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[315deg]"
                                />
                                <path
                                    d="M4 12H20"
                                    className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45"
                                />
                                <path
                                    d="M4 12H20"
                                    className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[135deg]"
                                />
                                </svg>
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent align="start" className="w-36 p-1 md:hidden">
                            <NavigationMenu className="max-w-none *:w-full">
                                <NavigationMenuList className="flex-col items-start gap-0 md:gap-2">
                                {navigationLinks.map((link, index) => {
                                    const Icon = link.icon
                                    return (
                                        <>
                                            {
                                                link.role === "PUBLIC" &&
                                                <NavigationMenuItem key={index} className="w-full">
                                                    <Link to={link.href}
                                                    className="flex-row flex items-center gap-2 py-1.5">
                                                        <Icon
                                                            size={16}
                                                            className="text-muted-foreground/80"
                                                            aria-hidden="true"
                                                        />
                                                        <span>{link.label}</span>
                                                    </Link>
                                                </NavigationMenuItem>
                                            }
                                            {
                                                link.role === data?.data?.data?.role &&
                                                <NavigationMenuItem key={index} className="w-full">
                                                    <Link to={link.href}
                                                    className="flex-row flex items-center gap-2 py-1.5">
                                                        <Icon
                                                            size={16}
                                                            className="text-muted-foreground/80"
                                                            aria-hidden="true"
                                                        />
                                                        <span>{link.label}</span>
                                                    </Link>
                                                </NavigationMenuItem>
                                            }
                                        </>
                                    )
                                })}
                                </NavigationMenuList>
                            </NavigationMenu>
                        </PopoverContent>
                    </Popover>
                    <div className="flex items-center">
                        <Logo />
                    </div>
                </div>
                {/* Middle area */}
                <NavigationMenu className="max-md:hidden">
                    <NavigationMenuList className="gap-3">
                        {navigationLinks.map((link, index) => {
                        const Icon = link.icon
                        return (
                            <>
                            {
                                link.role === "PUBLIC" && 
                                <NavigationMenuItem key={index}>
                                    <Link
                                        to={link.href}
                                        className=" text-foreground hover:text-primary flex-row items-center gap-1 py-1.5 font-medium flex">
                                        <Icon
                                        size={16}
                                        className="text-muted-foreground/80"
                                        aria-hidden="true"
                                        />
                                        <span>{link.label}</span>
                                    </Link>
                                </NavigationMenuItem>
                            }{
                                link.role === data?.data?.data?.role && 
                                <NavigationMenuItem key={index}>
                                    <Link
                                        to={link.href}
                                        className=" text-foreground hover:text-primary flex-row items-center gap-1 py-1.5 font-medium flex">
                                        <Icon
                                        size={16}
                                        className="text-muted-foreground/80"
                                        aria-hidden="true"
                                        />
                                        <span>{link.label}</span>
                                    </Link>
                                </NavigationMenuItem>
                            }
                            </>
                        )
                        })}
                    </NavigationMenuList>
                </NavigationMenu>
                {/* Right side */}
                <div className="flex flex-1 items-center justify-end gap-2">
                    <ModeToggle />
                    {
                        userEmail? 
                        <UserToggle />
                        :
                        <Link to={'/login'} >
                            <Button className="cursor-pointer" variant="outline" size="icon">
                                <CircleUser />
                            </Button>
                        </Link>
                    }
                    
                </div>
            </div>
        </header>
    )
}
