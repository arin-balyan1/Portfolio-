export default function Skills() {
    const categories = [
        {
            title: "Languages",
            skills: ["JavaScript", "Python", "C/C++", "Java", "TypeScript"]
        },
        {
            title: "Frontend",
            skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS", "ES6+"]
        },
        {
            title: "Backend",
            skills: ["Node.js", "Express.js", "REST APIs", "Auth/Authz"]
        },
        {
            title: "Databases & Tools",
            skills: ["MongoDB", "PostgreSQL", "Git/GitHub", "VS Code"]
        }
    ];

    return (
        <section id="skills" className="py-24 px-[5%]">
            <div className="max-w-[1200px] mx-auto">
                <h2 className="section-title">Technical Skills</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {categories.map((cat, index) => (
                        <div key={index} className="text-center">
                            <h3 className="text-xl text-[#bd00ff] mb-6 font-semibold">{cat.title}</h3>
                            <div className="flex flex-wrap justify-center gap-4">
                                {cat.skills.map((skill, i) => (
                                    <span key={i} className="px-4 py-2 bg-[#ffffff0d] border border-[#ffffff1a] rounded-lg hover:border-[#bd00ff] hover:bg-[#bd00ff] hover:text-white transition-all duration-300 cursor-default text-[#a0a0a0]">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
