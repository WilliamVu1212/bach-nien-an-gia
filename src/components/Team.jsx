const teamMembers = [
    {
        name: 'Bác sĩ Nguyễn Văn An',
        role: 'Giám đốc Y khoa',
        experience: '20 năm kinh nghiệm',
        specialization: 'Chuyên khoa Lão khoa',
        description: 'Tốt nghiệp Đại học Y Dược TP.HCM, từng công tác tại Bệnh viện Chợ Rẫy.',
        avatar: null,
    },
    {
        name: 'ThS. Trần Thị Bình',
        role: 'Trưởng phòng Điều dưỡng',
        experience: '15 năm kinh nghiệm',
        specialization: 'Điều dưỡng cao cấp',
        description: 'Thạc sĩ Điều dưỡng, chuyên gia đào tạo điều dưỡng chăm sóc người cao tuổi.',
        avatar: null,
    },
    {
        name: 'CN. Lê Minh Châu',
        role: 'Chuyên gia Vật lý trị liệu',
        experience: '10 năm kinh nghiệm',
        specialization: 'Phục hồi chức năng',
        description: 'Tốt nghiệp ĐH Y khoa Phạm Ngọc Thạch, chuyên phục hồi sau đột quỵ.',
        avatar: null,
    },
    {
        name: 'CN. Phạm Thị Dung',
        role: 'Điều dưỡng trưởng',
        experience: '12 năm kinh nghiệm',
        specialization: 'Chăm sóc Alzheimer',
        description: 'Chứng chỉ quốc tế về chăm sóc bệnh nhân sa sút trí tuệ.',
        avatar: null,
    },
];

export default function Team() {
    return (
        <section id="team" className="section bg-background">
            <div className="container mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-block text-secondary font-semibold text-lg mb-4">Đội Ngũ Của Chúng Tôi</span>
                    <h2 className="section-title text-text-primary">
                        Những <span className="text-gradient">Tấm Lòng</span> Tận Tụy
                    </h2>
                    <p className="section-subtitle">
                        Đội ngũ điều dưỡng và bác sĩ giàu kinh nghiệm, được đào tạo bài bản
                        và luôn đặt sức khỏe người cao tuổi lên hàng đầu.
                    </p>
                </div>

                {/* Team Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {teamMembers.map((member, index) => (
                        <article
                            key={index}
                            className="bg-surface rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(61,46,31,0.08)] hover:shadow-[0_8px_30px_rgba(61,46,31,0.12)] transition-all duration-300 group cursor-pointer"
                        >
                            {/* Avatar */}
                            <div className="aspect-square bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 flex items-center justify-center relative overflow-hidden">
                                <div className="w-24 h-24 rounded-full bg-surface flex items-center justify-center shadow-lg">
                                    <span className="text-4xl font-bold text-primary">
                                        {member.name.split(' ').slice(-1)[0].charAt(0)}
                                    </span>
                                </div>
                                {/* Hover overlay */}
                                <div className="absolute inset-0 bg-primary/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <p className="text-white text-center px-6 text-sm leading-relaxed">
                                        {member.description}
                                    </p>
                                </div>
                            </div>

                            {/* Info */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-text-primary mb-1 group-hover:text-primary transition-colors">
                                    {member.name}
                                </h3>
                                <p className="text-primary font-medium mb-3">{member.role}</p>

                                <div className="space-y-2 text-sm">
                                    <div className="flex items-center gap-2 text-text-secondary">
                                        <svg className="w-4 h-4 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        {member.experience}
                                    </div>
                                    <div className="flex items-center gap-2 text-text-secondary">
                                        <svg className="w-4 h-4 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                        </svg>
                                        {member.specialization}
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Team CTA */}
                <div className="mt-16 text-center">
                    <div className="inline-flex items-center gap-4 p-6 rounded-2xl bg-surface border border-border">
                        <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center">
                            <svg className="w-8 h-8 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <div className="text-left">
                            <p className="text-xl font-bold text-text-primary">Đội ngũ 500+ điều dưỡng</p>
                            <p className="text-text-secondary">Sẵn sàng phục vụ 24/7 trên toàn quốc</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
