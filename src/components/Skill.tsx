import React from 'react'

export default function Skill() {
    return (
        <section className='skill' id='skill'>
            <div className="container">
                <div className="skill-container">
                    <span className='flex items-center mb-4'><b className='text-[#4F46E5] font-normal'>01</b><span className='bg-[#DCE0EE] h-[1px] w-[34px] font-normal mx-3'></span><b className='text-[#5B6479] font-normal'>~/Skills</b></span>
                    <div className='flex flex-col lg:flex-row lg:justify-between'>
                        <div className='flex flex-col lg:w-[35%]'>
                            <h2 className='font-semibold mb-3 md:mb-4 text-2xl lg:text-3xl'>The stack I build with</h2>
                            <p>Comfortable across the front end — from semantic markup and responsive layouts to component architecture, cross-browser support and performance tuning.</p>
                        </div>
                        <div className='grid md:grid-cols-2 border border-[#E8EBF4] shadow rounded-2xl mt-8 lg:mt-0 lg:w-[58%]'>
                            <div className='flex flex-col border-b border-r border-[#E8EBF4] p-5'>
                                <span className='text-[#4F46E5] font-normal'>Languages</span>
                                <ul className='mt-5'>
                                    <li className='skill-li flex '>HTML5</li>
                                    <li className='skill-li flex mt-3'>CSS3</li>
                                    <li className='skill-li flex mt-3'>JavaScript</li>
                                    <li className='skill-li flex mt-3'>TypeScript</li>
                                </ul>
                            </div>

                            <div className='flex flex-col border-b border-[#E8EBF4] p-5'>
                                <span className='text-[#4F46E5] font-normal'>Frameworks</span>
                                <ul className='mt-5'>
                                    <li className='skill-li flex '>NextJS</li>
                                    <li className='skill-li flex mt-3'>ReactJS</li>
                                    <li className='skill-li flex mt-3'>JQuery</li>
                                </ul>
                            </div>

                            <div className='flex flex-col border-b border-r border-[#E8EBF4] p-5'>
                                <span className='text-[#4F46E5] font-normal'>Styling</span>
                                <ul className='mt-5'>
                                    <li className='skill-li flex '>Tailwind CSS</li>
                                    <li className='skill-li flex mt-3'>Bootstrap</li>
                                    <li className='skill-li flex mt-3'>CSS</li>
                                    <li className='skill-li flex mt-3'>LESS</li>
                                </ul>
                            </div>

                            <div className='flex flex-col border-b border-[#E8EBF4] p-5'>
                                <span className='text-[#4F46E5] font-normal'>Tools</span>
                                <ul className='mt-5'>
                                    <li className='skill-li flex '>Git</li>
                                    <li className='skill-li flex mt-3'>GitHub</li>
                                    <li className='skill-li flex mt-3'>VS Code</li>
                                    <li className='skill-li flex mt-3'>Figma</li>
                                </ul>
                            </div>

                        </div>
                    </div>

                    <div className='flex flex-col md:flex-row md:justify-between mt-5'>

                            <div className='flex flex-col mt-8 md:w-[48%]'>
                                <p className='text-sm font-bold '>Education</p>
                                <div className='flex flex-col border border-[#E8EBF4] shadow rounded-2xl p-6 mt-6 lg:min-h-[158]'>
                                    <div className='flex flex-col lg:flex-row lg:justify-between'>
                                        <h4 className='text-base font-medium'>Master of Business Administration (MBA)</h4>
                                        <span className='text-[#8A93A6] text-xs'>Jul 2024 – Present</span>
                                    </div>
                                    <b className='font-normal text-[#4F46E5] text-sm mt-3'>Lovely Professional University</b>
                                    <p className='text-sm mt-3'>Information Technology & Human Resource</p>
                                </div>
                                <div className='flex flex-col border border-[#E8EBF4] shadow rounded-2xl p-6 mt-6 lg:min-h-[158]'>
                                    <div className='flex flex-col lg:flex-row lg:justify-between'>
                                        <h4 className='text-base font-medium'>Bachelor of Computer Applications (BCA)</h4>
                                        <span className='text-[#8A93A6] text-xs'>Aug 2021 – May 2024</span>
                                    </div>
                                    <b className='font-normal text-[#4F46E5] text-sm mt-3'>DAV University, Jalandhar</b>
                                    <p className='text-sm mt-3'>Computer Applications</p>
                                </div>
                            </div>

                            <div className='flex flex-col mt-8 md:w-[48%]'>
                                <p className='text-sm font-bold '>Certifications</p>
                                <div className='flex flex-col border border-[#E8EBF4] shadow rounded-2xl p-6 mt-6 lg:min-h-[158]'>
                                    <div className='flex flex-col lg:flex-row lg:justify-between'>
                                        <h4 className='text-base font-medium lg:w-[calc(100%-100px)]'>The Ultimate React Course 2025: React, Next.js, Redux & More</h4>
                                        <span className='text-[#8A93A6] text-xs'>Dec 2025</span>
                                    </div>
                                    <b className='font-normal text-[#4F46E5] text-sm mt-3'>Udemy · 84 Hours</b>
                                </div>
                                <div className='flex flex-col border border-[#E8EBF4] shadow rounded-2xl p-6 mt-6  lg:min-h-[158]'>
                                    <div className='flex flex-col lg:flex-row lg:justify-between'>
                                        <h4 className='text-base font-medium'>The Complete Full-Stack Web Development Bootcamp</h4>
                                        <span className='text-[#8A93A6] text-xs'>Dec 2025</span>
                                    </div>
                                    <b className='font-normal text-[#4F46E5] text-sm mt-3'>Udemy · 62 Hours</b>
                                </div>
                            </div>

                    </div>

                </div>
            </div>
        </section>
    )
}
