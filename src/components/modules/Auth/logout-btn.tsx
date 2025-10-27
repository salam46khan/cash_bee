import { Button } from "@/components/ui/button";
import { authApi, useUserLogoutMutation } from "@/Redux/Feature/auth.api";
import { LogOut } from "lucide-react";
import { useDispatch } from "react-redux";

const LogoutButton = () => {
    const [userLogout] = useUserLogoutMutation()
    const dispatch = useDispatch()

    const handleLogout = async() => {
        const result = await userLogout(null).unwrap()
        if(result.success){
            dispatch(authApi.util.resetApiState())
        }
    }
    return (
        <Button onClick={handleLogout} className='flex gap-2 items-center cursor-pointer' variant="destructive">
            <div><LogOut /></div>
            <span>Logout</span>
        </Button>
    );
};

export default LogoutButton;