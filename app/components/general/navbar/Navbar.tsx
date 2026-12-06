"use client"

import React, { useEffect } from "react"
import Logo from "./Logo";
import Link from "next/link";
import LinkButton from "../LinkButton";
import { LuDownload, LuMenu, LuX } from "react-icons/lu";
import MobileNav from "./MobileNav";


export const navLinks = [
    {url: '#home', label:"Home"},
    {url: '#services', label:"Services"},
    {url: '#resume', label:"Resume"},
    {url: '#projects', label:"Projects"},
    {url: '#testimonials', label:"Testimonials"},
    {url: '#contact', label:"Contact"}
]



const Navbar: React.FC = () => {
    const [navOpen, setNavOpen] = React.useState(false);
    const [navBackground, setNavBackground] = React.useState(false);

    useEffect(() => {
        const navHandler = () => {
            if (window.scrollY > 90) {
                setNavBackground(true);
            } else {
                setNavBackground(false);
            }
        };

        window.addEventListener('scroll', navHandler);
        return () => {
            window.removeEventListener('scroll', navHandler);
        };
    }, []);

  return (
      <nav className={`fixed z-50 w-full h-18 transition-all duration-300${ navBackground ? ' bg-slate-900 shadow-md' : '' } `}>
        <div className="flex items-center h-full justify-between w-[90%] mx-auto">
              <Logo />  


              <ul className="hidden lg:flex space-x-10">
                  {navLinks.map((link, index) => (
                          <li key={link.url} >
                              <Link className="text-gray-200 hover:text-cyan-300 font-medium transition-colors duration-300" href={link.url}>
                                  {link.label}
                              </Link>
                          </li>))
                  }
              </ul>


              
                <div className="hidden lg:block " >
                    <LinkButton
                        href="/document/resume.pdf"
                        text="Download CV"
                        download
                        iconPosition="left"
                        icon={LuDownload}
                        />
                </div>
                <button className="w-8 h-8 cursor-pointer text-white z-100 lg:hidden" onClick={() => setNavOpen(!navOpen)}>
                { navOpen ? <LuX size={30} /> : <LuMenu size={30} /> }
              </button>
              
              <MobileNav navOpen={navOpen} onClose={() => setNavOpen(false)} />
        </div>
    </nav>
  )
};

export default Navbar;
