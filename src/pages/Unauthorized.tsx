import { Button } from "@/components/ui/button";
import { Home, LogIn } from "lucide-react";
import { Link } from "react-router";

const Unauthorized = () => {
    return (
        <div className="flex justify-center items-center h-screen p-2">
            <div className="w-full max-w-2xl text-center">
                <h1 className="text-5xl font-bold">Unauthorized Access</h1>
                <p className="py-3">You don't have permission to view this page. Please log in with an account that has the required access.</p>
                <div className="flex gap-2.5 justify-center items-center">
                    <Link to="/login">
                        <Button variant="secondary">
                            <LogIn />
                            <span>Login</span>
                        </Button>
                    </Link>
                    <Link to="/">
                        <Button>
                            <Home />
                            <span>Home</span>
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Unauthorized;