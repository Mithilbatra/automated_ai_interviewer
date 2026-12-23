"use client";
import React, { useState } from "react";
import Image from "next/image";
import { UserButton } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import { ModeToggle } from "@/components/ModeToggle";
import Link from "next/link";
const Header = ({ logo }) => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = ()=>{
    setIsOpen(!isOpen)
  }

  const path = usePathname();

  return (
    <div className=" bg-secondary shadow-sm ">
      <div className="w-[80%] m-auto flex gap-4 items-center justify-between">
        <Link className="hidden md:block"  href="/dashboard">
          <Image className="dark:invert" src={logo} width={80} height={80} alt="logo" />
        </Link>
        <ul className="hidden md:flex gap-6">
          <Link href="/dashboard">
            <li
              className={`hover:text-foreground hover:font-bold transition-all cursor-pointer ${
                path == "/dashboard" && "text-foreground font-bold"
              }`}
            >
              Dashboard
            </li>
          </Link>
          <Link href="/dashboard/question">
          <li
            className={`hover:text-foreground hover:font-bold transition-all cursor-pointer ${
              path == "/dashboard/question" && "text-foreground font-bold"
            }`}
          >
            Questions
          </li>
          </Link>

          <Link href="/dashboard/howit">
            <li
              className={`hover:text-foreground hover:font-bold transition-all cursor-pointer ${
                path == "/dashboard/howit" && "text-foreground font-bold"
              }`}
            >
              How it works?
            </li>
          </Link>
        </ul>
        <div className="md:hidden">
          <button onClick={toggleMenu} className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500">
            <span className="sr-only">Open main menu</span>
            {isOpen ? (
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>
        <div className="flex gap-10" >
          <ModeToggle  />
          <UserButton />
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden">
          <div className="px-5">
          <ul className="px-2 pt-2 pb-3 space-y-1 sm:px-3" >
          <Link href="/dashboard">
            <li
              className={`hover:text-foreground hover:font-bold transition-all cursor-pointer ${
                path == "/dashboard" && "text-foreground font-bold"
              }`}
            >
              Dashboard
            </li>
          </Link>
          <Link href="/dashboard/question">
          <li
            className={`hover:text-foreground hover:font-bold transition-all cursor-pointer ${
              path == "/dashboard/question" && "text-foreground font-bold"
            }`}
          >
            Questions
          </li>
          </Link>
          <Link href="/dashboard/howit">
            <li
              className={`hover:text-foreground hover:font-bold transition-all cursor-pointer ${
                path == "/dashboard/howit" && "text-foreground font-bold"
              }`}
            >
              How it works?
            </li>
          </Link>
          </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
