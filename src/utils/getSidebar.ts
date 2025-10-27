import { adminSidebarItem } from "@/routes/adminSidebarItem";
import { userSidebarItem } from "@/routes/userSidebarItem";

export type IUserRole = "SUPER_ADMIN" | "ADMIN" | "AGENT" | "USER"

export const getSidenav = (userRole: IUserRole) =>{
    switch (userRole) {
        case "SUPER_ADMIN":
            return [...adminSidebarItem]
        case "ADMIN": 
            return [...adminSidebarItem, ...userSidebarItem]
        case "USER" :
            return [...userSidebarItem]
        default:
            return []
    }
}