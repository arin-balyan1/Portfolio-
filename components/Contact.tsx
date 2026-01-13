export default function Contact() {
    return (
        <section id="contact" className="py-24 px-[5%] text-center">
            <div className="max-w-[600px] mx-auto glass p-12 hover:-translate-y-2 transition-transform duration-500">
                <h2 className="section-title !mb-10">Get In Touch</h2>
                <div className="mb-10 text-[#a0a0a0] text-lg leading-relaxed">
                    <p className="mb-2">Arin Balyan</p>
                    <p className="mb-2">Vrindavan Yojna, Sector-18, Lucknow - 226029</p>
                    <p className="mb-6">+91-8299802765</p>
                    <p>
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>
                </div>
                <div className="inline-block">
                    <a href="mailto:arinbalyan2003@gmail.com" className="btn primary px-10 py-4 text-lg flex items-center gap-3">
                        <i className="fas fa-envelope"></i> arinbalyan2003@gmail.com
                    </a>
                </div>
            </div>
        </section>
    );
}
