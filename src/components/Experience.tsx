import React from 'react'

export default function Experience() {
    return (
        <section className='experience' id='experience'>
            <div className="container">

                <span className='flex items-center mb-4'><b className='text-[#4F46E5] font-normal'>01</b><span className='bg-[#DCE0EE] h-[1px] w-[34px] font-normal mx-3'></span><b className='text-[#5B6479] font-normal'>~/Experience</b></span>
                <div className="experience-container flex flex-col border border-[#E8EBF4] p-7 rounded-4xl shadow">

                    <div className='flex flex-col'>
                        <div className='flex flex-col border-b pb-5 mb-5 border-[#c7c7c9]'>
                            <h2 className='font-semibold mb-3 md:mb-4 text-2xl lg:text-3xl'>Senior Front-End Developer & Team Leader</h2>
                            <div className='flex flex-col md:flex-row md:justify-between'>
                                <span className='text-[#4F46E5] font-semibold text-sm'>The Knowledge Academy</span>
                                <span className='text-[#5B6479] text-sm mt-3 md:mt-0'>Fresher → Senior → Team Lead</span>
                            </div>
                        </div>

                        <ul className='flex flex-col lg:flex-row lg:flex-wrap lg:justify-between '>
                            <li className='experience-li flex text-sm mt-4 text-[#5B6479] lg:w-[48%]'>Promoted from fresher to Senior Developer, then Team Leader, on the strength of consistent, high-quality work.</li>
                            <li className='experience-li flex text-sm mt-4 text-[#5B6479] lg:w-[48%]'>Built and maintained 50+ landing pages for marketing and lead-generation campaigns.
                            </li>
                            <li className='experience-li flex text-sm mt-4 text-[#5B6479] lg:w-[48%]'>Delivered and managed 20+ company and training websites end to end.
                            </li>
                            <li className='experience-li flex text-sm mt-4 text-[#5B6479] lg:w-[48%]'>Worked across 5 enterprise portals used by both staff and clients.
                            </li>
                            <li className='experience-li flex text-sm mt-4 text-[#5B6479] lg:w-[48%]'>Led the front-end team, kept work clean and shipped on time.
                            </li>
                            <li className='experience-li flex text-sm mt-4 text-[#5B6479] lg:w-[48%]'>Partnered closely with backend developers to refine the UI and resolve issues fast.
                            </li>
                            <li className='experience-li flex text-sm mt-4 text-[#5B6479] lg:w-[48%]'>Planned team tasks and held timelines across several concurrent projects.
                            </li>
                            <li className='experience-li flex text-sm mt-4 text-[#5B6479] lg:w-[48%]'>Mentored junior developers through structured code reviews.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}
