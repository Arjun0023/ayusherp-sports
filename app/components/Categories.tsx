export default function Categories() {
    const categories = [
        {
            title: 'Turf',
            description: 'Premium artificial turf for football, cricket, and multi-sport arenas',
            icon: '🏟️',
        },
        {
            title: 'Badminton Court',
            description: 'Professional-grade badminton court flooring solutions',
            icon: '🏸',
        },
        {
            title: 'Pickle Ball Court',
            description: 'Specialized pickle ball court surfaces for optimal play',
            icon: '🎾',
        },
        {
            title: 'Static Track',
            description: 'High-performance running track surfaces',
            icon: '🏃',
        },
        {
            title: 'Zumba Hall Flooring',
            description: 'Shock-absorbent flooring for dance and fitness studios',
            icon: '💃',
        },
        {
            title: 'Carpets',
            description: 'Premium carpeting solutions for various applications',
            icon: '🧵',
        },
        {
            title: 'Office Flooring',
            description: 'Professional office flooring with modern aesthetics',
            icon: '🏢',
        },
        {
            title: 'Interior Design',
            description: 'Complete interior design and flooring solutions',
            icon: '🎨',
        },
        {
            title: 'Wall Papers',
            description: 'Designer wallpapers for stunning interiors',
            icon: '🖼️',
        },
        {
            title: 'Vertical Garden',
            description: 'Living wall solutions for green spaces',
            icon: '🌿',
        },
        {
            title: 'Artificial Flower Pot',
            description: 'Realistic artificial plants and decorative pots',
            icon: '🪴',
        },
        {
            title: 'EPDM Flooring',
            description: 'Durable EPDM rubber flooring for playgrounds and sports',
            icon: '🏀',
        },
    ];

    return (
        <section id="categories" className="section-padding bg-off-white">
            <div className="container">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-text-primary mb-4">
                        SHOP BY <span className="text-gradient">CATEGORY</span>
                    </h2>
                    <p className="text-text-secondary text-lg max-w-2xl mx-auto">
                        Discover our comprehensive range of premium flooring and interior solutions tailored to your needs
                    </p>
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {categories.map((category, index) => (
                        <div
                            key={index}
                            className="group bg-white rounded-none p-8 shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 border-light-gray hover:border-primary-red"
                        >
                            {/* Icon */}
                            <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                {category.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-primary-red transition-colors uppercase">
                                {category.title}
                            </h3>

                            {/* Description */}
                            <p className="text-text-secondary text-sm leading-relaxed mb-4">
                                {category.description}
                            </p>

                            {/* Arrow */}
                            <div className="flex items-center text-primary-red opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <span className="text-sm font-bold mr-2 uppercase tracking-wide">Explore</span>
                                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center mt-12">
                    <a href="/shop" className="btn btn-primary">
                        View All Products
                    </a>
                </div>
            </div>
        </section>
    );
}
