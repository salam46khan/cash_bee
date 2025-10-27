import Agents from "@/pages/admin/Agents";
import Users from "@/pages/admin/Users";
import type { ISidebarItem } from "@/utils/GenerateRouter";

export const userSidebarItem: ISidebarItem[] = [
    {
        title: "User Dashboard",
        items: [
            {
                title: "Add Money",
                url: "/user/add",
                component: Users
            },
            {
                title: "Withdraw money",
                url: "/user/withdraw",
                component: Agents
            },
        ]
    }

]