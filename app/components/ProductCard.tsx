interface ProductCardProps {
    id: string;
    name: string;
    description: string;
    category: string;
    categoryName: string;
    price: string;
    image: string;
}

export default function ProductCard({ id, name, description, category, categoryName, price, image }: ProductCardProps) {
    return (
        <div className="group bg-white shadow-sm hover:shadow-xl transition-all duration-300 border-2 border-light-gray hover:border-primary-red">
            {/* Product Image */}
            <div className="relative h-64 bg-light-gray overflow-hidden">
                {/* Placeholder for image - will show icon or actual image */}
                <div className="absolute inset-0 flex items-center justify-center text-6xl">
                    📦
                </div>

                {/* Category Tag */}
                <div className="absolute top-4 left-4">
                    <span className="bg-primary-red text-white px-3 py-1 text-xs font-bold uppercase tracking-wide">
                        {categoryName}
                    </span>
                </div>
            </div>

            {/* Product Info */}
            <div className="p-6">
                <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-primary-red transition-colors uppercase">
                    {name}
                </h3>

                <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-2">
                    {description}
                </p>

                <div className="flex items-center justify-between mb-4">
                    <span className="text-primary-red font-bold text-lg">{price}</span>
                </div>

                {/* View Details Button */}
                <a
                    href={`/shop/${id}`}
                    className="block w-full text-center bg-black text-white py-3 font-bold text-sm uppercase tracking-wide hover:bg-primary-red transition-colors duration-300"
                >
                    VIEW DETAILS
                </a>
            </div>
        </div>
    );
}
