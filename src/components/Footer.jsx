export default function Footer() {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        services: [
            { label: 'Chăm sóc y tế tại nhà', href: '#services' },
            { label: 'Hỗ trợ sinh hoạt', href: '#services' },
            { label: 'Đồng hành tinh thần', href: '#services' },
            { label: 'Phục hồi chức năng', href: '#services' },
            { label: 'Chăm sóc Alzheimer', href: '#services' },
        ],
        company: [
            { label: 'Về chúng tôi', href: '#why-us' },
            { label: 'Đội ngũ', href: '#team' },
            { label: 'Tuyển dụng', href: '#' },
            { label: 'Tin tức', href: '#' },
        ],
        support: [
            { label: 'Câu hỏi thường gặp', href: '#' },
            { label: 'Chính sách bảo mật', href: '#' },
            { label: 'Điều khoản dịch vụ', href: '#' },
            { label: 'Hướng dẫn sử dụng', href: '#' },
        ],
    };

    return (
        <footer className="bg-text-primary text-white">
            {/* Main Footer */}
            <div className="container mx-auto px-6 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <a href="#" className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                                <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                </svg>
                            </div>
                            <div>
                                <span className="text-xl font-bold block">Bach Niên An Gia</span>
                                <span className="text-sm text-white/70">Chăm Sóc Người Cao Tuổi</span>
                            </div>
                        </a>

                        <p className="text-white/70 leading-relaxed mb-6 max-w-md">
                            Bach Niên An Gia - Đơn vị chăm sóc người cao tuổi tại nhà uy tín hàng đầu Việt Nam.
                            Với đội ngũ điều dưỡng chuyên nghiệp và tận tâm, chúng tôi mang đến sự an tâm cho mọi gia đình.
                        </p>

                        {/* Social Links */}
                        <div className="flex items-center gap-4">
                            <a
                                href="#"
                                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"
                                aria-label="Facebook"
                            >
                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"
                                aria-label="Zalo"
                            >
                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 17.703c-.292.292-.769.292-1.061 0l-1.895-1.895c-.292-.292-.292-.769 0-1.061l1.895-1.895c.292-.292.769-.292 1.061 0 .292.292.292.769 0 1.061l-1.364 1.364 1.364 1.364c.292.293.292.77 0 1.062zm-4.088-3.456v3.456h-1.5v-3.456H9.75v-1.5h5.556v1.5h-1.5zm-6.059 0v3.456H6.25v-5.456h1.5v2h1.997v-2h1.5v5.456h-1.5v-3.456H7.747z" />
                                </svg>
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"
                                aria-label="YouTube"
                            >
                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Services Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Dịch Vụ</h4>
                        <ul className="space-y-3">
                            {footerLinks.services.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-white/70 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Về Chúng Tôi</h4>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-white/70 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Hỗ Trợ</h4>
                        <ul className="space-y-3">
                            {footerLinks.support.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-white/70 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="container mx-auto px-6 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-white/60 text-sm text-center md:text-left">
                            © {currentYear} Bach Niên An Gia. Bảo lưu mọi quyền.
                        </p>
                        <div className="flex items-center gap-6 text-sm text-white/60">
                            <span>Giấy phép: 123/GP-SKHDT</span>
                            <span className="hidden sm:inline">|</span>
                            <span>MST: 0123456789</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
