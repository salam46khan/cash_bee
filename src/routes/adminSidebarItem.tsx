import Agents from "@/pages/admin/Agents";
import Users from "@/pages/admin/Users";
import type { ISidebarItem } from "@/utils/GenerateRouter";

export const adminSidebarItem: ISidebarItem[] = [
    {
        title: "Admin Dashboard",
        items: [
            {
                title: "Users",
                url: "/admin/users",
                component: Users
            },
            {
                title: "Agents",
                url: "/admin/agents",
                component: Agents
            },
        ],
    }
]