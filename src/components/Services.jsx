const services = [
    {
        icon: (
            <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
        ),
        title: 'Chăm Sóc Y Tế Tại Nhà',
        description: 'Điều dưỡng theo dõi sức khỏe, đo huyết áp, tiêm thuốc, thay băng và các chăm sóc y tế cơ bản hàng ngày.',
        features: ['Theo dõi sức khỏe 24/7', 'Hỗ trợ dùng thuốc', 'Chăm sóc vết thương'],
    },
    {
        icon: (
            <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
        ),
        title: 'Hỗ Trợ Sinh Hoạt Hàng Ngày',
        description: 'Giúp đỡ trong các hoạt động hàng ngày như tắm rửa, thay quần áo, ăn uống và di chuyển an toàn.',
        features: ['Vệ sinh cá nhân', 'Hỗ trợ ăn uống', 'Di chuyển an toàn'],
    },
    {
        icon: (
            <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        title: 'Đồng Hành Tinh Thần',
        description: 'Trò chuyện, lắng nghe và đồng hành cùng ông bà trong những hoạt động giải trí, giúp tinh thần luôn vui vẻ.',
        features: ['Trò chuyện tâm tình', 'Hoạt động giải trí', 'Đọc sách, xem phim'],
    },
    {
        icon: (
            <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
        ),
        title: 'Phục Hồi Chức Năng',
        description: 'Hỗ trợ vận động, tập vật lý trị liệu theo hướng dẫn của bác sĩ để phục hồi sức khỏe sau bệnh.',
        features: ['Vật lý trị liệu', 'Tập vận động', 'Phục hồi sau đột quỵ'],
    },
    {
        icon: (
            <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
        ),
        title: 'Chăm Sóc Bệnh Nhân Alzheimer',
        description: 'Chăm sóc chuyên biệt cho người bệnh Alzheimer với phương pháp kiên nhẫn, an toàn và đầy yêu thương.',
        features: ['Giám sát liên tục', 'Môi trường an toàn', 'Kích thích trí nhớ'],
    },
    {
        icon: (
            <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z" />
            </svg>
        ),
        title: 'Chăm Sóc Cuối Đời',
        description: 'Đồng hành và chăm sóc với sự tôn trọng, nhẹ nhàng trong giai đoạn cuối đời của người thân yêu.',
        features: ['Giảm đau, an ủi', 'Hỗ trợ gia đình', 'Tôn trọng tuyệt đối'],
    },
];

export default function Services() {
    return (
        <section id="services" className="section bg-surface-warm">
            <div className="container mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-block text-secondary font-semibold text-lg mb-4">Dịch Vụ Của Chúng Tôi</span>
                    <h2 className="section-title text-text-primary">
                        Chăm Sóc Toàn Diện, <span className="text-gradient">An Tâm Tuyệt Đối</span>
                    </h2>
                    <p className="section-subtitle">
                        Bach Niên An Gia cung cấp đầy đủ các dịch vụ chăm sóc người cao tuổi,
                        từ y tế đến tinh thần, đảm bảo ông bà được sống khỏe mạnh và hạnh phúc.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <article
                            key={index}
                            className="card group cursor-pointer hover:border-primary/20 border-2 border-transparent"
                        >
                            {/* Icon */}
                            <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                {service.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors">
                                {service.title}
                            </h3>

                            {/* Description */}
                            <p className="text-text-secondary leading-relaxed mb-5">
                                {service.description}
                            </p>

                            {/* Features */}
                            <ul className="space-y-2">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center gap-2 text-text-primary">
                                        <svg className="w-5 h-5 text-secondary flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center mt-12">
                    <a href="#contact" className="btn btn-primary text-lg px-10">
                        Tư Vấn Dịch Vụ Phù Hợp
                    </a>
                </div>
            </div>
        </section>
    );
}
