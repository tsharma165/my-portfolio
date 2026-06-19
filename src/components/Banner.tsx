"use client";
import React from 'react'

export default function Banner() {

    const email = "sharmatamana@gmail.com";
    const linkedinUrl = "https://www.linkedin.com/in/tamana-sharma-594730285/";

    const copyEmail = async () => {
        await navigator.clipboard.writeText(email);
        alert("Email copied!");
    };

    const scrollToWork = () => {
        document.getElementById("work")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    return (
        <section className='banner py-20! lg:pt-40!'>
            <div className="container">
                <div className="banner-container flex flex-col">
                    <span className='banner-badge flex text-white bg-[rgba(255,255,255,.05)] border border-[#ffffff29] rounded-full p-2 text-sm w-fit'>Open to Work, Punjab, India</span>
                    <h1 className='text-white text-4xl my-8 lg:text-[70px] font-bold'>Tamana Sharma</h1>
                    <p className='text-white! leading-8'>Senior Front-End Developer  Team Leader. I build fast, responsive websites, web apps and enterprise portals with <b>Next.js, React, TypeScript</b> and <b>Tailwind CSS</b> — and I lead the front-end team that ships them.</p>

                    <div className='flex flex-col md:flex-row mt-7'>
                        <div className='flex'>
                            <button onClick={scrollToWork} className='flex bg-white mr-4 py-3 px-4 rounded-full text-sm'>View my Work  <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 text-black ml-3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                            </svg>
                            </span>
                            </button>
                            <button onClick={copyEmail} className='flex text-white p-4 text-sm py-3 px-6 rounded-full border border-[rgba(255,255,255,.3)'>Copy Email</button>

                        </div>

                        <a href={linkedinUrl} target="_blank"  rel="noopener noreferrer" className='flex text-white items-center mt-7  md:mt-0 md:ml-4 underline'>Linkedin <span className='ml-2'><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-3 text-white">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                            </svg>
                            </span></a>

                    </div>



                    <div className='flex flex-wrap bg-[rgba(255,255,255,.12)] rounded-4xl p-8 justify-between mt-15 border border-[rgba(255,255,255,.14)]'>

                        <div className='flex flex-col w-[48%] md:w-auto'>
                            <b className='text-white text-[32px] lg:text-[45px]'>2.5+</b>
                            <p className='text-[#ffffff9e]! mt-1 text-[12px]'>Years of Experience</p>
                        </div>


                        <div className='flex flex-col w-[48%] md:w-auto'>
                            <b className='text-white text-[32px] lg:text-[45px]'>50+</b>
                            <p className='text-[#ffffff9e]! mt-1 text-[12px]'>Landing Pages</p>
                        </div>



                        <div className='flex flex-col w-[48%] md:w-auto mt-5 md:mt-0'>
                            <b className='text-white text-[32px] lg:text-[45px]'>20+</b>
                            <p className='text-[#ffffff9e]! mt-1 text-[12px]'>Websites</p>
                        </div>


                        <div className='flex flex-col w-[48%] md:w-auto mt-5 md:mt-0'>
                            <b className='text-white text-[32px] lg:text-[45px]'>5+</b>
                            <p className='text-[#ffffff9e]! mt-1 text-[12px]'>Enterprise Portals</p>
                        </div>


                    </div>
                </div>
            </div>
        </section>
    )
}
