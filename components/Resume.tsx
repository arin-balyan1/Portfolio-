import Link from 'next/link';
import { FaDownload, FaEye } from 'react-icons/fa';

export default function Resume() {
    return (
        <section id="resume" className="min-h-[50vh] flex flex-col justify-center items-center py-20 bg-[#050505] relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-[10%] left-[10%] w-[150px] h-[150px] bg-[#00f2ff]/5 rounded-full blur-[80px]"></div>
            <div className="absolute bottom-[20%] right-[10%] w-[200px] h-[200px] bg-[#00f2ff]/5 rounded-full blur-[100px]"></div>

            <div className="container mx-auto px-[5%] relative z-10 text-center">
                <h2 className="text-4xl md:text-5xl font-bold font-['Outfit'] mb-8 text-white relative inline-block">
                    My <span className="text-[#00f2ff]">Resume</span>
                    <span className="absolute -bottom-2 left-0 w-full h-1 bg-[#00f2ff] shadow-[0_0_10px_#00f2ff]"></span>
                </h2>

                <p className="text-[#a0a0a0] max-w-2xl mx-auto mb-12 text-lg leading-relaxed">
                    Want to know more about my professional background and technical skills?
                    Check out my detailed resume below.
                </p>

                <div className="group relative inline-block">
                    <div className="absolute -inset-1 bg-gradient-to-r from-[#00f2ff] to-[#00c2ff] rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                    <Link
                        href="https://drive.google.com/file/d/1HclFJyfzKlGg3w3lmlQaSfJsBrmQKxRS/view"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative flex items-center gap-3 px-8 py-4 bg-black rounded-lg leading-none text-white border border-[#00f2ff]/50 hover:bg-[#00f2ff]/10 hover:border-[#00f2ff] transition-all duration-300 transform hover:scale-[1.02]"
                    >
                        <span className="text-xl font-medium tracking-wide">View Resume</span>
                        <FaEye className="text-[#00f2ff] text-xl group-hover:animate-pulse" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
