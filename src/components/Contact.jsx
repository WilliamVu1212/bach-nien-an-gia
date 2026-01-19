import { useState } from 'react';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        message: '',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
        alert('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ gọi lại trong vòng 30 phút.');
    };

    return (
        <section id="contact" className="section bg-surface-warm">
            <div className="container mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-block text-secondary font-semibold text-lg mb-4">Liên Hệ Tư Vấn</span>
                    <h2 className="section-title text-text-primary">
                        Nhận <span className="text-gradient">Tư Vấn Miễn Phí</span> Ngay
                    </h2>
                    <p className="section-subtitle">
                        Để lại thông tin, chúng tôi sẽ liên hệ tư vấn miễn phí trong vòng 30 phút.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                    {/* Contact Info */}
                    <div>
                        {/* Hotline Card */}
                        <div className="bg-primary rounded-2xl p-8 text-white mb-8">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-white/80 mb-1">Hotline 24/7</p>
                                    <a href="tel:1900123456" className="text-3xl font-bold hover:underline">
                                        1900 123 456
                                    </a>
                                </div>
                            </div>
                            <p className="text-white/80">
                                Gọi ngay để được tư vấn miễn phí. Đội ngũ tư vấn sẵn sàng hỗ trợ 24/7.
                            </p>
                        </div>

                        {/* Contact Details */}
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-6 h-6 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-text-primary mb-1">Văn phòng chính</h3>
                                    <p className="text-text-secondary">
                                        123 Nguyễn Văn Linh, Phường Tân Phong,<br />
                                        Quận 7, TP. Hồ Chí Minh
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-6 h-6 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-text-primary mb-1">Email</h3>
                                    <a href="mailto:cskh@bachnienangia.vn" className="text-primary hover:underline">
                                        cskh@bachnienangia.vn
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-6 h-6 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-text-primary mb-1">Giờ làm việc</h3>
                                    <p className="text-text-secondary">
                                        Văn phòng: 8:00 - 17:30 (Thứ 2 - Thứ 7)<br />
                                        <span className="text-secondary font-medium">Dịch vụ chăm sóc: 24/7</span>
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Social Proof */}
                        <div className="mt-8 p-6 rounded-2xl bg-surface border border-border">
                            <div className="flex items-center gap-4">
                                <div className="flex -space-x-3">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div
                                            key={i}
                                            className="w-10 h-10 rounded-full bg-primary/20 border-2 border-surface flex items-center justify-center text-xs font-bold text-primary"
                                        >
                                            {String.fromCharCode(64 + i)}
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <p className="font-bold text-text-primary">+50 gia đình</p>
                                    <p className="text-sm text-text-secondary">đăng ký tư vấn tuần này</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-surface rounded-2xl p-8 shadow-[0_8px_30px_rgba(61,46,31,0.08)]">
                        <h3 className="text-2xl font-bold text-text-primary mb-6">
                            Đăng ký tư vấn miễn phí
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label htmlFor="name" className="block text-text-primary font-medium mb-2">
                                    Họ và tên <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text-primary placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                                    placeholder="Nhập họ và tên"
                                />
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-text-primary font-medium mb-2">
                                    Số điện thoại <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text-primary placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                                    placeholder="Nhập số điện thoại"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-text-primary font-medium mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text-primary placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                                    placeholder="Nhập email (không bắt buộc)"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-text-primary font-medium mb-2">
                                    Nội dung cần tư vấn
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows={4}
                                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text-primary placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                                    placeholder="Mô tả ngắn gọn nhu cầu chăm sóc..."
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-full text-lg"
                            >
                                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                Gửi Yêu Cầu Tư Vấn
                            </button>

                            <p className="text-sm text-text-muted text-center">
                                Chúng tôi cam kết bảo mật thông tin của bạn
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
