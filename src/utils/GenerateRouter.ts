import type { ComponentType } from "react"

export interface ISidebarItem {
    title: string,
    items: {
        title: string,
        url: string,
        component: ComponentType
    }[]
}

export const generateRouter = (sidebarItem: ISidebarItem[]) => {
    return sidebarItem.flatMap(section => section.items.map((route)=> ({
        path: route.url,
        Component: route.component
    })))
}