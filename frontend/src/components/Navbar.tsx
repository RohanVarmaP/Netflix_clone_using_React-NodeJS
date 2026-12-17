import React from "react";
import {Search} from "lucide-react";
import Netflix_logo_large from "../assets/Netflix_logo_large.jpg";
import Netflix_logo_small from "../assets/Netflix_logo_small.jpg";
import {Link} from 'react-router';

const Navbar = ()=>{
    return(
        <nav className="bg-black text-gray-200 flex justify-between items-center p-4 h-20 text-sm md:text-[15px] font-medium text-nowrap">
            <Link to="/">
                <img
                    src={Netflix_logo_large}
                    className="hidden md:block w-24 cursor-pointer brightness-125"
                    alt="Netflix Logo"
                />
                <img
                    src={Netflix_logo_small}
                    className="block md:hidden w-10 cursor-pointer brightness-125"
                    alt="Netflix Mobile Logo"
                />
            </Link>

            <ul className="hidden xl:flex space-x-6">
                <li className="cursor-pointer hover:text-[#e50914]">Home</li>
                <li className="cursor-pointer hover:text-[#e50914]">Tv shows</li>
                <li className="cursor-pointer hover:text-[#e50914]">movies</li>
                <li className="cursor-pointer hover:text-[#e50914]">Sports</li>
                <li className="cursor-pointer hover:text-[#e50914]">Games</li>
                <li className="cursor-pointer hover:text-[#e50914]">New & Popular</li>
                <li className="cursor-pointer hover:text-[#e50914]">Upcoming</li>
            </ul>

            <div className="flex items-center space-x-4 relative">
                <div className="relative hidden md:inline-flex">
                    <input className="bg-[#333333] px-4 py-2 rounded-full min-w-72 pr-10 outline-none" type="text" placeholder="Search" />
                    <Search className="absolute top-2 right-4 w-5 h-5" />
                </div>
                <button className="bg-[#e50914] px-5 py-2 text-white cursor-pointer">Get Ai Recomendation</button>
                <Link to="/signin"><button className="border border-[#333333] py-2 px-5 cursor-pointer">Sign in</button></Link>
            </div>
        </nav>
    );
}

export default Navbar;