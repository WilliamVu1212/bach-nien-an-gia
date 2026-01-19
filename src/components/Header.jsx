import { useState, useEffect } from 'react';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '#services', label: 'Dịch Vụ' },
        { href: '#why-us', label: 'Vì Sao Chọn Chúng Tôi' },
        { href: '#testimonials', label: 'Phản Hồi' },
        { href: '#team', label: 'Đội Ngũ' },
        { href: '#contact', label: 'Liên Hệ' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                    ? 'bg-surface/95 shadow-[0_4px_20px_rgba(61,46,31,0.08)] backdrop-blur-md py-3'
                    : 'bg-transparent py-5'
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <a href="#" className="flex items-center gap-3 group" aria-label="Bach Nien An Gia - Trang chủ">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                        <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                    </div>
                    <div>
                        <span className="text-xl font-bold text-text-primary block leading-tight">Bach Niên An Gia</span>
                        <span className="text-sm text-text-secondary">Chăm Sóc Người Cao Tuổi</span>
                    </div>
                </a>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-8" aria-label="Menu chính">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-text-secondary hover:text-primary font-medium transition-colors duration-200 py-2"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* CTA Button */}
                <div className="hidden lg:flex items-center gap-4">
                    <a
                        href="tel:1900123456"
                        className="flex items-center gap-2 text-primary font-semibold"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        1900 123 456
                    </a>
                    <a
                        href="#contact"
                        className="btn btn-primary"
                    >
                        Tư Vấn Miễn Phí
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden p-3 -mr-3 cursor-pointer"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label={isMobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
                    aria-expanded={isMobileMenuOpen}
                >
                    <svg className="w-6 h-6 text-text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        {isMobileMenuOpen ? (
                            <path d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden bg-surface border-t border-border mt-3 animate-fade-in">
                    <nav className="container mx-auto px-6 py-6 flex flex-col gap-4" aria-label="Menu di động">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-text-primary text-lg font-medium py-2 hover:text-primary transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.label}
                            </a>
                        ))}
                        <hr className="border-border my-2" />
                        <a href="tel:1900123456" className="flex items-center gap-2 text-primary font-semibold text-lg">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            1900 123 456
                        </a>
                        <a href="#contact" className="btn btn-primary w-full mt-2" onClick={() => setIsMobileMenuOpen(false)}>
                            Tư Vấn Miễn Phí
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
}
