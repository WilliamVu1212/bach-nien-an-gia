import { useState } from 'react';

const testimonials = [
    {
        name: 'Chị Nguyễn Thị Hồng',
        role: 'Con gái của cụ Trần Văn Minh, 82 tuổi',
        location: 'Quận 7, TP.HCM',
        rating: 5,
        content: 'Tôi rất an tâm khi giao cha mình cho đội ngũ Bach Niên An Gia. Các điều dưỡng không chỉ chăm sóc y tế mà còn trò chuyện, đọc báo cùng cha mỗi ngày. Cha tôi giờ vui vẻ và khỏe mạnh hơn rất nhiều.',
        avatar: null,
    },
    {
        name: 'Anh Lê Văn Thành',
        role: 'Con trai của cụ Lê Thị Lan, 78 tuổi',
        location: 'Quận Bình Thạnh, TP.HCM',
        rating: 5,
        content: 'Mẹ tôi bị Alzheimer giai đoạn đầu, tôi rất lo lắng. Nhưng điều dưỡng của Bach Niên An Gia đã chăm sóc mẹ với sự kiên nhẫn và yêu thương đáng ngưỡng mộ. Cảm ơn các bạn rất nhiều!',
        avatar: null,
    },
    {
        name: 'Chị Phạm Thu Hà',
        role: 'Cháu gái của cụ Nguyễn Văn Đức, 85 tuổi',
        location: 'Quận 3, TP.HCM',
        rating: 5,
        content: 'Ông nội tôi sau khi đột quỵ cần phục hồi chức năng. Điều dưỡng đã hỗ trợ ông tập luyện mỗi ngày, và giờ ông đã có thể tự đi lại được. Dịch vụ thực sự tuyệt vời!',
        avatar: null,
    },
    {
        name: 'Anh Trần Minh Hoàng',
        role: 'Con trai của cụ Trần Thị Mai, 80 tuổi',
        location: 'Quận Tân Bình, TP.HCM',
        rating: 5,
        content: 'Tôi ở nước ngoài nên rất lo cho mẹ ở nhà một mình. Bach Niên An Gia đã giúp tôi an tâm với việc cập nhật tình trạng mẹ hàng ngày. Mẹ tôi cũng rất quý điều dưỡng như người thân.',
        avatar: null,
    },
];

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section id="testimonials" className="section bg-surface-warm">
            <div className="container mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-block text-secondary font-semibold text-lg mb-4">Phản Hồi Từ Gia Đình</span>
                    <h2 className="section-title text-text-primary">
                        Những <span className="text-gradient">Lời Cảm Ơn</span> Ấm Áp
                    </h2>
                    <p className="section-subtitle">
                        Hạnh phúc lớn nhất của chúng tôi là nhìn thấy ông bà khỏe mạnh và
                        nhận được sự tin tưởng từ các gia đình.
                    </p>
                </div>

                {/* Testimonials Carousel */}
                <div className="max-w-4xl mx-auto">
                    {/* Main Testimonial */}
                    <div className="bg-surface rounded-2xl p-8 md:p-12 shadow-[0_8px_30px_rgba(61,46,31,0.08)] relative">
                        {/* Quote Icon */}
                        <div className="absolute top-8 left-8 text-primary/20">
                            <svg className="w-16 h-16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                            </svg>
                        </div>

                        {/* Content */}
                        <div className="relative z-10">
                            {/* Rating */}
                            <div className="flex items-center gap-1 mb-6">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <svg
                                        key={star}
                                        className={`w-6 h-6 ${star <= testimonials[currentIndex].rating ? 'text-accent' : 'text-border'}`}
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                    >
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                    </svg>
                                ))}
                            </div>

                            {/* Testimonial Text */}
                            <blockquote className="text-xl md:text-2xl text-text-primary leading-relaxed mb-8 font-medium">
                                "{testimonials[currentIndex].content}"
                            </blockquote>

                            {/* Author */}
                            <div className="flex items-center gap-4">
                                {/* Avatar */}
                                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                                    <span className="text-2xl font-bold text-primary">
                                        {testimonials[currentIndex].name.charAt(0)}
                                    </span>
                                </div>
                                <div>
                                    <p className="text-lg font-bold text-text-primary">
                                        {testimonials[currentIndex].name}
                                    </p>
                                    <p className="text-text-secondary">
                                        {testimonials[currentIndex].role}
                                    </p>
                                    <p className="text-sm text-text-muted">
                                        {testimonials[currentIndex].location}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <button
                            onClick={prevTestimonial}
                            className="w-12 h-12 rounded-full bg-surface border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-all cursor-pointer"
                            aria-label="Phản hồi trước"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>

                        {/* Dots */}
                        <div className="flex items-center gap-2">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`w-3 h-3 rounded-full transition-all cursor-pointer ${index === currentIndex ? 'bg-primary w-8' : 'bg-border hover:bg-primary/50'
                                        }`}
                                    aria-label={`Xem phản hồi ${index + 1}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={nextTestimonial}
                            className="w-12 h-12 rounded-full bg-surface border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-all cursor-pointer"
                            aria-label="Phản hồi tiếp theo"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Summary Stats */}
                <div className="flex flex-wrap items-center justify-center gap-8 mt-16 p-6 rounded-2xl bg-surface border border-border">
                    <div className="flex items-center gap-3">
                        <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <svg key={star} className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                </svg>
                            ))}
                        </div>
                        <span className="font-bold text-text-primary text-lg">4.9/5</span>
                    </div>
                    <div className="h-8 w-px bg-border hidden sm:block"></div>
                    <p className="text-text-secondary">
                        <span className="font-bold text-text-primary">1,200+</span> đánh giá từ gia đình
                    </p>
                    <div className="h-8 w-px bg-border hidden sm:block"></div>
                    <p className="text-text-secondary">
                        <span className="font-bold text-text-primary">98%</span> khách hàng hài lòng
                    </p>
                </div>
            </div>
        </section>
    );
}
