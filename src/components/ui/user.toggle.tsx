import unknown from '@/assets/images/unknown.png'
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {  useUserInfoQuery,  } from "@/Redux/Feature/auth.api"
import {  UserRound } from 'lucide-react'
import { Link } from "react-router"
import LogoutButton from '../modules/Auth/logout-btn'

export function UserToggle() {
    const {data}= useUserInfoQuery(undefined, {
        refetchOnMountOrArgChange: true,
        refetchOnFocus: true,
        refetchOnReconnect: true,
    })
    const picture = data?.data?.data?.picture
    

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className='overflow-hidden object-fill p-1' size="icon">
                    {
                        picture ? <img className='rounded-full' src={picture} alt="" />:
                        <img className='rounded-full' src={unknown} alt="" />
                        // <CircleUser />
                    }
                    <span className="sr-only">user icon</span>
                </Button>
            </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
            <DropdownMenuItem >
                <Link className='flex gap-2 items-center' to={'/profile'}>
                    <div><UserRound /></div>
                    <span>Profile</span>
                </Link>
            </DropdownMenuItem>
            <DropdownMenuItem >
                <LogoutButton />
            </DropdownMenuItem>
        </DropdownMenuContent>
        </DropdownMenu>
    )
}