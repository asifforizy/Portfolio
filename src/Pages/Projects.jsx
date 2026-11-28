
import React, { useState, useRef } from "react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa"; 
const projects = [
    
    {
        id: 1,
        title: "Accesspath — Advanced Urban Accessibility & Mobility Platform",
        category: "Personal · Next.js/Express.js/PostgreSQL",
        year: "2026",
        image: "https://i.ibb.co.com/XwFLQ64/Gemini-Generated-Image-rdq9awrdq9awrdq9.jpg",
        liveLink: "https://accesspath-frontend.vercel.app/", 
        githubLink: "https://github.com/asifforizy/AccessPATH",
    },
    {
        id: 2,
        title: "MiniCoders — AI-powered coding for little geniuses",
        category: "Personal · Next.js/Express.js/PostgreSQL",
        year: "2026",
        image: "https://i.ibb.co.com/KpfYZT2t/Gemini-Generated-Image-elsyn3elsyn3elsy.jpg",
        liveLink: "https://mini-coders-client.vercel.app/", 
        githubLink: "https://github.com/asifforizy/MiniCoders",
    },

    {
        id: 3,
        title: "RentNest — Rent property with ease",
        category: "Fullstack · Express.js/Next.js",
        year: "2026",
        image: "https://i.ibb.co/BVm5mXgm/Screenshot-2026-08-07-105531.png",
        liveLink: "https://rentnest-frontend-xi.vercel.app/",
        githubLink: "https://github.com/asifforizy/RentNest-Frontend", 
    },
    {
        id: 4,
        title: "Wanderly — Travel Destination Explorer",
        category: "Wanderly — Travel Destination Explorer",
        year: "2026",
        image: "https://i.ibb.co/TMcPxFWc/Wanderly-Travel-Website-Device-Mockup.png",
        liveLink: "https://wanderly-client-gules.vercel.app/", 
        githubLink: "https://github.com/asifforizy/Wanderly", 
    },

];

const Projects = () => {
    const [activeProject, setActiveProject] = useState(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const containerRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    return (
        <section
            id="projects"
            className="relative py-28 lg:py-36 bg-transparent text-white"
        >
            <div className="w-11/12 lg:w-9/12 mx-auto">

                {/* Header */}
                <div className="flex flex-col items-center text-center mb-16 lg:mb-20">
                    <p className="text-gray-400/80 text-sm font-mono tracking-widest mb-3 uppercase">
                        My Work
                    </p>

                    <h2 className="text-3xl lg:text-5xl font-bold leading-tight tracking-tight">
                        Selected <span className="text-white/40">Projects</span>
                    </h2>

                    <p className="mt-4 text-gray-400 max-w-lg">
                        A few things I've built. Hover a project to preview it.
                    </p>
                </div>

                {/* Project List */}
                <div
                    ref={containerRef}
                    onMouseMove={handleMouseMove}
                    className="relative border-t border-white/10"
                >
                    {projects.map((project) => (
                        <div 
                            key={project.id}
                            onMouseEnter={() => setActiveProject(project.id)}
                            onMouseLeave={() => setActiveProject(null)}
                            className="
                                group
                                relative
                                flex items-center justify-between
                                gap-4
                                py-8 lg:py-10
                                border-b border-white/10
                                transition-colors duration-300
                                hover:border-white/20
                            "
                        >
                            {/* Index */}
                            <span className="hidden sm:block text-sm font-mono text-gray-600 w-12 shrink-0 transition-colors duration-300 group-hover:text-sky-400">
                                {String(project.id).padStart(2, "0")}
                            </span>

                            {/* Title */}
                            <div className="flex-1 min-w-0">
                                <h3
                                    className="
                                        text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight
                                        text-white/70
                                        transition-all duration-300
                                        group-hover:text-white
                                        group-hover:translate-x-3
                                        truncate
                                    "
                                >
                                    {project.title}
                                </h3>
                                <p className="mt-1.5 text-sm text-gray-500 transition-colors duration-300 group-hover:text-gray-300">
                                    {project.category}
                                </p>
                            </div>

                          
                            <div className="flex items-center gap-3 sm:gap-6 shrink-0">
                                <span className="hidden sm:block text-sm text-gray-600 font-mono transition-colors duration-300 group-hover:text-gray-300">
                                    {project.year}
                                </span>

                                {project.liveLink && ( 
                                    <a
                                        href={project.liveLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`View ${project.title} live`}
                                        className="
                                            flex items-center gap-2
                                            px-3 py-2 sm:px-4 sm:py-3
                                            rounded-full
                                            border border-white/10
                                            bg-white/[0.04]
                                            text-gray-400
                                            text-sm
                                            transition-all duration-300
                                            hover:border-sky-400/50
                                            hover:bg-sky-400/10
                                            hover:text-sky-400
                                        "
                                    >
                                        <FaExternalLinkAlt size={13} />
                                        <span className="hidden sm:inline">Live</span>
                                    </a>
                                )}

                                {project.githubLink && ( // 🔴 CHANGED: Show GitHub link only when available
                                    <a
                                        href={project.githubLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`View ${project.title} GitHub repository`}
                                        className="
                                            flex items-center gap-2
                                            px-3 py-2 sm:px-4 sm:py-3
                                            rounded-full
                                            border border-white/10
                                            bg-white/[0.04]
                                            text-gray-400
                                            text-sm
                                            transition-all duration-300
                                            hover:border-sky-400/50
                                            hover:bg-sky-400/10
                                            hover:text-sky-400
                                        "
                                    >
                                        <FaGithub size={15} />
                                        <span className="hidden sm:inline">GitHub</span>
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}

                    {/* Floating glass image preview — follows cursor */}
                    <div
                        className="
                            hidden lg:block
                            pointer-events-none
                            absolute
                            w-[320px] h-[220px]
                            rounded-2xl
                            border border-white/15
                            bg-white/[0.06]
                            backdrop-blur-xl
                            overflow-hidden
                            shadow-2xl
                            transition-opacity duration-300
                            z-20
                            p-2
                        "
                        style={{
                            left: mousePos.x + 40,
                            top: mousePos.y - 110,
                            opacity: activeProject ? 1 : 0,
                        }}
                    >
                        {projects.map((project) => (
                            <img
                                key={project.id}
                                src={project.image}
                                alt={project.title}
                                className={`
                                    absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)]
                                    object-cover rounded-xl
                                    transition-opacity duration-300
                                    ${activeProject === project.id ? "opacity-100" : "opacity-0"}
                                `}
                            />
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Projects;
