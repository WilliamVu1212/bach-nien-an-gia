const stats = [
    {
        number: '10+',
        label: 'Năm kinh nghiệm',
        icon: (
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
    {
        number: '500+',
        label: 'Điều dưỡng chuyên nghiệp',
        icon: (
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
    },
    {
        number: '5,000+',
        label: 'Gia đình tin tưởng',
        icon: (
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
        ),
    },
    {
        number: '98%',
        label: 'Khách hàng hài lòng',
        icon: (
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
];

const reasons = [
    {
        title: 'Đội Ngũ Chuyên Nghiệp',
        description: 'Tất cả điều dưỡng đều được đào tạo bài bản, có chứng chỉ hành nghề và kinh nghiệm thực tế.',
        icon: (
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
        ),
    },
    {
        title: 'Chăm Sóc Cá Nhân Hóa',
        description: 'Mỗi ông bà có một kế hoạch chăm sóc riêng, phù hợp với tình trạng sức khỏe và nhu cầu cá nhân.',
        icon: (
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
        ),
    },
    {
        title: 'Phục Vụ 24/7',
        description: 'Hotline hỗ trợ hoạt động suốt ngày đêm, sẵn sàng đáp ứng mọi yêu cầu khẩn cấp.',
        icon: (
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
    {
        title: 'Giá Cả Minh Bạch',
        description: 'Báo giá rõ ràng, không phát sinh chi phí ẩn, phù hợp với mọi ngân sách gia đình.',
        icon: (
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
        ),
    },
    {
        title: 'Cập Nhật Gia Đình',
        description: 'Gia đình được cập nhật tình trạng sức khỏe của ông bà hàng ngày qua ứng dụng hoặc điện thoại.',
        icon: (
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
        ),
    },
    {
        title: 'Đảm Bảo Thay Thế',
        description: 'Cam kết thay thế điều dưỡng miễn phí nếu không phù hợp với ông bà và gia đình.',
        icon: (
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
    },
];

export default function WhyChooseUs() {
    return (
        <section id="why-us" className="section bg-background">
            <div className="container mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-block text-secondary font-semibold text-lg mb-4">Vì Sao Chọn Chúng Tôi</span>
                    <h2 className="section-title text-text-primary">
                        Sự Tin Tưởng Của <span className="text-gradient">5,000+ Gia Đình</span>
                    </h2>
                    <p className="section-subtitle">
                        Bach Niên An Gia tự hào là đơn vị chăm sóc người cao tuổi được hàng nghìn gia đình
                        tại Việt Nam tin tưởng lựa chọn.
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="text-center p-6 rounded-2xl bg-surface border border-border hover:border-primary/30 hover:shadow-[0_8px_30px_rgba(166,124,82,0.1)] transition-all duration-300 cursor-pointer"
                        >
                            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4">
                                {stat.icon}
                            </div>
                            <p className="text-3xl lg:text-4xl font-bold text-primary mb-2">{stat.number}</p>
                            <p className="text-text-secondary font-medium">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Reasons Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reasons.map((reason, index) => (
                        <div
                            key={index}
                            className="flex gap-5 p-6 rounded-xl bg-surface hover:shadow-[0_8px_30px_rgba(61,46,31,0.08)] transition-all duration-300 cursor-pointer group"
                        >
                            <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary flex-shrink-0 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                                {reason.icon}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">
                                    {reason.title}
                                </h3>
                                <p className="text-text-secondary leading-relaxed">
                                    {reason.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Certifications */}
                <div className="mt-16 p-8 rounded-2xl bg-surface border border-border">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                        <div>
                            <h3 className="text-xl font-bold text-text-primary mb-2">
                                Chứng Nhận & Đối Tác
                            </h3>
                            <p className="text-text-secondary">
                                Được cấp phép hoạt động bởi Sở Y tế, hợp tác với các bệnh viện uy tín
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-8">
                            {/* Placeholder certification badges */}
                            {['Bộ Y Tế', 'ISO 9001', 'Bệnh Viện 115', 'VinMec'].map((cert, idx) => (
                                <div
                                    key={idx}
                                    className="w-24 h-24 rounded-xl bg-surface-warm border border-border flex items-center justify-center text-center p-2"
                                >
                                    <span className="text-sm font-medium text-text-secondary">{cert}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
