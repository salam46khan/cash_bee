import * as React from "react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { Link } from "react-router"
import Logo from "./logo"
import { getSidenav } from "@/utils/getSidebar"
import { useUserInfoQuery } from "@/Redux/Feature/auth.api"
import LogoutButton from "./modules/Auth/logout-btn"



export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {

  const {data: UserData} = useUserInfoQuery(undefined)
  
  const data = {
    navMain: getSidenav(UserData?.data?.data?.role),
  }
  return (
    <Sidebar {...props} >
      <SidebarHeader className="border">
        <Logo />
      </SidebarHeader>
      <SidebarContent className="border">
        {/* We create a SidebarGroup for each parent. */}
        {data.navMain.map((item) => (
          <SidebarGroup key={item.title}>
            <SidebarGroupLabel>{item.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {item.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <Link to={item.url}>{item.title}</Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <LogoutButton />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
