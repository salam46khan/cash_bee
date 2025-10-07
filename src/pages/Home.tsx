import Hero115 from "@/components/modules/Home/Hero/Hero";
import {  Zap } from "lucide-react";

const Home = () => {
    return (
        <div>
            <Hero115
                heading="Simplify Your Digital Payments"
                description="KashBee is a fast and secure digital wallet that lets you send, receive, and manage money effortlessly. Enjoy instant transactions, easy bill payments, and total financial control — anytime, anywhere, with complete peace of mind."
                button={{
                    // text: "Get Started",
                    // icon: <ArrowRight />,
                    text: "Discover Features",
                    icon: <Zap className=" size-4" />,
                    url: "/get-started",
                }}
                trustText="Trusted by 10K+ users"
                flyingImg="/src/assets/images/flying money.gif"
                // imageSrc="../assets/images/money2.jpg"
                // imageAlt="Digital wallet"
            />
        </div>
    );
};

export default Home;