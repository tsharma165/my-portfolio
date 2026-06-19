"use client";
import React, { useState } from 'react';


export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <header className='banner p-6 lg:px-8 lg:fixed lg:w-full lg:top-0'>
            <div className="container">
                <div className="header-container flex flex-col relative">
                    <div className='flex justify-between items-center'>
                        <div className='flex'>
                            <a className='text-white font-bold'><span className='bg-[linear-gradient(135deg,#4F46E5,#7C3AED)]  py-1.5 px-2 rounded mr-4'>TS</span>Tamana Sharma</a>
                        </div>
                        <span onClick={() => setMenuOpen(!menuOpen)} className='menu flex border-white border  size-8 p-1 rounded lg:hidden'><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="text-white size-full">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5" />
                        </svg>
                        </span>

                        {/* {menuOpen && (
                            <ul className='bg-black p-5 absolute w-full top-[45px] right-[-23px] '>
                            <li className='text-white font-medium mb-3'>About</li>
                            <li className='text-white font-medium mb-3'>Experience</li>
                            <li className='text-white font-medium mb-3'>Work</li>
                            <li className='text-white font-medium mb-3'>Skills</li>
                            <li className='text-white font-medium mb-3'>Contact</li>
                        </ul>
                        )} */}

                        <ul className={`bg-black p-5 absolute w-full top-11.25 -right-5.75 transition-all duration-300 ease-in-out lg:static lg:w-auto lg:flex lg:opacity-100 lg:visible lg:translate-y-0 lg:bg-transparent lg:p-0 lg:gap-[48px]
                            ${
                                menuOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-3 invisible"
                            }`}>
                        <li className='text-white font-medium mb-3 lg:mb-0'><a href="#about">About</a></li>
                        <li className='text-white font-medium mb-3 lg:mb-0'><a href="#experience">Experience</a></li>
                        <li className='text-white font-medium mb-3 lg:mb-0'><a href="#work">Work</a></li>
                        <li className='text-white font-medium mb-3 lg:mb-0'><a href="#skill">Skills</a></li>
                        <li className='text-white font-medium mb-3 lg:mb-0'><a href="#contact">Contact</a></li>
                    </ul>
                    <a href="#contact" className='hidden lg:flex text-white border border-[rgba(255,255,255,.28)] text-base py-2 px-4 rounded-full'>Get in Touch</a>
                </div>
            </div>
        </div>
        </header >
    )
}
