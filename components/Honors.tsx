export default function Honors() {
    const honors = [
        {
            title: "ICPC Regionals 2025",
            desc: "Qualified and competed, representing IIIT Manipur.",
            icon: "fa-trophy"
        },
        {
            title: "NPTEL Certification",
            desc: "The Joy of Computing Using Python (94/100).",
            icon: "fa-certificate"
        },
        {
            title: "Ahouba 2.0",
            desc: "Secured 3rd place in competitive programming.",
            icon: "fa-medal"
        }
    ];

    return (
        <section id="honors" className="py-24 px-[5%]">
            <div className="max-w-[1200px] mx-auto">
                <h2 className="section-title">Honors & Achievements</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {honors.map((honor, index) => (
                        <div key={index} className="glass p-8 flex gap-6 items-start hover:-translate-y-2 transition-transform duration-300 group">
                            <i className={`fas ${honor.icon} text-3xl text-[#ffd700] group-hover:scale-110 transition-transform`}></i>
                            <div>
                                <h4 className="text-xl font-bold mb-2 group-hover:text-[#00f2ff] transition-colors">{honor.title}</h4>
                                <p className="text-[#a0a0a0] text-sm">{honor.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
