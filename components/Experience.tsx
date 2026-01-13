export default function Experience() {
    const jobs = [
        {
            role: "Full Stack Intern",
            company: "BridgeBound Academics Pvt. Ltd.",
            type: "Remote",
            date: "Oct 2025 – Ongoing",
            points: [
                "Developed responsive frontend components and optimized backend APIs to improve user experience, performance, and scalability of the platform.",
                "Implemented secure authentication and authorization using AWS Cognito, integrating user pools, JWT-based access control, and role-based permissions to protect application resources.",
                "Collaborated with cross-functional teams to integrate features, resolve issues, and maintain platform stability following best development practices."
            ]
        },
        {
            role: "Full Stack Developer Intern",
            company: "Vishwa Vijeta Times",
            type: "Remote",
            date: "May 2025 – July 2025",
            points: [
                "Built scalable RESTful APIs using Node.js and Express.js and implemented secure authentication to support reliable content delivery.",
                "Worked with frontend and backend teams to integrate APIs seamlessly, ensuring consistent and efficient end-user experiences."
            ]
        }
    ];

    return (
        <section id="experience" className="py-24 px-[5%]">
            <div className="max-w-[800px] mx-auto">
                <h2 className="section-title">Experience</h2>
                <div className="relative pl-[20px] md:pl-[50px] border-l-2 border-[#ffffff1a]">
                    {jobs.map((job, index) => (
                        <div key={index} className="mb-12 relative pl-8 fade-in-section">
                            {/* Dot */}
                            <div className="absolute left-[-29px] md:left-[-59px] top-[5px] w-4 h-4 bg-[#00f2ff] rounded-full shadow-[0_0_10px_#00f2ff]"></div>

                            {/* Date */}
                            <span className="hidden md:block absolute left-[-180px] top-[3px] text-right w-[100px] text-sm text-[#a0a0a0]">
                                {job.date}
                            </span>

                            {/* Mobile Date */}
                            <span className="md:hidden block text-sm text-[#00f2ff] mb-2">{job.date}</span>

                            <div className="glass p-8 hover:bg-[#ffffff0d] transition-colors duration-300">
                                <h3 className="text-2xl font-semibold mb-2">{job.role}</h3>
                                <h4 className="text-[#bd00ff] mb-4 font-medium">{job.company} | {job.type}</h4>
                                <ul className="list-disc list-inside text-[#a0a0a0] leading-relaxed">
                                    {job.points.map((point, i) => (
                                        <li key={i} className="mb-2">{point}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
