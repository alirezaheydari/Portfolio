"use client"

import { useEffect, useState } from "react"
import { FaArrowUp } from "react-icons/fa";


export default function ScrollToTopButton() {

    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            setShowButton(window.scrollY > 300);
        }
    })

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }

    return (
    <>
      { showButton && (
                <button
                    onClick={scrollToTop}
                    className="w-12 h-12 bg-slate-800 cursor-pointer text-white rounded-full grid place-items-center fixed botton-4 right-4 " >
            <FaArrowUp />
        </button>
            )}
    </>
  );
}
