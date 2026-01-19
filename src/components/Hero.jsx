export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-background via-surface-warm to-background"></div>
            <div
                className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23A67C52' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}
            ></div>

            {/* Decorative Elements */}
            <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Content */}
                    <div className="animate-fade-in-up">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary-dark px-4 py-2 rounded-full mb-6">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                            <span className="font-medium">Đơn vị chăm sóc người cao tuổi uy tín hàng đầu</span>
                        </div>

                        {/* Headline */}
                        <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-tight mb-6">
                            <span className="text-text-primary">Chăm Sóc </span>
                            <span className="text-gradient">Tận Tâm</span>
                            <br />
                            <span className="text-text-primary">An Vui </span>
                            <span className="text-secondary">Tuổi Già</span>
                        </h1>

                        {/* Subheadline */}
                        <p className="text-xl text-text-secondary leading-relaxed mb-8 max-w-xl">
                            Bach Niên An Gia mang đến dịch vụ chăm sóc người cao tuổi tại nhà với đội ngũ
                            điều dưỡng chuyên nghiệp, tận tâm như người thân trong gia đình.
                        </p>

                        {/* Trust Indicators */}
                        <div className="flex flex-wrap gap-6 mb-10">
                            <div className="flex items-center gap-2">
                                <svg className="w-6 h-6 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                                <span className="font-medium text-text-primary">An toàn tuyệt đối</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <svg className="w-6 h-6 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="font-medium text-text-primary">Phục vụ 24/7</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <svg className="w-6 h-6 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                                <span className="font-medium text-text-primary">Tận tâm như gia đình</span>
                            </div>
                        </div>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a href="#contact" className="btn btn-primary text-lg px-8">
                                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                Tư Vấn Miễn Phí
                            </a>
                            <a href="#services" className="btn btn-secondary text-lg px-8">
                                Khám Phá Dịch Vụ
                            </a>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="relative animate-fade-in lg:pl-8">
                        <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(61,46,31,0.15)]">
                            {/* Placeholder Image - Warm caring scene */}
                            <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 flex items-center justify-center">
                                <div className="text-center p-8">
                                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-surface flex items-center justify-center shadow-lg">
                                        <svg className="w-20 h-20 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                        </svg>
                                    </div>
                                    <p className="text-xl font-semibold text-text-primary">Hình ảnh chăm sóc ấm áp</p>
                                    <p className="text-text-secondary mt-2">Điều dưỡng và người cao tuổi</p>
                                </div>
                            </div>
                        </div>

                        {/* Floating Stats Card */}
                        <div className="absolute -bottom-6 -left-6 bg-surface rounded-xl p-5 shadow-[0_8px_30px_rgba(61,46,31,0.12)] animate-fade-in">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center">
                                    <svg className="w-7 h-7 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-text-primary">5,000+</p>
                                    <p className="text-text-secondary">Gia đình tin tưởng</p>
                                </div>
                            </div>
                        </div>

                        {/* Floating Rating Card */}
                        <div className="absolute -top-4 -right-4 bg-surface rounded-xl p-4 shadow-[0_8px_30px_rgba(61,46,31,0.12)] animate-fade-in">
                            <div className="flex items-center gap-2">
                                <div className="flex">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <svg key={star} className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                        </svg>
                                    ))}
                                </div>
                                <span className="font-bold text-text-primary">4.9</span>
                            </div>
                            <p className="text-sm text-text-secondary mt-1">1,200+ đánh giá</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                <a href="#services" className="flex flex-col items-center text-text-secondary hover:text-primary transition-colors" aria-label="Cuộn xuống">
                    <span className="text-sm mb-2">Khám phá thêm</span>
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </a>
            </div>
        </section>
    );
}
