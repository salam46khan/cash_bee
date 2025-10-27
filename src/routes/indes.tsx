import App from "@/App";
import AdminLayout from "@/components/layouts/AdminLayout";
import About from "@/pages/About";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Registation from "@/pages/Registation";
import { generateRouter } from "@/utils/GenerateRouter";
import { createBrowserRouter, Navigate } from "react-router";
import { adminSidebarItem } from "./adminSidebarItem";
import { userSidebarItem } from "./userSidebarItem";
import { withAuth } from "@/utils/withAuth";
import Unauthorized from "@/pages/Unauthorized";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: App,
        children: [
            {
                path: '/',
                Component: Home
            },
            {
                path: 'about',
                Component: About
            }
        ]
    },{
        path: '/admin',
        Component:  withAuth(AdminLayout, "ADMIN"),
        children: [
            {index: true, element: <Navigate to={'/admin/users'} />},
            ...generateRouter(adminSidebarItem)
        ]
    },{
        path: '/user',
        Component: withAuth(AdminLayout),
        children: [...generateRouter(userSidebarItem)]
    },
    {
        path: '/login',
        Component: Login
    },
    {
        path: '/sign-up',
        Component: Registation
    },
    {
        path: '/unauthorized',
        Component: Unauthorized
    }
])