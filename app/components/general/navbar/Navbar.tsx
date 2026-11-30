import React from "react"

const Navbar: React.FC = () => {
  return (
    <nav className="fixed z-50 w-full h-18">
        <div className="flex items-center h-full justify-between w-[90%] mx-auto">
              <Logo />  
        </div>
    </nav>
  )
};

export default Navbar;
