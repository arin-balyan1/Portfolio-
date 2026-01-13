import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
    return (
        <section id="hero" className="h-screen flex justify-center items-center text-center px-[5%] relative pt-32">
            <div className="max-w-[800px] z-10">
                <div className="relative w-40 h-40 mx-auto mb-8 rounded-full border-4 border-[#00f2ff] shadow-[0_0_20px_#00f2ff] overflow-hidden">
                    <Image
                        src="/portfolio.png"
                        alt="Profile"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
                <p className="text-[#00f2ff] text-xl mb-4 tracking-[2px] uppercase">Hello, I'm</p>
                <h1 className="glitch font-['Outfit'] text-[4rem] font-bold text-white mb-2" data-text="Arin Balyan">Arin Balyan</h1>
                <h2 className="text-2xl text-[#a0a0a0] mb-8 font-normal">
                    B.Tech in Electronics & Communication <br />
                    <span className="text-[#bd00ff] font-semibold">Full Stack Developer</span>
                </h2>
                <p className="text-lg text-[#a0a0a0] mb-10 max-w-[600px] mx-auto">
                    Building the future of web and tech with scalable APIs, security, and dynamic user experiences.
                </p>
                <div className="flex justify-center gap-6 mb-12">
                    <Link href="#projects" className="btn primary">View Projects</Link>
                    <Link href="#contact" className="btn secondary">Contact Me</Link>
                </div>
                <div className="flex justify-center gap-8">
                    <a href="https://github.com/arin-balyan1" target="_blank" className="text-[#a0a0a0] text-2xl hover:text-[#00f2ff] hover:-translate-y-1 transition-all"><i className="fab fa-github"></i></a>
                    <a href="https://linkedin.com/in/arin-balyan-794748214" target="_blank" className="text-[#a0a0a0] text-2xl hover:text-[#00f2ff] hover:-translate-y-1 transition-all"><i className="fab fa-linkedin"></i></a>
                    <a href="mailto:arinbalyan2003@gmail.com" target="_blank" className="text-[#a0a0a0] text-2xl hover:text-[#00f2ff] hover:-translate-y-1 transition-all"><i className="fas fa-envelope"></i></a>
                    <a href="#" target="_blank" className="text-[#a0a0a0] text-2xl hover:text-[#00f2ff] hover:-translate-y-1 transition-all"><i className="fab fa-twitter"></i></a>
                </div>
            </div>
            <div className="absolute bottom-8 animate-bounce-slow text-[#a0a0a0]">
                <i className="fas fa-chevron-down"></i>
            </div>
        </section>
    );
}
