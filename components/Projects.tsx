import Link from 'next/link';

export default function Projects() {
    const projects = [
        {
            title: "Internshala Automation Tool",
            tech: ["Node.js", "Puppeteer", "Electron.js", "MongoDB", "Gemini AI"],
            desc: "Cross-platform desktop app automating internship applications. Features AI-generated answers, resume upload, and stealth automation, reducing manual effort by 90%.",
            github: "#",
            link: "#",
            icon: "fa-robot"
        },
        {
            title: "DSA Search Engine",
            tech: ["Node.js", "TF-IDF", "Puppeteer", "Render"],
            desc: "Search engine for 2905 LeetCode problems using TF-IDF and Cosine Similarity. Scraped data with Puppeteer and deployed for real-world usability.",
            github: "#",
            link: "https://search-engine-for-data-structure-an.vercel.app/",
            icon: "fa-search"
        },
        {
            title: "Prashikshan - SSB Preparation",
            tech: ["React.js", "Node.js", "MongoDB", "Express.js", "TailwindCSS"],
            desc: "Responsive web app for SSB preparation featuring realistic test environments (OIR, PPDT, TAT, etc.), real-time timers, image prompts, and mobile-first UI.",
            github: "https://github.com/arin-balyan1/Prasikshan",
            link: "https://prasikshan.vercel.app/",
            icon: "fa-book-open"
        }
    ];

    return (
        <section id="projects" className="py-24 px-[5%]">
            <div className="max-w-[1200px] mx-auto">
                <h2 className="section-title">Projects</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div key={index} className="glass p-8 hover:-translate-y-2 hover:border-[#00f2ff] transition-all duration-300 relative group overflow-hidden">
                            <div className="flex justify-between items-center mb-6">
                                <i className={`fas ${project.icon} text-3xl text-[#00f2ff]`}></i>
                                <div className="flex gap-4">
                                    {project.link !== "#" && (
                                        <Link href={project.link} target="_blank" className="text-[#a0a0a0] hover:text-white text-lg">
                                            <i className="fas fa-external-link-alt"></i>
                                        </Link>
                                    )}
                                    <Link href={project.github} target="_blank" className="text-[#a0a0a0] hover:text-white text-xl">
                                        <i className="fab fa-github"></i>
                                    </Link>
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tech.map((t, i) => (
                                    <span key={i} className="text-xs px-3 py-1 bg-[#00f2ff1a] text-[#00f2ff] rounded-full border border-[#00f2ff33]">
                                        {t}
                                    </span>
                                ))}
                            </div>
                            <p className="text-[#a0a0a0] text-sm leading-relaxed mb-4">
                                {project.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
