import React from "react";
import { project } from "../data/project";

export default function Projects() {
    return (
        <section className="project">
            <div className="container">
                <div className="project-container flex flex-col">
                    <h2 className="font-semibold mb-6 text-2xl lg:text-3xl">
                        Live sites & landing pages
                    </h2>

                    <p>
                        A selection of production sites and high-converting landing pages —
                        all live. Tap any to open.
                    </p>

                    <div className="grid md:grid-cols-2 mt-8 border border-[#E8EBFF] rounded-2xl shadow overflow-hidden">
                        {project.map(([title, url, domain], index) => (
                            <a
                                key={index}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`project-item flex justify-between items-center p-4 border-b border-[#E8EBFF] ${index % 2 === 0 ? "md:border-r" : ""
                                    }`}
                            >
                                <div className="flex flex-col">
                                    <h3 className="project-li font-semibold text-base mb-2">
                                        {title}
                                    </h3>
                                    <p className="text-sm md:pl-7">{domain}</p>
                                </div>

                                <span className="flex">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="currentColor"
                                        className="size-5 text-[#4F46E5]"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
                                        />
                                    </svg>
                                </span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}