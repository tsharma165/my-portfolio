import React from 'react'

export default function About() {
    return (
        <section id='about'>
            <div className="container">
                <div className="about-container flex flex-col lg:flex-row lg:gap-15">

                    <div className='flex flex-col'>
                        <span className='flex items-center mb-4'><b className='text-[#4F46E5] font-normal'>01</b><span className='bg-[#DCE0EE] h-[1px] w-[34px] font-normal mx-3'></span><b className='text-[#5B6479] font-normal'>~/about</b></span>
                        <h2 className='font-semibold mb-6 text-2xl lg:text-3xl'>I started as a fresher and grew into a Senior Developer and Team Leader by doing steady, dependable work — over <b className='text-[#4F46E5] font-normal'>2.5 years</b> of it.</h2>
                        <p className='leading-8 text-[#5B6479]'>My focus is responsive, accessible interfaces that hold up across browsers and devices. I've shipped 50+ landing pages and 20+ websites, helped run 5 enterprise portals, and now lead a front-end team — coordinating timelines, reviewing code and mentoring juniors so the work stays clean and on time.</p>
                    </div>

                    <div className='flex flex-col border border-[#E8EBF4] shadow p-6 mt-6'>
                        <h3 className='text-[#5B6479] text-base mb-3'>Core Skills</h3>
                        <ul className='flex flex-wrap gap-4'>
                            <li className='border rounded-full text-sm font-medium border-[#DCE0EE] bg-[#FBFBFE] py-2 px-3 hover:border-[#4F46E5] hover:text-[#4F46E5] hover:bg-[#EEF0FE]'>Frontend Development</li>
                            <li className='border rounded-full text-sm font-medium border-[#DCE0EE] bg-[#FBFBFE] py-2 px-3 hover:border-[#4F46E5] hover:text-[#4F46E5] hover:bg-[#EEF0FE]'>Team Leadership</li>
                            <li className='border rounded-full text-sm font-medium border-[#DCE0EE] bg-[#FBFBFE] py-2 px-3 hover:border-[#4F46E5] hover:text-[#4F46E5] hover:bg-[#EEF0FE]'> Project Coordination
                            </li>
                            <li className='border rounded-full text-sm font-medium border-[#DCE0EE] bg-[#FBFBFE] py-2 px-3 hover:border-[#4F46E5] hover:text-[#4F46E5] hover:bg-[#EEF0FE]'> Responsive Web Design
                            </li>
                            <li className='border rounded-full text-sm font-medium border-[#DCE0EE] bg-[#FBFBFE] py-2 px-3 hover:border-[#4F46E5] hover:text-[#4F46E5] hover:bg-[#EEF0FE]'> Enterprise Portals
                            </li>
                            <li className='border rounded-full text-sm font-medium border-[#DCE0EE] bg-[#FBFBFE] py-2 px-3 hover:border-[#4F46E5] hover:text-[#4F46E5] hover:bg-[#EEF0FE]'> Cross-Browser Support
                            </li>
                            <li className='border rounded-full text-sm font-medium border-[#DCE0EE] bg-[#FBFBFE] py-2 px-3 hover:border-[#4F46E5] hover:text-[#4F46E5] hover:bg-[#EEF0FE]'> Landing Pages
                            </li>
                            <li className='border rounded-full text-sm font-medium border-[#DCE0EE] bg-[#FBFBFE] py-2 px-3 hover:border-[#4F46E5] hover:text-[#4F46E5] hover:bg-[#EEF0FE]'>  UI Building
                            </li>
                            <li className='border rounded-full text-sm font-medium border-[#DCE0EE] bg-[#FBFBFE] py-2 px-3 hover:border-[#4F46E5] hover:text-[#4F46E5] hover:bg-[#EEF0FE]'>  Mentoring Juniors
                            </li>
                            <li className='border rounded-full text-sm font-medium border-[#DCE0EE] bg-[#FBFBFE] py-2 px-3 hover:border-[#4F46E5] hover:text-[#4F46E5] hover:bg-[#EEF0FE]'>  Code Reviews
                            </li>
                            <li className='border rounded-full text-sm font-medium border-[#DCE0EE] bg-[#FBFBFE] py-2 px-3 hover:border-[#4F46E5] hover:text-[#4F46E5] hover:bg-[#EEF0FE]'>  Performance Tuning
                            </li>

                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}
