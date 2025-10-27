
import type { ComponentType } from "react"
import type { IUserRole } from "./getSidebar"
import { useUserInfoQuery } from "@/Redux/Feature/auth.api"
import { Navigate } from "react-router"

export const withAuth =(Component: ComponentType, requireRole?: IUserRole)=> {
    return () => {
        const {data, isLoading} = useUserInfoQuery(undefined)
        if(!isLoading && !data?.data?.data?.email){
            return <Navigate to={'/login'} />
        }

        if(!isLoading && requireRole && requireRole !== data?.data?.data?.role){
            return <Navigate to={'/unauthorized'}/>
        }

        return <Component />
    }
}