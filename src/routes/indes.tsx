import App from "@/App";
import AdminLayout from "@/components/layouts/AdminLayout";
import About from "@/pages/About";
import Home from "@/pages/Home";
import { createBrowserRouter } from "react-router";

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
        Component: AdminLayout,
        children: [
            {
                path: 'users'
            }
        ]
    }
])