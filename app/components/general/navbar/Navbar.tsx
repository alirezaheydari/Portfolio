"use client"

import React from "react"
import Logo from "./Logo";
import Link from "next/link";
import LinkButton from "../LinkButton";
import { LuDownload } from "react-icons/lu";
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
  return (
    <nav className="fixed z-50 w-full h-18">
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

              <MobileNav navOpen={navOpen} onClose={() => setNavOpen(false)} />
        </div>
    </nav>
  )
};

export default Navbar;
