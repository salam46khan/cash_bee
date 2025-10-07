import logo from '@/assets/images/logo.png'
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import { Link } from 'react-router';
const Footer = () => {
    return (
        <footer className="">
            <div className="mx-auto container px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2">
                    {/* about kash bee in footer  */}
                    <div
                        className="border-b py-8 lg:order-last lg:border-s lg:border-b-0 lg:py-16 lg:ps-16"
                    >
                        <div className="flex items-center">
                            <img className="h-14" src={logo} alt="" />
                            <p className="text-4xl">
                                <span className="font-bold">KASH</span>
                                <span className="font-thin">BEE</span>
                            </p>
                        </div>

                        <div className="mt-8 space-y-4 lg:mt-0">

                            <div>
                                <h2 className="text-2xl font-medium ">Request a Demo</h2>

                                <p className="mt-4 max-w-lg dark:text-gray-400">
                                Welcome to KashBee — your smart, secure, and lightning-fast digital wallet for everyday payments.
                                With KashBee, managing your money is easier than ever. You can send, receive, and store funds instantly, anytime, anywhere — all from the palm of your hand.
                                </p>
                            </div>

                            <div>
                                <h2 className="text-2xl font-medium">Request a Demo</h2>

                                <div className='flex items-center gap-3 mt-4'>
                                    <Link to={'/'}>
                                        <button className='border cursor-pointer p-2 rounded'><Facebook /></button>
                                    </Link>
                                    <Link to={'/'}>
                                        <button className='border cursor-pointer p-2 rounded'><Instagram /></button>
                                    </Link>
                                    <Link to={'/'}>
                                        <button className='border cursor-pointer p-2 rounded'><Youtube /></button>
                                    </Link>
                                    <Link to={'/'}>
                                        <button className='border cursor-pointer p-2 rounded'><Twitter /></button>
                                    </Link>
                                    <Link to={'/'}>
                                        <button className='border cursor-pointer p-2 rounded'><Linkedin /></button>
                                    </Link>
                                </div>
                            </div>
                        
                        </div>
                    </div>

                    {/* link in footer  */}
                    <div className="py-8 lg:py-16 lg:pe-16">
                        <div className="flex items-center">
                            <img className="h-14" src={logo} alt="" />
                            <p className="text-4xl">
                                <span className="font-bold">KASH</span>
                                <span className="font-thin">BEE</span>
                            </p>
                        </div>

                        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
                            <div>
                                <p className="font-medium ">Services</p>

                                <ul className="mt-6 dark:text-gray-400 space-y-4 text-sm">
                                    <li>
                                        <a href="#" className=" transition hover:opacity-75"> 1on1 Coaching </a>
                                    </li>

                                    <li>
                                        <a href="#" className=" transition hover:opacity-75"> Company Review </a>
                                    </li>

                                    <li>
                                        <a href="#" className=" transition hover:opacity-75"> Accounts Review </a>
                                    </li>

                                    <li>
                                        <a href="#" className=" transition hover:opacity-75"> HR Consulting </a>
                                    </li>

                                    <li>
                                        <a href="#" className=" transition hover:opacity-75"> SEO Optimisation </a>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <p className="font-medium ">Company</p>

                                <ul className="mt-6 dark:text-gray-400 space-y-4 text-sm">
                                    <li>
                                        <a href="#" className="transition hover:opacity-75"> About </a>
                                    </li>

                                    <li>
                                        <a href="#" className=" transition hover:opacity-75"> Meet the Team </a>
                                    </li>

                                    <li>
                                        <a href="#" className=" transition hover:opacity-75"> Accounts Review </a>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <p className="font-medium ">Helpful Links</p>

                                <ul className="mt-6 dark:text-gray-400 space-y-4 text-sm">
                                    <li>
                                        <a href="#" className=" transition hover:opacity-75"> Contact </a>
                                    </li>

                                    <li>
                                        <a href="#" className=" transition hover:opacity-75"> FAQs </a>
                                    </li>

                                    <li>
                                        <a href="#" className=" transition hover:opacity-75"> Live Chat </a>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="mt-8 border-t pt-8">
                            <ul className="flex flex-wrap gap-4 text-xs">
                                <li>
                                <a href="#" className="text-gray-500 transition hover:opacity-75"> Terms & Conditions </a>
                                </li>

                                <li>
                                <a href="#" className="text-gray-500 transition hover:opacity-75"> Privacy Policy </a>
                                </li>

                                <li>
                                <a href="#" className="text-gray-500 transition hover:opacity-75"> Cookies </a>
                                </li>
                            </ul>

                            <p className="mt-8 text-xs text-gray-500">&copy; 2022. Company Name. All rights reserved.</p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;