export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
            {/* Red Accent Background */}
            <div className="absolute inset-0">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-red/10 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="container relative z-10 pt-32 pb-20">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <div className="text-left">
                            {/* Badge */}
                            <div className="inline-flex items-center px-4 py-2 bg-primary-red/10 border border-primary-red/30 mb-6 fade-in">
                                <span className="text-primary-red text-sm font-bold tracking-wide uppercase">
                                    Premium Sports Flooring Solutions
                                </span>
                            </div>

                            {/* Main Heading */}
                            <h1 className="text-text-primary mb-6 slide-in-left">
                                TRANSFORM YOUR <span className="text-italic-gradient">PLAY AREA</span>
                            </h1>

                            {/* Subheading */}
                            <p className="text-xl md:text-2xl text-text-secondary mb-8 slide-in-right font-medium">
                                Expertly crafted surfaces for football, cricket, basketball, and more.
                            </p>

                            {/* Description */}
                            <p className="text-lg text-text-secondary mb-10 fade-in leading-relaxed">
                                From professional sports arenas to home fitness spaces, we deliver world-class flooring solutions that elevate performance and aesthetics.
                            </p>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 fade-in">
                                <a href="#categories" className="btn btn-primary">
                                    Explore Products
                                </a>
                                <a href="/contact" className="btn btn-secondary">
                                    Get a Quote
                                </a>
                            </div>
                        </div>

                        {/* Right Content - Stats */}
                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-white border-2 border-light-gray p-6 hover:border-primary-red transition-all duration-300 fade-in">
                                <div className="text-5xl font-bold text-primary-red mb-2">500+</div>
                                <div className="text-text-secondary text-sm uppercase tracking-wide">Projects Completed</div>
                            </div>
                            <div className="bg-white border-2 border-light-gray p-6 hover:border-primary-red transition-all duration-300 fade-in" style={{ animationDelay: '0.1s' }}>
                                <div className="text-5xl font-bold text-primary-red mb-2">15+</div>
                                <div className="text-text-secondary text-sm uppercase tracking-wide">Years Experience</div>
                            </div>
                            <div className="bg-white border-2 border-light-gray p-6 hover:border-primary-red transition-all duration-300 fade-in" style={{ animationDelay: '0.2s' }}>
                                <div className="text-5xl font-bold text-primary-red mb-2">100%</div>
                                <div className="text-text-secondary text-sm uppercase tracking-wide">Quality Assured</div>
                            </div>
                            <div className="bg-white border-2 border-light-gray p-6 hover:border-primary-red transition-all duration-300 fade-in" style={{ animationDelay: '0.3s' }}>
                                <div className="text-5xl font-bold text-primary-red mb-2">24/7</div>
                                <div className="text-text-secondary text-sm uppercase tracking-wide">Support Available</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <svg className="w-6 h-6 text-primary-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </div>
        </section>
    );
}
