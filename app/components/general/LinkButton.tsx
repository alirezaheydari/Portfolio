import Link from "next/link";
import React from "react"
import { IconType } from "react-icons";


interface LinkButtonProps {
    href: string,
    text: string,
    icon?: IconType,
    iconPosition?: "left" | "right",
    rounded?: boolean,
    download?: boolean,
  animation?: boolean,
  aosType?: string,
  aosDelay?: number
}




const LinkButton: React.FC<LinkButtonProps> = ({ href, text, icon: Icon, iconPosition = "left", rounded = false, download = false, animation = false, aosType = "fade-up", aosDelay = 0 }) => {
  return (
    <Link
      {...(animation && {
        "data-aos": aosType,
        "data-aos-delay": aosDelay
      })
      
      }
          href={href}
      className={`px-8 py-3 bg-linear-to-r from-blue-900 to-purple-800 hover:from-blue-800 hover:to-purple-700 
            text-white hover:scale-[1.02] active:scale-[0.98] inline-flex items-center justify-center gap-2 font-medium
            transition-colors duration-300 ${rounded ? "rounded-full" : "rounded-lg"}`}
          download={download ?? false}>
      {Icon && iconPosition === "left" && <Icon className="w-5 h-5" />}
      {text}
      {Icon && iconPosition === "right" && <Icon className="w-5 h-5" />}
    </Link>
  )
};

export default LinkButton;
