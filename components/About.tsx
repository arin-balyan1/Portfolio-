export default function About() {
    return (
        <section id="about" className="py-24 px-[5%]">
            <div className="max-w-[1200px] mx-auto">
                <h2 className="section-title">About Me</h2>
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="text-[#a0a0a0] leading-relaxed text-lg">
                        <p className="mb-6">
                            I am a final year <strong className="text-[#e0e0e0]">B.Tech student in Electronics and Communication Engineering</strong> at <strong className="text-[#e0e0e0]">IIIT Manipur</strong> (2022 - 2026), with a CGPA of <strong className="text-[#e0e0e0]">8.11</strong>.
                        </p>
                        <p className="mb-6">
                            Driven by a passion for technology, I specialize in <strong className="text-[#e0e0e0]">Full Stack Development</strong>. My journey involves building scalable applications, implementing secure authentication systems, and automating tasks with AI.
                        </p>
                        <p>
                            Whether it's optimizing backend APIs or crafting responsive frontends, I love solving complex problems and delivering efficient, user-centric solutions.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                        <div className="glass p-8 text-center hover:-translate-y-2 transition-transform duration-300">
                            <h3 className="text-[2.5rem] text-[#bd00ff] mb-2 font-bold font-['Outfit']">400+</h3>
                            <p className="text-[#a0a0a0]">Problems Solved</p>
                        </div>
                        <div className="glass p-8 text-center hover:-translate-y-2 transition-transform duration-300">
                            <h3 className="text-[2.5rem] text-[#bd00ff] mb-2 font-bold font-['Outfit']">3-Star</h3>
                            <p className="text-[#a0a0a0]">CodeChef</p>
                        </div>
                        <div className="glass p-8 text-center hover:-translate-y-2 transition-transform duration-300 col-span-2">
                            <h3 className="text-[2.5rem] text-[#bd00ff] mb-2 font-bold font-['Outfit']">1000+</h3>
                            <p className="text-[#a0a0a0]">Codeforces Rating</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
