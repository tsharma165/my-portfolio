import React from 'react'

export default function Work() {
    return (
        <section id="work">
            <div className="container">
                <div className="work-container">
                    <span className='flex items-center mb-4'><b className='text-[#4F46E5] font-normal'>01</b><span className='bg-[#DCE0EE] h-[1px] w-[34px] font-normal mx-3'></span><b className='text-[#5B6479] font-normal'>~/Work</b></span>
                    <h2 className='font-semibold mb-3 md:mb-4 text-2xl lg:text-3xl'>Portals & platforms</h2>
                    <p>The larger products I built and maintained.</p>

                    <div className='flex flex-col mt-8 gap-8 lg:flex-row lg:flex-wrap'>
                        <div className='flex flex-col border border-[#E8EBF4] p-7 rounded-2xl hover:shadow-2xl  lg:w-[31%] hover:border-[#4F46E5] hover:text-[#4F46E5]'>
                            <div className='flex justify-between mb-3 items-center'>
                                <span className='text-[#4F46E5] font-medium bg-[#EEF0FE] rounded-3xl px-4 py-2 flex w-fit'>Enterprise Portal</span>
                                <span className='flex'><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5 text-[#4F46E5]">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                                </svg>
                                </span>
                            </div>
                            <h3 className='my-3 font-semibold text-[18px]'>MyTKA Portal</h3>
                            <p className='mb-4'>Built and maintained with TypeScript and Tailwind CSS — clean, responsive, role-aware UI.</p>
                            <a href="https://myportal.theknowledgeacademy.com" target='_blank' className='text-[#8A93A6] mt-auto hover:text-[#4F46E5]'>myportal.theknowledgeacademy.com</a>
                        </div>
                        <div className='flex flex-col border border-[#E8EBF4] p-7 rounded-2xl hover:shadow-2xl lg:w-[31%] hover:border-[#4F46E5] hover:text-[#4F46E5]'>
                            <div className='flex justify-between mb-3 items-center'>
                                <span className='text-[#4F46E5] font-medium bg-[#EEF0FE] rounded-3xl px-4 py-2 flex w-fit'>Platforms Rebuild</span>
                                <span className='flex'><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5 text-[#4F46E5]">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                                </svg>
                                </span>
                            </div>
                            <h3 className='my-3 font-semibold text-[18px]'>TKA-New Platform</h3>
                            <p className='mb-4'>Helped build the new website in Next.js with reusable, scalable components.</p>
                            <a href="https://www.theknowledgeacademy.com" target='_blank' className='text-[#8A93A6] mt-auto  hover:text-[#4F46E5]'>www.theknowledgeacademy.com</a>
                        </div>
                        <div className='flex flex-col border border-[#E8EBF4] p-7 rounded-2xl hover:shadow-2xl lg:w-[31%] hover:border-[#4F46E5] hover:text-[#4F46E5]'>
                            <div className='flex justify-between mb-3 items-center'>
                                <span className='text-[#4F46E5] font-medium bg-[#EEF0FE] rounded-3xl px-4 py-2 flex w-fit'>Maintenance & Pref</span>
                                <span className='flex'><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5 text-[#4F46E5]">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                                </svg>
                                </span>
                            </div>
                            <h3 className='my-3 font-semibold text-[18px]'>TKA — Legacy Platform</h3>
                            <p className='mb-4'>Maintained the existing site, fixed issues and tuned it to run faster and smoother.</p>
                            <a href="https://www.theknowledgeacademy.com" target='_blank' className='text-[#8A93A6] mt-auto hover:text-[#4F46E5]'>www.theknowledgeacademy.com</a>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}
