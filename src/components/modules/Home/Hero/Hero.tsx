
import './Hero.css'

import { Button } from "@/components/ui/button";

interface Hero115Props {
    icon?: React.ReactNode;
    heading?: string;
    description: string;
    button: {
        text: string;
        icon?: React.ReactNode;
        url: string;
    };
    trustText?: string;
    imageSrc?: string;
    imageAlt?: string;
    flyingImg?: string;
}

const Hero115 = ({
    heading,
    description,
    button,
    trustText,
    // imageSrc = "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
    imageSrc = "/src/assets/images/money.gif",
    imageAlt = "placeholder",
    flyingImg,
}: Hero115Props) => {
    return (
        <section className="overflow-hidden py-36">
            <div className="container mx-auto">
                <div className="flex flex-col gap-5">
                    <div className="relative flex flex-col gap-5">
                        <div
                        style={{
                            transform: "translate(-50%, -50%)",
                        }}
                        className="absolute top-1/2 left-1/2 -z-10 mx-auto size-[800px] rounded-full border [mask-image:linear-gradient(to_top,transparent,transparent,white,white,white,transparent,transparent)] p-16 md:size-[1300px] md:p-32"
                        >
                            <div className="size-full rounded-full border p-16 md:p-32">
                                <div className="size-full rounded-full border"></div>
                            </div>
                        </div>
                        <div className="flex justify-center">
                            <img className="w-24" src={flyingImg} alt="" />
                        </div>
                        <h2 className="mx-auto max-w-5xl text-center text-3xl font-medium text-balance md:text-6xl main-heading">
                        {heading}
                        </h2>
                        <p className="mx-auto max-w-3xl text-center text-muted-foreground md:text-lg">
                        {description}
                        </p>
                        <div className="flex flex-col items-center justify-center gap-3 pt-3 pb-12">
                        <Button size="lg" asChild>
                            <a href={button.url}>
                            {button.text} {button.icon}
                            </a>
                        </Button>
                        {trustText && (
                            <div className="text-xs text-muted-foreground">{trustText}</div>
                        )}
                        </div>
                    </div>
                    <img
                        src={imageSrc}
                        alt={imageAlt}
                        className="mx-auto h-full max-h-[524px] w-full max-w-5xl rounded-2xl object-cover"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero115;
