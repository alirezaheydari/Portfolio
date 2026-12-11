import Link from "next/link";
import { navLinks } from "./Navbar";
import LinkButton from "../LinkButton";
import { LuDownload } from "react-icons/lu";

interface MobileNavProps {
  navOpen: boolean;
  onClose: () => void;
}


export default function MobileNav({ navOpen, onClose}: MobileNavProps) {

  const showMobileNav = navOpen ? 'translate-x-0' : 'translate-x-full';

  return (
    <>
        {/* insetbackground */}
        <div className={`fixed inset-0 transform right-0 z-50 bg-black bg-opacity-30 transition-all w-full h-screen duration-500  lg:hidden ${showMobileNav}`} onClick={onClose}></div>
          {/* navlinks */}
          <ul className={`fixed flex items-cneter justify-center text-white flex-col h-full transform transition-all duration-500 delay-300 w-[80%] sm:w-[60%] bg-slate-800 space-y-1 z-80 right-0 top-0 lg:hidden ${showMobileNav}`} >
              {navLinks.map((link: { url: string; label: string }) => {
                  return (
                      <li key={link.url}>
                      <Link
                        onClick={onClose}
                        className="flex justify-center items-center text-xl font-medium text-white py-4 px-6 rounded-lg hover:bg-slate-700/50 hover:text-cyan-300 transition-all duration-300 border-b border-slate-700/30 "
                        href={link.url}>
                              {link.label}
                          </Link>
                      </li>
                );
              })}
        
        <LinkButton
          href="/document/resume.pdf"
          text="Download CV"
          download
          iconPosition="left"
          icon={LuDownload}
          />
        </ul>
      
    </>
  )
}
