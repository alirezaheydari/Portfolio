import Link from "next/link";
import React from "react"
import { LuCodeXml } from "react-icons/lu";

const Logo: React.FC = () => {
  return (
    <Link href="/">
          <div className="w-10 h-10 bg-gray-200 ">
              <LuCodeXml />
          </div>
    </Link>
  )
};

export default Logo;
