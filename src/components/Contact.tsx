"use client";
import React from 'react'



export default function Contact() {
    
const email = "sharmatamana@gmail.com";
    const linkedinUrl = "https://www.linkedin.com/in/tamana-sharma-594730285/";

const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    alert("Email copied!");
};

    return (
        <section className='contact' id='contact'>
            <div className="container">
                <div className="contact-container p-6 lg:p-15 rounded-2xl">
                    <span className='flex items-center mb-4'><b className='text-[#ffffffbd] font-normal'>01</b><span className='bg-[#DCE0EE] h-[1px] w-[34px] font-normal mx-3'></span><b className='text-[#ffffffbd] font-normal'>~/Contact</b></span>
                    <h2 className='text-white text-3xl'>Let's build something <b className='text-[#93C5FD]'> that ships</b>.</h2>
                    <p className='mt-4 text-[#ffffffbd]!'>Open to front-end and team-lead roles. The fastest way to reach me is email.</p>
                    <div className='flex flex-col md:flex-row mt-8'>
                        <a href="mailto:sharmatamana165@gmail.com" className='flex bg-white rounded-full px-4 py-3 w-fit items-center font-medium'>sharmatamana165@gmail.com <span className='ml-3'><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                        </svg>
                        </span>
                        </a>
                        <a onClick={copyEmail} className='text-white md:ml-4 md:mt-0  font-medium border border-[#ffffff4d] py-3 px-5 w-fit rounded-full mt-4 cursor-pointer'>Copy</a>
                    </div>

                    <div className='grid md:grid-cols-3 rounded-2xl border border-[#ffffff24] bg-[#ffffff08] mt-8'>
                        <div className='flex flex-col p-4 hover:bg-[rgba(255,255,255,.08)] cursor-pointer'>
                            <b className='text-[#ffffffbd] mb-2 font-normal'>Phone</b>
                            <a className='text-white font-medium'>9478018516</a>
                        </div>
                        <div className='flex flex-col p-4 hover:bg-[rgba(255,255,255,.08)] cursor-pointer'>
                            <a href={linkedinUrl} target="_blank"  rel="noopener noreferrer" className='text-[#ffffffbd] mb-2 font-normal'>Linkedin</a>
                            <a className='text-white font-medium'>tamana-sharma</a>
                        </div>
                        <div className='flex flex-col p-4 hover:bg-[rgba(255,255,255,.08)]'>
                            <b className='text-[#ffffffbd] mb-2 font-normal'>Location</b>
                            <a className='text-white font-medium'>Jalandhar,punjab</a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
